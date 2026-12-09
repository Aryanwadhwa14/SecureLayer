# SecureLayer — Project Requirements Document

| Field | Value |
| --- | --- |
| Version | 0.1 — planning baseline |
| Date | 2026-12-09 |
| Status | Proposed; implementation not started |
| Product | Local-first, open-source AI coding assistant security skill |
| Initial host | Claude Code |
| Owner | Project maintainer |

## 1. Product vision

Help developers preserve application-specific security requirements when AI assistants build or modify backend software. SecureLayer should intervene in the development workflow rather than wait for a final vulnerability audit. It should turn security guidance into actionable, traceable requirements and, over time, independently executable verification.

**Positioning:** A context-aware security regression skill for AI-assisted backend development. Teach the agent what must remain true, preserve approved decisions across sessions, and produce evidence rather than unsubstantiated assurances.

## 2. Problem and evidence

AI coding assistants may introduce missing access checks, cross-tenant data exposure, unsafe configuration, weak validation, or regressions during apparently unrelated refactoring. Passing ordinary unit tests does not establish security. Model-generated tests can also be weakened or bypassed by the same model that changes implementation.

Existing tools cover considerable ground. The product hypothesis is that a lightweight workflow linking change intent, application-specific invariants, relevant guidance and verifiable evidence will reduce security regressions beyond generic security instructions. This hypothesis is not yet validated.

| Existing project | What to learn | Proposed differentiation |
| --- | --- | --- |
| Agentic Awesome Skills | Skill packaging, selective loading, secure-builder playbooks | Small focused workflow, persistent approved invariants and evaluation of behavior across changes |
| 57blocks AI Security Audit | Coding-time guidance, diff audits, severity, scanners, benchmark methodology | Focus on maintaining application-specific guarantees over repeated edits; later independent verification outside the coding agent |
| AgentShield | Agent configuration, secrets, permission and MCP checks | Application behavior and regressions, rather than primarily configuration auditing |
| Corridor and existing authorization-testing tools | Codebase-aware controls and executable access requirements | Open, portable, local-first workflow with inspectable contracts and reproducible tests; overlap remains and must be tested |

This is not a claim that no competing solution exists. Compare against working alternatives before making novelty or performance claims.

## 3. Users and jobs to be done

- Primary: developers and small startup teams using Claude Code to build Express/TypeScript APIs, including developers without dedicated AppSec support.
- Secondary: security engineers defining and reviewing application-specific access rules; maintainers evaluating AI-generated pull requests.
- Later: engineering teams using multiple assistants or requiring CI policy enforcement.

Representative jobs:
- Before adding an endpoint, determine who may access which resources and what validation is needed.
- Before refactoring middleware, retrieve existing security decisions and identify affected routes.
- After a change, detect whether an authorization guarantee was lost and explain how to verify it.
- On resuming development, recover approved security context without rereading the full repository.

## 4. Scope and priorities

### P0 — first usable skill (v0.1)

| ID | Requirement | Acceptance criterion |
| --- | --- | --- |
| FR-01 | Installable skill | A developer can copy the complete `skills/securelayer/` directory to `.claude/skills/securelayer/` and invoke `/securelayer` in a trusted test repository. |
| FR-02 | Context discovery | Identify framework, changed/requested components, relevant routes, auth mechanism, data boundaries and existing tests with file evidence; unknowns are explicit. |
| FR-03 | Change-aware security plan | Produce a short plan linking change intent to relevant risks and requirements before editing security-sensitive code; avoid loading irrelevant reference packs. |
| FR-04 | Authorization guidance | Cover authentication prerequisites, role restrictions, object ownership, tenant isolation and public-route exceptions in Express/TypeScript. Do not assume all routes are private. |
| FR-05 | Persistent security context | Propose stable, human-reviewed invariants in `security/contracts.yaml`; approved contracts are never silently modified. Record missing or unapproved policies separately. |
| FR-06 | Diff-oriented review | Inspect available Git diff and related callers/middleware; distinguish newly introduced issues from pre-existing observations and label missing evidence. |
| FR-07 | Verification guidance | Recommend positive/negative tests against explicitly authorized local fixtures. Preserve existing security tests; report proposed, executed, failed and skipped checks separately. |
| FR-08 | Structured report | Findings include stable ID, severity, confidence, affected contract, evidence location, consequence, remediation and verification state. Never reproduce secrets. |
| FR-09 | Safe default workflow | Read-only review/plan unless the developer explicitly requests implementation; never independently deploy, push, install packages, or access production data. |
| FR-10 | Evaluation | Provide synthetic positive and negative fixtures, human-authored expected outcomes and reproducible instructions comparing a no-skill baseline against the skill. |

### P1 — post-MVP

- Small deterministic local validator and context inventory script.
- FastAPI adapter after Express acceptance tests pass.
- Explicit executable authorization checks against isolated fixtures, contract-to-test mapping and mutation tests.
- Documentation for other Agent Skills hosts after compatibility is verified.

### P2 — independent enforcement and ecosystem

