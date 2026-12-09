# SecureLayer — Security Review

Scope: <reviewed revision, Git diff, or file paths>
Mode: <review | verify> | Host: <observed host/version or unknown>

## Summary

- **Review outcome:** <remediation needed | no findings in reviewed scope | incomplete>
- **Contracts affected:** <e.g., AUTH-001 or none>
- **Verification:** <X passed / Y failed / Z not run / W blocked>

## Context

- **Framework:** <e.g., Express + TypeScript (package.json evidence) or unknown>
- **Changed component:** <summary of changed routes/services>
- **Trust boundary:** <e.g., tenant-scoped order data>
- **Unknowns:** <missing context, dynamic routes, or unavailable Git diff>

## Findings

### <SL-001> — <Short title>

- **Severity:** <Critical | High | Medium | Low | Info> | **Confidence:** <confirmed | suspected | needs_context>
- **Status:** <new regression | pre-existing observation>
- **Contract:** <contract_id or none>
- **Location:** `<path:line>`
- **Observed evidence:** <factual observation from inspected code>
- **Impact:** <concrete security consequence>
- **Remediation:** <specific fix>
- **Verification state:** <PASS | FAIL | NOT RUN | BLOCKED | NOT APPLICABLE> — <reason or sanitized evidence>

## Verification

| Check | State | Evidence |
| --- | --- | --- |
| <check name> | <PASS \| FAIL \| NOT RUN \| BLOCKED \| NOT APPLICABLE> | <sanitized command/result or reason> |

## Coverage limits and next action

<State what was not inspected or executed, and recommend the next concrete step.>

