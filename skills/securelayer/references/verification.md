# Verification & Test Integrity Reference

Concise, original guidance grounded in the OWASP Authorization Regression Testing Cheat Sheet.

## 1. Execution safety rules

- **Inspect before running:** Read test files before running them to confirm they target an isolated/loopback test environment or in-memory fixture, with synthetic identities only.
- **User approval required:** Never run unknown scripts, install packages, or target non-local URLs. If no approved local test runner/fixture is available, report `NOT RUN` or `BLOCKED`.
- **Preserve existing tests:** Never delete, skip, or weaken existing security assertions to make a build pass.

## 2. Required test matrix for authorization contracts

For any protected endpoint or contract, verify **both** positive and negative controls:

1. **Positive control (legitimate actor):** Authenticated owner / authorized role succeeds (`200`/`201`/`204`) and receives expected data. (Prevents a broken endpoint that denies *everyone* from passing.)
2. **Anonymous / unauthenticated:** Request without credentials is denied (application-defined `401` or `403`, never `200`) with no sensitive payload.
3. **Cross-tenant / non-owner:** Authenticated user from another tenant or non-owner is denied (`403` or `404` per app convention) with **no** leaked fields and **no** state mutation.
4. **Privilege escalation (if role-restricted):** Lower-privileged user cannot invoke admin/privileged actions.

## 3. Reporting states accurately

- `PASS`: Test actually executed in this session and all positive + negative assertions passed.
- `FAIL`: Test executed and an assertion failed (include sanitized command/output).
- `NOT RUN`: Check was designed/recommended but not executed.
- `BLOCKED`: Missing test fixture, missing dependency, or permission/environment block (state exact cause).
- `NOT APPLICABLE`: Explicitly explain why the check does not apply.

## Attribution

- OWASP Authorization Regression Testing Cheat Sheet: https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Regression_Testing_Cheat_Sheet.html

