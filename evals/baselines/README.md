# Condition B & Alternative Baseline Notes

- **Condition B (`57blocks/ai-security-audit`):**
  - Repository: `https://github.com/57blocks/ai-security-audit`
  - Pinned commit SHA: `022fed8852e74fe5a2d9802c65e8a228a2240adb`
  - License: Apache-2.0 (`evals/baselines/57blocks-ai-security-audit/LICENSE`)
  - Antigravity adaptation: Copies unmodified `src/skills/sec-check`, `src/skills/sec-core`, and `src/skills/sec-web` into `.agents/skills/` in disposable trial workspaces (since `dist/` ships only Claude Code, Codex, and Cursor bundles). No security reasoning is modified; external scanners (`gitleaks`/`semgrep`) are optional in `sec-check`.
  - Excluded from Git via `.gitignore` (`evals/baselines/57blocks-ai-security-audit/`).

- **Alternative Baseline (`owasp-prompt.md`):**
  - Standardized generic OWASP security-review prompt (`Condition B_alt`), kept separate from Condition B and never labeled as 57blocks.

