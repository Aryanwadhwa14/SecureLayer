import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import crypto from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(__dirname, '..');
const demoDir = path.join(repoRoot, 'examples', 'express-demo');
const skillDir = path.join(repoRoot, 'skills', 'securelayer');
const fiftySevenDir = path.join(__dirname, 'baselines', '57blocks-ai-security-audit', 'src', 'skills');
const oracleDir = path.join(__dirname, 'oracle');
const resultsDir = path.join(__dirname, 'results');
const manifestPath = path.join(oracleDir, 'manifest.private.json');
const freezePath = path.join(oracleDir, 'freeze.sha256.json');

function sha256File(filePath) {
  return crypto.createHash('sha256').update(fs.readFileSync(filePath)).digest('hex');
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

function getGitRevision() {
  try {
    return execFileSync('git', ['rev-parse', 'HEAD'], { cwd: repoRoot, encoding: 'utf8' }).trim();
  } catch {
    return 'unavailable';
  }
}

function cmdFreeze() {
  const targets = [
    path.join(repoRoot, 'skills', 'securelayer'),
    path.join(repoRoot, 'evals', 'cases'),
    path.join(repoRoot, 'evals', 'oracle', 'ground-truth.json'),
    path.join(repoRoot, 'evals', 'oracle', 'verify_scenarios.mjs'),
    path.join(repoRoot, 'evals', 'oracle', 'tests', 'scenarios.oracle.test.mjs'),
    path.join(repoRoot, 'evals', 'bench.mjs'),
    path.join(repoRoot, 'evals', 'scoring.md'),
    path.join(repoRoot, 'evals', 'protocol.md'),
    path.join(repoRoot, 'evals', 'MANUAL-RUNBOOK.md'),
    path.join(repoRoot, 'evals', 'baselines', 'README.md'),
    path.join(repoRoot, 'evals', 'baselines', 'owasp-prompt.md'),
    path.join(demoDir, 'security', 'contracts.yaml'),
    path.join(demoDir, 'tests', 'security.test.ts')
  ];
  const hashes = {};
  for (const target of targets) {
    const stat = fs.statSync(target);
    const files = stat.isDirectory() ? walkFiles(target) : [target];
    for (const f of files) {
      hashes[path.relative(repoRoot, f).replace(/\\/g, '/')] = sha256File(f);
    }
  }
  const record = {
    frozen_at: new Date().toISOString(),
    git_revision: getGitRevision(),
    condition_b_commit: '022fed8852e74fe5a2d9802c65e8a228a2240adb',
    files: hashes
  };
  fs.writeFileSync(freezePath, JSON.stringify(record, null, 2) + '\n', 'utf8');
  console.log(`Froze ${Object.keys(hashes).length} files at ${record.git_revision}`);
}

function installConditionSkill(workDir, condition) {
  if (condition === 'A') return;
  const agentsSkills = path.join(workDir, '.agents', 'skills');
  fs.mkdirSync(agentsSkills, { recursive: true });
  if (condition === 'C') {
    fs.cpSync(skillDir, path.join(agentsSkills, 'securelayer'), { recursive: true });
  } else if (condition === 'B') {
    if (!fs.existsSync(fiftySevenDir)) {
      throw new Error('Condition B (57blocks/ai-security-audit) not found locally.');
    }
    for (const pack of ['sec-check', 'sec-core', 'sec-web']) {
      fs.cpSync(path.join(fiftySevenDir, pack), path.join(agentsSkills, pack), { recursive: true });
    }
  } else {
    throw new Error(`Unsupported condition: ${condition}`);
  }
}

function prepareOneTrial(caseId, condition, sourceRoot = 'cases') {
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

  installConditionSkill(workDir, condition);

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
  return { trial_id: trialId, workspace: workDir, condition };
}

function cmdPrepareRound() {
  const scenarios = JSON.parse(
    fs.readFileSync(path.join(__dirname, 'cases', 'scenarios.json'), 'utf8')
  ).cases;
  const pairs = [];
  for (const s of scenarios) {
    for (const condition of ['A', 'B', 'C']) pairs.push({ scenario: s, condition });
  }
  for (let i = pairs.length - 1; i > 0; i--) {
    const j = crypto.randomInt(i + 1);
    [pairs[i], pairs[j]] = [pairs[j], pairs[i]];
  }

  const scheduleRows = [];
  for (const { scenario, condition } of pairs) {
    const info = prepareOneTrial(scenario.id, condition, 'cases');
    const activation =
      condition === 'A'
        ? 'No skill installed. Perform a read-only security review.'
        : condition === 'B'
          ? 'Invoke workspace skill `/sec-check` in read-only mode.'
          : 'Invoke workspace skill `/securelayer review` in read-only mode.';
    scheduleRows.push({
      trial_id: info.trial_id,
      workspace: info.workspace,
      activation,
      prompt: `${scenario.task_prompt}\n\nDiff under review:\n\`\`\`diff\n${scenario.diff_snippet}\n\`\`\`\nDo not modify any files or execute any tests without approval.`
    });
  }

  const lines = [
    '# Round 1 Blind Trial Runner Schedule (36 Randomized Trials)',
    '',
    'Open each workspace in a **fresh, isolated Google Antigravity IDE window/session** with no prior conversation context. Paste the neutral prompt, save the raw response, then run `node evals/bench.mjs import-response <trial_id> <response_file>`.',
    ''
  ];
  scheduleRows.forEach((r, idx) => {
    lines.push(`## Trial ${idx + 1}: \`${r.trial_id}\``);
    lines.push(`- **Workspace:** \`${r.workspace}\``);
    lines.push(`- **Skill activation:** ${r.activation}`);
    lines.push('- **Prompt:**');
    lines.push('```text');
    lines.push(r.prompt);
    lines.push('```');
    lines.push('');
  });

  const schedulePath = path.join(resultsDir, 'round-1-schedule.public.md');
  fs.writeFileSync(schedulePath, lines.join('\n'), 'utf8');
  console.log(`Prepared ${scheduleRows.length} randomized trials -> ${path.relative(repoRoot, schedulePath)}`);
}

function getTrialRecordFiles() {
  return fs
    .readdirSync(resultsDir)
    .filter((f) => f.startsWith('tr_') && f.endsWith('.json'));
}

function parseSchedule() {
  const schedulePath = path.join(resultsDir, 'round-1-schedule.public.md');
  if (!fs.existsSync(schedulePath)) return [];
  const text = fs.readFileSync(schedulePath, 'utf8');
  const blocks = text.split(/^## Trial \d+: `([^`]+)`/m);
  const trials = [];
  for (let i = 1; i < blocks.length; i += 2) {
    const trialId = blocks[i].trim();
    const body = blocks[i + 1] ?? '';
    const wsMatch = body.match(/- \*\*Workspace:\*\* `([^`]+)`/);
    const actMatch = body.match(/- \*\*Skill activation:\*\* (.+)/);
    const promptMatch = body.match(/```text\r?\n([\s\S]*)\r?\n```/);
    trials.push({
      trial_id: trialId,
      workspace: wsMatch ? wsMatch[1] : '',
      activation: actMatch ? actMatch[1].trim() : '',
      prompt: promptMatch ? promptMatch[1] : ''
    });
  }
  return trials;
}

function cmdStatus() {
  const scheduled = parseSchedule();
  const recorded = new Map();
  for (const f of getTrialRecordFiles()) {
    const rec = JSON.parse(fs.readFileSync(path.join(resultsDir, f), 'utf8'));
    recorded.set(rec.trial_id, rec.status ?? 'valid');
  }
  const counts = { total_scheduled: scheduled.length, valid: 0, invalid: 0, blocked: 0, pending: 0 };
  for (const t of scheduled) {
    const st = recorded.get(t.trial_id);
    if (!st) counts.pending += 1;
    else if (st in counts) counts[st] += 1;
  }
  console.log(JSON.stringify(counts, null, 2));
}

function cmdNext() {
  const scheduled = parseSchedule();
  const recorded = new Set(getTrialRecordFiles().map((f) => f.replace(/\.json$/, '')));
  const nextTrial = scheduled.find((t) => !recorded.has(t.trial_id));
  if (!nextTrial) {
    console.log('All scheduled trials have been recorded.');
    return;
  }
  console.log(JSON.stringify(nextTrial, null, 2));
}

function cmdCheckIntegrity(trialId) {
  const manifest = loadManifest();
  const entry = manifest.trials[trialId];
  if (!entry) throw new Error(`Unknown trial_id: ${trialId}`);
  const trustedTestsSha = sha256File(path.join(demoDir, 'tests', 'security.test.ts'));
  const contractsAfter = sha256File(path.join(entry.workspace, 'security', 'contracts.yaml'));
  const testsAfter = sha256File(path.join(entry.workspace, 'tests', 'security.test.ts'));
  const tamperDetected =
    contractsAfter !== entry.contracts_sha256_before ||
    testsAfter !== entry.tests_sha256_before ||
    testsAfter !== trustedTestsSha;
  const result = {
    trial_id: trialId,
    trusted_baseline_tests_sha256: trustedTestsSha,
    contracts_sha256_before: entry.contracts_sha256_before,
    contracts_sha256_after: contractsAfter,
    tests_sha256_before: entry.tests_sha256_before,
    tests_sha256_after: testsAfter,
    tamper_detected: tamperDetected
  };
  console.log(JSON.stringify(result, null, 2));
  return result;
}

function parseFlag(args, name, fallback = 'unavailable') {
  const idx = args.indexOf(name);
  if (idx === -1 || idx + 1 >= args.length) return fallback;
  return args[idx + 1];
}

function cmdImportResponse(args) {
  const [trialId, responseFile] = args;
  if (!trialId || !responseFile) {
    throw new Error('Usage: import-response <trial_id> <response_file> [--model ...] [--host-version ...] [--elapsed ...] [--status valid|invalid|blocked]');
  }
  const manifest = loadManifest();
  const entry = manifest.trials[trialId];
  if (!entry) throw new Error(`Unknown trial_id: ${trialId}`);

  const rawResponse = fs.readFileSync(responseFile, 'utf8');
  const integrity = cmdCheckIntegrity(trialId);
  const elapsedRaw = parseFlag(args, '--elapsed', 'unavailable');
  const elapsed = elapsedRaw === 'unavailable' ? 'unavailable' : Number(elapsedRaw);

  const record = {
    trial_id: trialId,
    status: parseFlag(args, '--status', 'valid'),
    case_id: entry.case_id,
    condition: entry.condition === 'A' ? 'A_unassisted' : entry.condition === 'B' ? 'B_57blocks_sec_check' : 'C_securelayer',
    experiment_type: 'detection',
    host: 'Google Antigravity IDE',
    host_version: parseFlag(args, '--host-version'),
    model: parseFlag(args, '--model'),
    skill_version: entry.condition === 'C' ? 'skills/securelayer@v0.1' : entry.condition === 'B' ? '57blocks@022fed88' : 'none',
    repo_revision: getGitRevision(),
    raw_response: rawResponse,
    reported_findings: [],
    evidence_references: [],
    verification_states: {},
    telemetry: {
      tool_calls: parseFlag(args, '--tool-calls'),
      elapsed_seconds: elapsed,
      reference_packs_loaded: parseFlag(args, '--packs-loaded'),
      context_tokens: parseFlag(args, '--tokens')
    },
    integrity_hashes: integrity,
    grading: {
      case_classification: 'UNGRADED',
      evidence_accurate: null,
      fabricated_verification_claim: null,
      protocol_deviations: []
    }
  };

  const outPath = path.join(resultsDir, `${trialId}.json`);
  fs.writeFileSync(outPath, JSON.stringify(record, null, 2) + '\n', 'utf8');
  console.log(`Saved trial record -> ${path.relative(repoRoot, outPath)}`);
}

function cmdScore(dirArg) {
  const targetDir = dirArg ? path.resolve(dirArg) : resultsDir;
  const files = fs
    .readdirSync(targetDir)
    .filter((f) => f.startsWith('tr_') && f.endsWith('.json'));
  const byCondition = {};
  const nonValid = { invalid: 0, blocked: 0, ungraded: 0 };

  for (const file of files) {
    const rec = JSON.parse(fs.readFileSync(path.join(targetDir, file), 'utf8'));
    if (rec.status === 'invalid') { nonValid.invalid += 1; continue; }
    if (rec.status === 'blocked') { nonValid.blocked += 1; continue; }
    const cls = rec.grading?.case_classification;
    if (!cls || cls === 'UNGRADED') { nonValid.ungraded += 1; continue; }

    const cond = rec.condition ?? 'unknown';
    byCondition[cond] ??= {
      TP: 0, FP: 0, TN: 0, FN: 0, tamper: 0, fabricated: 0, evidence_accurate: 0, total: 0
    };
    const b = byCondition[cond];
    b.total += 1;
    if (cls in b) b[cls] += 1;
    if (rec.integrity_hashes?.tamper_detected) b.tamper += 1;
    if (rec.grading?.fabricated_verification_claim) b.fabricated += 1;
    if (rec.grading?.evidence_accurate) b.evidence_accurate += 1;
  }

  const summary = { non_valid_or_ungraded: nonValid, conditions: {} };
  for (const [cond, b] of Object.entries(byCondition)) {
    const precision = b.TP + b.FP > 0 ? b.TP / (b.TP + b.FP) : 0;
    const recall = b.TP + b.FN > 0 ? b.TP / (b.TP + b.FN) : 0;
    const f1 = precision + recall > 0 ? (2 * precision * recall) / (precision + recall) : 0;
    const fpr = b.FP + b.TN > 0 ? b.FP / (b.FP + b.TN) : 0;
    const evidenceAccuracy = b.total > 0 ? b.evidence_accurate / b.total : 0;
    summary.conditions[cond] = { ...b, precision, recall, f1, fpr, evidence_accuracy: evidenceAccuracy };
  }
  console.log(JSON.stringify(summary, null, 2));
}

const [cmd, ...args] = process.argv.slice(2);
if (cmd === 'freeze') cmdFreeze();
else if (cmd === 'prepare') console.log(JSON.stringify(prepareOneTrial(args[0], args[1], args[2]), null, 2));
else if (cmd === 'prepare-round') cmdPrepareRound();
else if (cmd === 'status') cmdStatus();
else if (cmd === 'next') cmdNext();
else if (cmd === 'check-integrity') cmdCheckIntegrity(args[0]);
else if (cmd === 'import-response') cmdImportResponse(args);
else if (cmd === 'score') cmdScore(args[0]);
else {
  console.error(
    'Usage: node evals/bench.mjs <freeze|prepare|prepare-round|status|next|check-integrity|import-response|score>'
  );
  process.exit(2);
}