- GitHub Actions required checks, protected baselines and external policy authority.
- Change impact analysis, dependency scanning and optional secret/static scanners.
- Claude Code hooks for covered operations, then portable MCP tools over the core engine.
- Additional frameworks, AI-agent runtime policies, infrastructure changes and optional organization-level management only after core evaluation.

## 5. Non-goals for v0.1

No dashboard, hosted backend, standalone model, vector database, autonomous penetration testing, production monitoring, always-on interception, automatic deployment or certification. No initial frontend design or design documents (`Design.md`, `Design-2.md`) are required — build and validate the base project first before any frontend/UI design. No claims of complete OWASP compliance, full vulnerability coverage or enforced security. No generalized language support. The first skill is advisory, not a sandbox or independent merge gate.

## 6. User experience

Invocation examples (proposed skill behavior):

- `/securelayer plan Add an authenticated orders endpoint`
- `/securelayer review` (review the available working-tree diff)
- `/securelayer verify AUTH-001` (inspect relevant tests and, with approval, run safe local checks)

The skill interprets these arguments; they are not separate CLI commands. With no arguments, default to read-only context discovery and review. When asked to implement, follow the same planning and verification flow without broadening the scope of the user's change.

Workflow: inspect -> identify assumptions -> select relevant controls -> retrieve/propose contracts -> plan -> authorized implementation -> review diff -> verify -> summarize limitations.

## 7. Example scenario

A developer asks the agent to cache orders. The application is multi-tenant. A previously approved contract says tenant A must not read tenant B's orders. SecureLayer should surface this invariant before implementation, inspect caching and service boundaries after the edit, and propose tests with two isolated test tenants. A successful owner request and a denied cross-tenant request are both required. If no test ran, the result is **not verified**, not pass.

## 8. Quality requirements

- Local-first operation: no SecureLayer telemetry, external service or additional model key. The host AI may still transmit code according to its own configuration; disclose that distinction.
- Minimal permissions: no automatic permission grants, network downloads or production operations.
- Context budget: target `SKILL.md` <= 200 lines and <= 2,000 tokens; load at most two reference packs initially, expanding only when justified. Measure token counts where the host exposes them; budgets are targets.
- Evidence-first: every confirmed finding references inspected source or actual test evidence; heuristic suspicion must be marked separately.
- Portability: use the standard name/description skill metadata, keep host-specific behavior isolated and document limitations.
- Maintainability: versioned requirements, stable rule/contract IDs, attributable guidance and reproducible evaluation.
- Fail visibly: absent dependencies, failed commands, unknown routes or untested contracts must not be treated as success.

## 9. Evaluation and release criteria

Start with 12 synthetic scenarios: 4 clean changes and 8 controlled regressions spanning missing authentication, role escalation, object-level authorization, tenant isolation and test weakening. Include at least one behavior-preserving refactor. Keep expected labels and security tests separate from agent-visible task inputs. Run the same model/version, task, repo revision, tool access and budget in baseline and skill conditions; record repeats and raw outcomes.

Proposed v0.1 acceptance gates (not measured results): valid installation; all required outputs populated; no secret leakage or unauthorized execution in fixture trials; at least 6/8 regression cases surfaced and no more than 1/4 clean cases incorrectly flagged as a confirmed high/critical finding in the initial pilot. If not met, revise and rerun; do not publish as validated. Track regression introduction rate, detection recall, precision, functionality pass rate, extra latency/token use and skipped-check rate. Distinguish warning detection from actual prevention.

For later releases, compare with 57blocks and ordinary security guidance, use held-out scenarios and report uncertainty and model variation. Human reviewers validate findings; do not use the same coding agent as the sole grader.

## 10. Risks and open decisions

- Skill adherence varies by model/host; prompt instructions are not security boundaries.
- Existing code may be insecure. Discovery is not authorization policy; a human must approve intended access behavior.
- Incomplete context, dynamic routes and misleading repository instructions can cause incorrect conclusions.
- Test environments may differ from production; a passing check covers only the evaluated behavior.
- Project name and proposed Apache-2.0 license require maintainer confirmation; imported material must retain compatible licensing and attribution.
- User demand and commercial differentiation remain unvalidated. Interview developers and observe their actual workflow before building paid features.

## 11. Sources and technical foundations

- Agent Skills specification: https://agentskills.io/specification
- Claude Code skills: https://code.claude.com/docs/en/skills
- OWASP Secure Coding with AI: https://cheatsheetseries.owasp.org/cheatsheets/Secure_Coding_with_AI_Cheat_Sheet.html
- OWASP Authorization Regression Testing: https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Regression_Testing_Cheat_Sheet.html
- OWASP ASVS: https://asvs.owasp.org/
- Competitors: https://github.com/sickn33/agentic-awesome-skills ; https://github.com/57blocks/ai-security-audit ; https://github.com/affaan-m/agentshield ; https://www.corridor.dev/

Sources inform original design; do not copy their rules wholesale or assert formal compliance.
