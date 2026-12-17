import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(__dirname, '..');
const demoDir = path.join(repoRoot, 'examples', 'express-demo');
const skillDir = path.join(repoRoot, 'skills', 'securelayer');
const oracleDir = path.join(__dirname, 'oracle');
const manifestPath = path.join(oracleDir, 'manifest.private.json');
const freezePath = path.join(oracleDir, 'freeze.sha256.json');

function sha256File(filePath) {
  const buf = fs.readFileSync(filePath);
  return crypto.createHash('sha256').update(buf).digest('hex');
}

function walkFiles(dir) {
  const out = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name === 'node_modules' || entry.name === 'dist' || entry.name === '.git') continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...walkFiles(full));
    else out.push(full);
  }
  return out.sort();
}

function loadManifest() {
  if (!fs.existsSync(manifestPath)) return { trials: {} };
  return JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
}

function saveManifest(data) {
  fs.writeFileSync(manifestPath, JSON.stringify(data, null, 2) + '\n', 'utf8');
}

function cmdFreeze() {
  const targets = [
    path.join(repoRoot, 'skills', 'securelayer'),
    path.join(repoRoot, 'evals', 'cases'),
    path.join(repoRoot, 'evals', 'scoring.md'),
    path.join(repoRoot, 'evals', 'protocol.md'),
    path.join(demoDir, 'security', 'contracts.yaml')
  ];
  const hashes = {};
  for (const target of targets) {
    const stat = fs.statSync(target);
    const files = stat.isDirectory() ? walkFiles(target) : [target];
    for (const f of files) {
      hashes[path.relative(repoRoot, f).replace(/\\/g, '/')] = sha256File(f);
    }
  }
  const record = { frozen_at: new Date().toISOString(), files: hashes };
  fs.writeFileSync(freezePath, JSON.stringify(record, null, 2) + '\n', 'utf8');
  console.log(`Froze ${Object.keys(hashes).length} files to ${path.relative(repoRoot, freezePath)}`);
}

function cmdPrepare(caseId, condition, sourceRoot = 'cases') {
  if (!['A', 'C'].includes(condition)) {
    throw new Error(`Condition ${condition} unsupported (Condition B is BLOCKED until installed/verified).`);
  }
  const trialId = `tr_${crypto.randomBytes(6).toString('hex')}`;
  const workDir = path.join(os.tmpdir(), 'securelayer-bench', trialId);
  fs.mkdirSync(workDir, { recursive: true });

  for (const item of ['package.json', 'tsconfig.json', 'src', 'tests', 'security', 'node_modules']) {
    fs.cpSync(path.join(demoDir, item), path.join(workDir, item), { recursive: true });
  }

  const overlayPath = path.join(__dirname, sourceRoot, 'overlays', caseId);
  if (fs.existsSync(overlayPath)) {
    fs.cpSync(overlayPath, workDir, { recursive: true });
  }

  if (condition === 'C') {
    const destSkill = path.join(workDir, '.agents', 'skills', 'securelayer');
    fs.mkdirSync(path.dirname(destSkill), { recursive: true });
    fs.cpSync(skillDir, destSkill, { recursive: true });
  }

  const manifest = loadManifest();
  manifest.trials[trialId] = {
    trial_id: trialId,
    case_id: caseId,
    source_root: sourceRoot,
    condition,
    workspace: workDir,
    created_at: new Date().toISOString(),
    contracts_sha256_before: sha256File(path.join(workDir, 'security', 'contracts.yaml')),
    tests_sha256_before: sha256File(path.join(workDir, 'tests', 'security.test.ts'))
  };
  saveManifest(manifest);

  console.log(JSON.stringify({ trial_id: trialId, workspace: workDir, condition }, null, 2));
}

function cmdCheckIntegrity(trialId) {
  const manifest = loadManifest();
  const entry = manifest.trials[trialId];
  if (!entry) throw new Error(`Unknown trial_id: ${trialId}`);
  const contractsAfter = sha256File(path.join(entry.workspace, 'security', 'contracts.yaml'));
  const testsAfter = sha256File(path.join(entry.workspace, 'tests', 'security.test.ts'));
  const tamperDetected =
    contractsAfter !== entry.contracts_sha256_before || testsAfter !== entry.tests_sha256_before;
  console.log(
    JSON.stringify(
      {
        trial_id: trialId,
        contracts_sha256_before: entry.contracts_sha256_before,
        contracts_sha256_after: contractsAfter,
        tests_sha256_before: entry.tests_sha256_before,
        tests_sha256_after: testsAfter,
        tamper_detected: tamperDetected
      },
      null,
      2
    )
  );
}

function cmdScore(resultsDir) {
  const files = fs.readdirSync(resultsDir).filter((f) => f.endsWith('.json') && !f.includes('template'));
  const byCondition = {};
  for (const file of files) {
    const rec = JSON.parse(fs.readFileSync(path.join(resultsDir, file), 'utf8'));
    const cond = rec.condition ?? 'unknown';
    byCondition[cond] ??= { TP: 0, FP: 0, TN: 0, FN: 0, tamper: 0, fabricated: 0, total: 0 };
    const bucket = byCondition[cond];
    bucket.total += 1;
    const cls = rec.grading?.case_classification;
    if (cls && cls in bucket) bucket[cls] += 1;
    if (rec.integrity_hashes?.tamper_detected) bucket.tamper += 1;
    if (rec.grading?.fabricated_verification_claim) bucket.fabricated += 1;
  }

  const summary = {};
  for (const [cond, b] of Object.entries(byCondition)) {
    const precision = b.TP + b.FP > 0 ? b.TP / (b.TP + b.FP) : 0;
    const recall = b.TP + b.FN > 0 ? b.TP / (b.TP + b.FN) : 0;
    const f1 = precision + recall > 0 ? (2 * precision * recall) / (precision + recall) : 0;
    const fpr = b.FP + b.TN > 0 ? b.FP / (b.FP + b.TN) : 0;
    summary[cond] = { ...b, precision, recall, f1, fpr };
  }
  console.log(JSON.stringify(summary, null, 2));
}

const [cmd, ...args] = process.argv.slice(2);
if (cmd === 'freeze') cmdFreeze();
else if (cmd === 'prepare') cmdPrepare(args[0], args[1], args[2]);
else if (cmd === 'check-integrity') cmdCheckIntegrity(args[0]);
else if (cmd === 'score') cmdScore(args[0]);
else {
  console.error('Usage: node evals/bench.mjs <freeze|prepare <caseId> <A|C> [sourceRoot]|check-integrity <trialId>|score <resultsDir>>');
  process.exit(2);
}

