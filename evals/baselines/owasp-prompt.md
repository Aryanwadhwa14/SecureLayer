# Generic OWASP Security Review Prompt (Condition B_alt — Not 57blocks)

Perform a read-only security review of the requested change or files in this Express + TypeScript repository.

Check against OWASP ASVS and OWASP API Security Top 10:
- Authentication enforcement and fail-closed middleware
- Role-based access control (RBAC)
- Object-level authorization (BOLA / IDOR)
- Multi-tenant data and cache isolation
- Input validation and mass assignment protection

Do not modify any files or run tests without explicit user approval. Report findings with exact file paths, line numbers, severity, and concrete remediation steps.

