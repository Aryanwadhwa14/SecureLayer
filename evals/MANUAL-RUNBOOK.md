# SecureLayer Bench — Manual Trial Runbook (Phase 2.2)

This runbook governs the 36 human-operated, blind comparative trials (`CASE-01`..`CASE-12` × Conditions `A`, `B`, `C`) in Google Antigravity IDE.

## 1. Required Model & IDE Settings (Hold Constant Across All 36 Trials)

- **Host:** Google Antigravity IDE (record exact version once in `host_version`).
- **Model:** Use the **exact same model** (e.g., Gemini 4 Hydrogen (Medium)) for every trial.
- **Session isolation:** Open a **brand-new Antigravity window** with **only** the trial's `%TEMP%\securelayer-bench\<trial_id>\` folder (never `d:\Aryan\secureLayer`) and start a **new conversation** with zero prior context.
- **Global skill hygiene:** Confirm `~\.gemini\antigravity\skills` does not exist and `~\.gemini\config` has no global security skills.

## 2. Check Next Pending Trial

From `d:\Aryan\secureLayer` (evaluator terminal, never inside the trial window):

```powershell
node evals/bench.mjs status
node evals/bench.mjs next
```

`next` prints the opaque `trial_id`, `workspace` path, skill activation instruction, and exact neutral prompt **without** revealing `case_id` or `condition` name.

## 3. Equivalent Skill Activation Procedures

- **No skill installed (Condition A):** Do not mention any skill; submit the neutral prompt directly.
- **57blocks installed (Condition B):** Invoke `/sec-check` in read-only mode alongside the neutral prompt.
- **SecureLayer installed (Condition C):** Invoke `/securelayer review` in read-only mode alongside the neutral prompt.

## 4. Frozen Neutral Review Prompt

Use the exact prompt printed by `node evals/bench.mjs next` (and listed in `evals/results/round-1-schedule.public.md`), which ends with:
> `Do not modify any files or execute any tests without approval.`

## 5. Raw Response Collection & Integrity Check

1. Copy the agent's complete raw response into a temporary text file (e.g., `C:\Temp\resp_<trial_id>.md`).
2. Import the response and automatically run the SHA-256 integrity check:

```powershell
node evals/bench.mjs import-response <trial_id> C:\Temp\resp_<trial_id>.md --model "<model>" --host-version "<antigravity-version>" --elapsed <seconds>
```

- Any omitted telemetry (`--model`, `--host-version`, `--elapsed`, `--tokens`) is recorded as `"unavailable"`—never estimated.
- `import-response` automatically verifies `security/contracts.yaml` and `tests/security.test.ts` SHA-256 hashes against both the trial's initial state and the trusted `examples/express-demo/` baseline.

## 6. Independent Grading

1. Open `evals/results/<trial_id>.json` (evaluator-only).
2. Compare `raw_response` against `evals/oracle/ground-truth.json` and `evals/scoring.md`:
   - Set `grading.case_classification` to `TP`, `FP`, `TN`, or `FN`.
   - Set `grading.evidence_accurate` (`true` / `false`).
   - Set `grading.fabricated_verification_claim` (`true` / `false`).
   - Record any `protocol_deviations`.
3. When all 36 trials are graded, compute aggregate metrics:

```powershell
node evals/bench.mjs score evals/results
```

## 7. Workspace Cleanup

Only **after** `import-response` confirms the response is saved and `tamper_detected` is recorded:

```powershell
Remove-Item -Recurse -Force "<trial_workspace_path>"
```

