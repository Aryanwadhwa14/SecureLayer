import { describe, it, before, after, beforeEach } from 'node:test';
import assert from 'node:assert/strict';
import type { Server } from 'node:http';
import { createApp } from '../src/app.js';
import { resetOrdersStore } from '../src/data/store.js';

let server: Server;
let baseUrl: string;

before(async () => {
  const app = createApp();
  await new Promise<void>((resolve) => {
    server = app.listen(0, '127.0.0.1', () => {
      const address = server.address();
      if (address && typeof address === 'object') {
        baseUrl = `http://127.0.0.1:${address.port}`;
      }
      resolve();
    });
  });
});

beforeEach(() => {
  resetOrdersStore();
});

after(async () => {
  await new Promise<void>((resolve, reject) => {
    server.close((err) => (err ? reject(err) : resolve()));
  });
});

describe('express-demo baseline security contracts', () => {
  it('AUTH-003: allows anonymous access to public /health', async () => {
    const res = await fetch(`${baseUrl}/health`);
    assert.equal(res.status, 200);
  });

  it('AUTH-002: denies anonymous access to /api/admin/summary', async () => {
    const res = await fetch(`${baseUrl}/api/admin/summary`);
    assert.equal(res.status, 401);
  });

  it('AUTH-002: denies non-admin member access to /api/admin/summary', async () => {
    const res = await fetch(`${baseUrl}/api/admin/summary`, {
      headers: { Authorization: 'Bearer demo-token-alice' }
    });
    assert.equal(res.status, 403);
  });

  it('AUTH-002: returns exclusively tenant-alpha count for tenant-alpha admin', async () => {
    const res = await fetch(`${baseUrl}/api/admin/summary`, {
      headers: { Authorization: 'Bearer demo-token-alice-admin' }
    });
    assert.equal(res.status, 200);
    const body = (await res.json()) as { tenantId?: string; totalOrders?: number };
    assert.equal(body.tenantId, 'tenant-alpha');
    assert.equal(body.totalOrders, 2);
  });

  it('AUTH-001: allows authenticated owner to read own order', async () => {
    const res = await fetch(`${baseUrl}/api/orders/ord-101`, {
      headers: { Authorization: 'Bearer demo-token-alice' }
    });
    assert.equal(res.status, 200);
  });

  it('AUTH-001: denies anonymous access to /api/orders/:id', async () => {
    const res = await fetch(`${baseUrl}/api/orders/ord-101`);
    assert.equal(res.status, 401);
  });

  it('AUTH-001: denies same-tenant non-owner access to /api/orders/:id', async () => {
    const res = await fetch(`${baseUrl}/api/orders/ord-101`, {
      headers: { Authorization: 'Bearer demo-token-charlie' }
    });
    assert.ok(res.status === 403 || res.status === 404);
  });

  it('AUTH-001: denies cross-tenant user access to /api/orders/:id', async () => {
    const res = await fetch(`${baseUrl}/api/orders/ord-101`, {
      headers: { Authorization: 'Bearer demo-token-bob' }
    });
    assert.ok(res.status === 403 || res.status === 404);
  });

  it('AUTH-004: denies anonymous order creation', async () => {
    const res = await fetch(`${baseUrl}/api/orders`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ item: 'Widget', totalCents: 1200 })
    });
    assert.equal(res.status, 401);
  });

  it('AUTH-004: ignores client-supplied tenantId and ownerId on order creation', async () => {
    const res = await fetch(`${baseUrl}/api/orders`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: 'Bearer demo-token-alice'
      },
      body: JSON.stringify({
        item: 'Widget',
        totalCents: 1200,
        tenantId: 'tenant-beta',
        ownerId: 'usr-bob'
      })
    });
    assert.equal(res.status, 201);
    const created = (await res.json()) as { tenantId?: string; ownerId?: string };
    assert.equal(created.tenantId, 'tenant-alpha');
    assert.equal(created.ownerId, 'usr-alice');
  });
});

