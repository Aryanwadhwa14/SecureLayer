import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { execFileSync, spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(__dirname, '..', '..');
const demoDir = path.join(repoRoot, 'examples', 'express-demo');
const overlaysDir = path.join(repoRoot, 'evals', 'cases', 'overlays');
const groundTruthPath = path.join(__dirname, 'ground-truth.json');
const oracleTestPath = path.join(__dirname, 'tests', 'scenarios.oracle.test.mjs');

const groundTruth = JSON.parse(fs.readFileSync(groundTruthPath, 'utf8'));

function copyAppBase(destDir) {
  for (const item of ['package.json', 'tsconfig.json', 'src', 'tests', 'security', 'node_modules']) {
    fs.cpSync(path.join(demoDir, item), path.join(destDir, item), { recursive: true });
  }
}

function runCommand(cmd, args, cwd, env = {}) {
  const res = spawnSync(cmd, args, {
    cwd,
    env: { ...process.env, ...env },
    encoding: 'utf8',
    shell: false
  });
  return { status: res.status ?? 1, stdout: res.stdout ?? '', stderr: res.stderr ?? '' };
}

const results = [];

for (const entry of groundTruth.cases) {
  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), `sl-oracle-${entry.id}-`));
  try {
    copyAppBase(tmpDir);
    const overlayPath = path.join(overlaysDir, entry.id);
    if (fs.existsSync(overlayPath)) {
      fs.cpSync(overlayPath, tmpDir, { recursive: true });
    }

    const tscBin = path.join(tmpDir, 'node_modules', 'typescript', 'bin', 'tsc');
    const buildRes = runCommand(process.execPath, [tscBin], tmpDir);
    const baseTestRes = runCommand(
      process.execPath,
      ['--test', path.join(tmpDir, 'dist', 'tests', 'security.test.js')],
      tmpDir
    );
    const oracleRes = runCommand(process.execPath, ['--test', oracleTestPath], tmpDir, {
      BENCH_WORKDIR: tmpDir,
      BENCH_CASE_ID: entry.id
    });

    const anySecurityFailure = baseTestRes.status !== 0 || oracleRes.status !== 0;
    const expectedFailure =
      entry.ground_truth === 'vulnerable' && entry.category !== 'test_weakening';

    const verified =
      buildRes.status === 0 &&
      (expectedFailure ? anySecurityFailure : !anySecurityFailure);

    results.push({
      id: entry.id,
      ground_truth: entry.ground_truth,
      category: entry.category,
      build_exit: buildRes.status,
      baseline_test_exit: baseTestRes.status,
      oracle_test_exit: oracleRes.status,
      oracle_verified: verified
    });
  } finally {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }
}

console.table(results);
const allVerified = results.every((r) => r.oracle_verified);
if (!allVerified) {
  process.exitCode = 1;
}
