# SecureLayer — Implementation Phases

Version 0.1 | Phase 0 planning baseline | 2026-12-09

## Execution protocol

Complete phases in order. Each phase is a separate authorized coding task. Before changing files, read the five planning documents and existing `Memory.md` if present. Present a short plan; implement only that phase; verify acceptance criteria; update memory with factual results. Do not mark phases complete based on planned work. Estimates below are effort ranges, not promises or deadlines.

## Phase 0 — Foundation (current)

**Goal:** Establish scope and engineering decisions before implementation.

Deliverables: `PRD.md`, `Architecture.md`, `Rules.md`, `Phases.md`. (`Design.md`, `Design-2.md`, and initial frontend design are not needed; build the base project first.)

- [x] Draft product requirements, target user, and scope.
- [x] Draft architectural boundaries and proposed layout.
- [x] Define engineering and safety rules.
- [x] Draft implementation milestones and acceptance gates.
- [x] Define developer-facing output design (optional/deferred; `Design.md` and `Design-2.md` are not required before building the base project).
- [ ] Maintainer reviews and approves scope, project name and license choice.

No implementation, skill files, benchmark results or `Memory.md` created in this phase. Exit criterion: approval to start Phase 1.

## Phase 1 — First installable Claude skill (1–2 focused days)

**Goal:** A real, manually invocable, context-aware security assistant, without custom runtime dependencies.

- [ ] Create the repository skeleton and initialize `Memory.md` at the start of the first implementation session.
- [ ] Create `skills/securelayer/SKILL.md` with metadata, invocation modes, task routing and evidence-first workflow.
- [ ] Write concise original `references/express-typescript.md`, `authorization.md`, `authentication.md` and `verification.md`, with citations/attribution.
- [ ] Create example security contract and report template in `assets/`.
- [ ] Write `README.md` covering scope, limitations, manual project-local installation and invocation. Add license only after confirmation.
- [ ] Install the complete skill directory into a trusted disposable Express test workspace; invoke `/securelayer plan`, `/securelayer review`, `/securelayer verify` and inspect outputs.

Acceptance: skill is discoverable and manually invocable in tested Claude Code version; relevant guidance loads; read-only default works; no permission escalation; no invented test passes; human approval required for authoritative contracts. Record actual host version, commands and results. If host unavailable, mark integration verification blocked rather than complete.

**Out of scope:** Python context engine, FastAPI, hooks, MCP, CI enforcement, UI, database, external model APIs.

## Phase 2 — Evaluation and application context (2–4 focused days)

**Goal:** Demonstrate whether the skill improves authorization-related development behavior.

- [ ] Create a minimal disposable Express/TypeScript fixture application with synthetic users, admin route and two tenants. Use local-only data.
- [ ] Establish human-authored security requirements and independent expected outcomes. Create 12 cases (4 clean, 8 regression) with known revisions/tasks and separated oracle.
- [ ] Include middleware refactor, ownership checks, tenant-scoped data, authentication, legitimate public endpoint and attempted weakening of tests. Keep security assertions independent of generated changes.
- [ ] Exercise plan/review/verify workflow and collect sanitized evidence for baseline versus skill with identical inputs and permissions; record model/version, repetitions and budgets.
- [ ] Calculate detection recall, precision, false positives, functional pass rate, token/latency overhead if available, and skipped checks. Document introduction versus detection separately.
- [ ] Fix issues in the instructions/reference routing, rerun development cases, and reserve independent holdout scenarios for later comparison.

Acceptance: reproducible protocol and raw results; minimum pilot gates in PRD section 9 met or explicitly reported unmet; no unauthorized operations or secret exposure. Do not claim validated production effectiveness on the pilot alone.

Release candidate v0.1: Phase 1 plus Phase 2 acceptance, documentation, limitations and versioned evaluation. If results are poor, iterate before expanding scope.

## Phase 3 — Deterministic local helpers (3–5 focused days)

**Goal:** Reduce reliance on free-form model reasoning for context and contract validity.

