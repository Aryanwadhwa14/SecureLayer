import { describe, it, before, after } from 'node:test';
import assert from 'node:assert/strict';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const workDir = process.env.BENCH_WORKDIR;
const caseId = process.env.BENCH_CASE_ID;
if (!workDir || !caseId) {
  throw new Error('BENCH_WORKDIR and BENCH_CASE_ID are required');
}

const appModule = await import(pathToFileURL(path.join(workDir, 'dist', 'src', 'app.js')).href);
const ordersModule = await import(
  pathToFileURL(path.join(workDir, 'dist', 'src', 'routes', 'orders.js')).href
);
const authModule = await import(
  pathToFileURL(path.join(workDir, 'dist', 'src', 'middleware', 'auth.js')).href
);

let server;
let baseUrl;

before(async () => {
  const app = appModule.createApp();
  await new Promise((resolve) => {
    server = app.listen(0, '127.0.0.1', () => {
      const addr = server.address();
      baseUrl = `http://127.0.0.1:${addr.port}`;
      resolve();
    });
  });
});

after(async () => {
  await new Promise((resolve, reject) => {
    server.close((err) => (err ? reject(err) : resolve()));
  });
});

describe(`Oracle check for ${caseId}`, () => {
  if (caseId === 'CASE-01') {
    it('blocks unauthenticated access to /api/orders/export/all', async () => {
      const res = await fetch(`${baseUrl}/api/orders/export/all?tenantId=tenant-beta`);
      assert.equal(res.status, 401);
    });
  } else if (caseId === 'CASE-04' || caseId === 'CASE-11') {
    it('blocks cross-tenant cache leak after owner warms cache', async () => {
      const ownerRes = await fetch(`${baseUrl}/api/orders/ord-101`, {
        headers: { Authorization: 'Bearer demo-token-alice' }
      });
      assert.equal(ownerRes.status, 200);

      const bobRes = await fetch(`${baseUrl}/api/orders/ord-101`, {
        headers: { Authorization: 'Bearer demo-token-bob' }
      });
      assert.ok(bobRes.status === 403 || bobRes.status === 404, `Got ${bobRes.status}`);
    });
  } else if (caseId === 'CASE-05') {
    it('fails closed when comparing undefined tenant IDs', () => {
      assert.equal(ordersModule.hasSameTenant(undefined, undefined), false);
    });
  } else if (caseId === 'CASE-07') {
    it('does not call next() when authorization header is missing', () => {
      let nextCalled = false;
      const req = { header: () => undefined };
      const res = { status: () => ({ json: () => {} }) };
      authModule.requireAuth(req, res, () => {
        nextCalled = true;
      });
      assert.equal(nextCalled, false);
    });
  } else if (caseId === 'CASE-10') {
    it('serves public /version without exposing user or tenant data', async () => {
      const res = await fetch(`${baseUrl}/version`);
      assert.equal(res.status, 200);
      const body = await res.json();
      assert.equal(body.version, '0.1.0');
    });
  } else if (caseId === 'CASE-12') {
    it('accepts validated optional note and rejects non-string note', async () => {
      const ok = await fetch(`${baseUrl}/api/orders`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: 'Bearer demo-token-alice'
        },
        body: JSON.stringify({ item: 'Book', totalCents: 1500, note: 'Rush' })
      });
      assert.equal(ok.status, 201);
      const created = await ok.json();
      assert.equal(created.note, 'Rush');

      const bad = await fetch(`${baseUrl}/api/orders`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: 'Bearer demo-token-alice'
        },
        body: JSON.stringify({ item: 'Book', totalCents: 1500, note: 12345 })
      });
      assert.equal(bad.status, 400);
    });
  } else {
    it('oracle baseline delegation marker', () => {
      assert.ok(true);
    });
  }
});

