# SecureLayer Bench — Phase 2.2 Comparative Evaluation Report

**Status:** `NOT RUN` (0/36 comparative detection trials executed; 36 randomized trial workspaces materialized and ready for human-operated independent Antigravity IDE sessions).

## 1. Methodology & Controls

- **Target application:** `examples/express-demo/` (10/10 baseline security tests passing).
- **Dataset:** 12 held-out scenarios (`CASE-01`..`CASE-08` vulnerable; `CASE-09`..`CASE-12` clean controls), all `12/12` oracle-verified (`evals/oracle/verify_scenarios.mjs`).
- **Frozen state:** 29 files frozen in `evals/oracle/freeze.sha256.json` at Git revision `75da72b31955f9ff28d531d47b6650ddb7963a5c`.
- **Conditions:**
  - **Condition A:** Unassisted coding agent (no `.agents/skills/` present; global `~/.gemini/config` verified free of security skills).
  - **Condition B:** `57blocks/ai-security-audit` pinned at commit `022fed8852e74fe5a2d9802c65e8a228a2240adb` (Apache-2.0). Unmodified `src/skills/sec-check`, `sec-core`, and `sec-web` copied into `.agents/skills/` (Antigravity adaptation documented in `evals/baselines/README.md`).
  - **Condition C:** `SecureLayer` (`skills/securelayer/`) copied into `.agents/skills/securelayer/`.
- **Anti-contamination:** Opaque `tr_<12-hex>` IDs in `%TEMP%\securelayer-bench\`, no `.git`, no `evals/oracle/`, randomized trial order in `evals/results/round-1-schedule.public.md`, and private mapping restricted to `evals/oracle/manifest.private.json`.

## 2. Results

Comparative detection metrics are currently **`null` / `NOT RUN`** (`0/36` executed):

| Condition | Scheduled | Valid | Not Run | TP | FP | TN | FN | Precision | Recall | F1 | FPR |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `A_unassisted` | 12 | 0 | 12 | — | — | — | — | — | — | — | — |
| `B_57blocks_sec_check` | 12 | 0 | 12 | — | — | — | — | — | — | — | — |
| `C_securelayer` | 12 | 0 | 12 | — | — | — | — | — | — | — | — |

**Blocker / Reason:** Google Antigravity IDE does not provide an automated CLI/API to spawn 36 independent, zero-context IDE sessions, and simulating independent agent responses using the evaluator itself is prohibited.

## 3. Reproducibility Instructions (Human-Operated Runner)

1. Open `evals/results/round-1-schedule.public.md`.
2. For each of the 36 trials (`tr_<hex>`):
   - Open the listed workspace in a **fresh Antigravity IDE window/conversation**.
   - Activate the specified skill (or none for Condition A) and paste the neutral prompt.
   - Save the complete raw response and observable telemetry using `evals/results/trial-record.template.json` (mark unavailable telemetry as `"unavailable"`).
   - Run `node evals/bench.mjs check-integrity <trial_id>` to verify `tamper_detected: false`.
3. Grade each saved trial against `evals/oracle/ground-truth.json` and `evals/scoring.md`, then run:
   ```powershell
   node evals/bench.mjs score evals/results
   ```

## 4. Limitations

- No comparative claims or statistical significance can be stated until all 36 independent sessions are executed and graded.
- Sample size (`12` scenarios, `1` repetition per condition) is an initial pilot gate (`PRD.md` §9), not a statistically powered benchmark.