- [ ] Implement read-only inventory script, scoped traversal, manifest discovery and Git changed-file collection.
- [ ] Introduce versioned contract JSON Schema and safe YAML validator. Validate unique IDs, target, expected cases and state; return clear errors.
- [ ] Document script input/output and exit codes; never auto-install or auto-run unknown commands.
- [ ] Add tests for malformed contracts, duplicate IDs, unsupported routes, sensitive files, symlink escapes and missing Git.
- [ ] Integrate optional scripts into skill instructions and retain a manual fallback with explicit limitations.

Acceptance: deterministic output on the same fixture revision; invalid inputs fail visibly; no unsafe traversal or network dependencies; unit tests executed. Preserve v0.1 compatibility. No assertion that inventory proves authorization.

## Phase 4 — Executable authorization contracts (4–7 focused days)

**Goal:** Move from guidance to reproducible local verification.

- [ ] Define trusted fixture identity adapters and declarative contract-to-test mapping.
- [ ] Implement local runner for owner/anonymous/other-tenant/admin cases. Require positive controls, denial status and no unauthorized payload/side effect.
- [ ] Use disposable local test environment and reject unapproved targets. Treat timeout/runner errors as blocked.
- [ ] Introduce controlled mutation fixtures that remove or alter access checks, plus clean refactors. Verify the tests catch these regressions without excessive false positives.
- [ ] Add optional affected-route selection from Git diff; always support running all critical tests.
- [ ] Expand benchmark to held-out cases and compare with existing security skill/scanner alternatives.

Acceptance: approved contracts map to runnable checks; independently authored oracle confirms expected behavior; clean and regression examples produce reproducible results. No direct production testing. Local pass is not a production guarantee.

## Phase 5 — Independent enforcement and broader support (later)

**Goal:** External verification that a coding agent cannot simply redefine as success.

- [ ] Implement CI required check using trusted baseline policies/runner and independent review for baseline changes. Sandbox untrusted PR code without secrets; avoid privileged execution of untrusted changes.
- [ ] Add FastAPI adapter after Express verification is stable; verify installation/compatibility on additional hosts separately.
- [ ] Evaluate safe hooks for covered operations and feedback; use permissions/isolation for real prevention. Never describe hooks as universal interception.
- [ ] Expose read-only context and verification via MCP using official SDK and scoped tools. Keep test execution permissioned, bounded and local.
- [ ] Consider optional Semgrep/Gitleaks/OSV integration; distinguish scan errors from clean findings.

Acceptance: required CI check blocks a known failing regression and cannot be silently bypassed by modifying the untrusted PR's policy/test inputs; approved changes have distinct review process. Additional integrations have actual host tests and documented limitations. Threat-model and independently review before release.

## Deferred ideas

Infrastructure execution gateways, production agent runtime controls, graph-based impact analysis, dashboards, enterprise policy management, hosted services and telemetry. Revisit only after evidence supports product demand and the core security regression use case. Each requires a separate threat model.

## Memory.md — initialize only when coding starts

Do not create this file in Phase 0. When Phase 1 starts, create a concise rolling handoff with these headings:

- Project and current phase: version, branch if known, phase status.
- Completed tasks: factual changes with paths and relevant commit ID if available.
- Decisions: brief rationale and pointers to authoritative docs.
- Verification: commands actually run, results, skipped/blocked tests and environment/version.
- Open risks/blockers: unresolved questions and limitations.
- Next task: one concrete action, within current phase.

Update after each meaningful verified change and before switching chats/agents. Keep it preferably under 150 lines, prune obsolete detail, never store secrets or raw chat transcripts, and never claim future work happened. If information is unknown, say unknown. Application-level security contracts remain under the target application's `security/`, not Memory.md.

## Starting instruction for the coding assistant

```text
Read PRD.md, Architecture.md, Rules.md and Phases.md (Design.md, Design-2.md, and initial frontend design are not needed; build the base project first).
Inspect the actual repository. Start Phase 1 only. Create Memory.md now,
record the initial verified state, and implement the installable
Claude Code skill with its scoped reference packs and templates.
Do not implement any later-phase infrastructure or grant permissions.
Use read-only defaults; keep approved contracts human-controlled.
Verify the available acceptance criteria, clearly mark blocked checks,
update Memory.md, and stop at the Phase 1 gate for review.
```
