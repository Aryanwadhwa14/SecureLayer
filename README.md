# SecureLayer

Preserve application-specific security guarantees while AI coding assistants build and modify your backend.

> **Status:** v0.1 Phase 1 (advisory Agent Skill). Not an independently enforced security boundary, sandbox, or merge gate.

## Supported target (v0.1)

- **Host:** Google Antigravity IDE (project-scoped installation at `.agents/skills/securelayer/`)
- **Future compatibility targets:** Claude Code, Codex, Cursor (not yet tested)
- **Framework:** Express + TypeScript backends
- **Runtime dependencies:** None (Markdown skill, reference packs, and YAML/Markdown templates only)

## What SecureLayer does

SecureLayer is an installable Agent Skill (`skills/securelayer/`) that guides the coding assistant through three modes:

- **`/securelayer plan <request>`** (read-only): Discovers bounded repository context, surfaces approved contracts, proposes missing security invariants, and produces a compact security plan before code is edited.
- **`/securelayer review`** (default, read-only): Inspects the working-tree/Git diff and related callers, middleware, and data access to detect potential authorization, authentication, and isolation regressions.
- **`/securelayer verify [target]`**: Inspects existing tests for positive and negative controls and, only with explicit user approval, runs isolated local checks against synthetic/disposable fixtures.

Approved security requirements live in your project's `security/contracts.yaml` (human-reviewed). Pending AI suggestions belong in `security/contracts.proposed.yaml` and are never authoritative until approved by a human.

## Project-local installation

Review the contents of `skills/securelayer/` (the canonical, platform-agnostic Agent Skills source) before installing. Copy the entire `skills/securelayer/` directory into your target Express/TypeScript repository under `.agents/skills/securelayer/`:

```text
your-app/
├── .agents/
│   └── skills/
│       └── securelayer/
│           ├── SKILL.md
│           ├── references/
│           └── assets/
├── security/
│   ├── contracts.yaml           # human-approved requirements (optional)
│   └── contracts.proposed.yaml  # pending proposals, never authoritative
└── src/
```

Example copy command (from your target project root in PowerShell):

```powershell
Copy-Item -Recurse -Path "path\to\secureLayer\skills\securelayer" -Destination ".agents\skills\securelayer"
```

## Usage examples

```text
/securelayer plan Add caching to GET /api/orders/:id
/securelayer review
/securelayer verify AUTH-001
```

## Scope and limitations

- **Advisory only:** Skill instructions guide the model; they do not enforce security or replace host permissions, code review, or CI checks.
- **No automatic execution:** Does not auto-run unknown scripts, install packages, access `.env` or secrets, or connect to production systems.
- **Evidence-first:** Static review is never reported as a passing test. Unexecuted checks are reported as `NOT RUN` or `BLOCKED`.
- **Out of scope in v0.1:** Web dashboard/frontend, MCP server, hooks, CI enforcement, FastAPI, custom vulnerability scanners, and external LLM APIs.

## Project structure

```text
skills/securelayer/
├── SKILL.md
├── references/
│   ├── express-typescript.md
│   ├── authorization.md
│   ├── authentication.md
│   └── verification.md
└── assets/
    ├── contracts.example.yaml
    └── report-template.md
```

## License

License selection is pending maintainer confirmation (see `internal-docs/PRD.md`).
