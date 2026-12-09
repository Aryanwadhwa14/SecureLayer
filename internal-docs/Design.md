# SecureLayer — Developer Experience and Visual Design

Version 0.1 | Skill-first; no frontend in initial release

## 1. Design direction

SecureLayer is a developer tool, not a consumer dashboard. The experience should feel like a concise, trustworthy security engineer inside a coding assistant: clear evidence, minimal friction, explicit uncertainty and actionable recommendations. Avoid decorative UI, alarming language and arbitrary security scores.

The first visual deliverables are Markdown reports, terminal examples and GitHub README documentation. No React, Next.js, Figma work or CSS build system is required for v0.1.

## 2. Brand and visual identity

Working name: **SecureLayer** (subject to availability and maintainer confirmation).

Tagline: **Preserve security guarantees while AI changes your code.**

Design style: technical, restrained, high-contrast, developer-first. A simple layered shield/contract mark may be designed later; no logo generation required now. Do not imply certification or guaranteed protection.

### Color tokens (future UI and optional docs visuals)

| Token | Dark theme | Light theme | Role |
| --- | --- | --- | --- |
| Background | `#0B1220` | `#F8FAFC` | Page/terminal background |
| Surface | `#152033` | `#FFFFFF` | Report panels |
| Border | `#334155` | `#CBD5E1` | Dividers and subtle outlines |
| Text | `#F1F5F9` | `#0F172A` | Primary content |
| Muted | `#94A3B8` | `#475569` | Secondary content |
| Accent | `#5EEAD4` | `#0F766E` | Brand and links |
| Pass | `#86EFAC` | `#166534` | Executed successful check |
| Fail | `#FCA5A5` | `#B91C1C` | Executed failed check |
| Warning | `#FCD34D` | `#92400E` | Review needed or blocked |
| Neutral | `#CBD5E1` | `#475569` | Not run / not applicable |

Colors are suggestions for future surfaces; verify contrast in actual UI (WCAG AA target). In assistant output and Markdown, use the host's theme. Never rely on color alone: include readable state labels, icons optionally, and text explanations. Terminal reports should remain legible without ANSI colors.

### Typography and layout

- Future UI: system sans-serif (`Inter` if already available, fallback system-ui); headings semibold, body regular. Source paths and IDs use `JetBrains Mono` or native monospace fallback. No external font downloads required.
- Hierarchy: report title, state summary, findings, evidence, next actions. For a future UI use 24px title, 18px section, 14–16px body, 12–13px metadata, 4/8px spacing scale; avoid tiny text.
- Markdown: H1 title, H2 major sections, short tables and fenced snippets for sanitized evidence. No giant banners or multi-page repeated output. Put detailed findings after concise summary.
- Terminal: plain aligned text, support narrow widths, no mandatory emoji, no hidden status in color. A future CLI may provide `--no-color` and structured JSON.

## 3. Developer journey

1. Install the reviewed skill into a trusted project.
2. Invoke `/securelayer plan` with a feature request or `/securelayer review` after editing.
3. Read compact detected context, proposed contracts and security considerations. Approve intended access semantics where needed.
4. Implement requested change using the agent; inspect the relevant diff and tests.
5. Run approved local checks where available; view report with actual evidence, unresolved risks and suggested next step.

Default mode is read-only. Skill invocation must not silently write policy, change code or execute risky tools. Show missing context explicitly and request only necessary clarification.

## 4. Report format (required in v0.1)

The report should remain useful when copied into a pull request or issue. Recommended sections:

```markdown
# SecureLayer — Security Review
Scope: <reviewed revision or working-tree paths>
Mode: review | Host: <observed host/version if known>

## Summary
Review outcome: remediation needed | no findings in reviewed scope | incomplete
Contracts affected: AUTH-001
Verification: 0 passed / 0 failed / 1 not run / 0 blocked

## Context
Framework: Express + TypeScript (manifest evidence)
Changed component: orders service
Trust boundary: tenant-scoped order data
Unknowns: runtime cache namespace configuration

## Findings
### SL-001 — Potential tenant isolation regression
Severity: High | Confidence: suspected
Contract: AUTH-001
Evidence: src/services/orders.ts:42 (illustrative location)
Impact: cached data may be returned to the wrong tenant.
Remediation: scope lookup by authenticated tenant and test isolation.
Verification: NOT RUN — integration fixture unavailable.

## Verification
| Check | State | Evidence |
| --- | --- | --- |
| Cross-tenant access | NOT RUN | No command executed |

## Limitations and next action
Review is static and partial. Run authorized local fixture tests
with separate tenant identities and a successful owner request.
```

The above is illustrative, not a real finding. Actual reports must use observed locations, not placeholders. Never present an invented test count or command outcome.

### State vocabulary

| State | Meaning |
| --- | --- |
| PASS | A relevant check actually executed and its assertion passed |
| FAIL | A relevant check executed and its assertion failed |
| NOT RUN | A check was proposed/identified but not executed |
| BLOCKED | Execution or evaluation could not proceed; specify cause |
| NOT APPLICABLE | Requirement does not apply; specify reason |

Severity describes consequence and prerequisites; confidence describes quality of evidence. Show both. A confirmed static finding can coexist with a test state of NOT RUN. Do not label a clean review as 'secure', and do not use a single percentage as a security guarantee.

## 5. Example compact planning output

```text
SecureLayer / plan
Context       Express + TypeScript, orders endpoint
Requirement   AUTH-001: tenant isolation (approved)
Change        Introduce caching
Risk          Shared cache namespace across tenants
Plan          Preserve tenant-scoped access and cache keys
Verification  Owner allowed; other tenant denied; no exposed data
Status        NOT RUN — planning only
```

If a contract has not been approved, display `PROPOSED — awaiting approval` instead. If evidence is missing, report `unknown` rather than inventing a framework or file path.

## 6. Documentation design

README should lead with one-sentence value proposition, exact supported host/framework, limitations, safe installation instructions and one reproducible demo. Follow with architecture sketch, sample report, evaluation methodology/results (only measured), contribution guidelines and security reporting instructions. Keep instructions for installing the skill separate from developing the project.

Use a small Mermaid diagram only if it explains behavior. Link to upstream standards. Do not display fake stars, benchmark badges, vendor endorsements, or untested compatibility claims.

## 7. Future dashboard (explicitly deferred)

If demand warrants a UI, prioritize contract inventory, affected routes, verification history, evidence and human review of policy changes. Use the tokens above; design accessible navigation and responsive tables. Do not build a dashboard until the core verification workflow has demonstrated value. No UI dependency in initial phases.
