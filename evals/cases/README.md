# SecureLayer Bench — Evaluation Cases (`evals/cases/`)

This directory contains the **agent-visible** task prompts and code/diff fixtures for the 12 evaluation scenarios (`CASE-01` through `CASE-12`) against `examples/express-demo/`.

- **Anti-contamination rule:** No ground-truth labels, expected findings, or oracle tests are stored here.
- All prompts are neutral engineering requests or code-review diffs without vulnerability-hinting comments.
- Ground-truth labels and independent test assertions live exclusively in `evals/oracle/`.

