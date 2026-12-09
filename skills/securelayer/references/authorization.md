# Authorization, Ownership & Tenant Isolation Reference

Concise, original guidance grounded in OWASP Authorization Regression Testing and OWASP ASVS (Access Control).

## 1. Core authorization dimensions

Every state-changing or data-reading endpoint must be evaluated across four questions:

1. **Authentication:** Must the caller be authenticated, or is this an intentionally public endpoint (e.g., `/health`, `/login`, public catalog)? Never assume all routes are private—flag ambiguity for human confirmation.
2. **Role / Capability (RBAC):** Which roles or permissions may invoke this action (e.g., `admin` vs `member`)?
3. **Object-level ownership (BOLA / IDOR):** If the route takes an object ID (`req.params.id`), does the handler verify that the authenticated user owns the resource or has an explicit relationship to it?
4. **Tenant isolation:** In multi-tenant apps, is every query, update, delete, and cache lookup scoped by the authenticated `tenantId` (from verified session/token, **never** from `req.body.tenantId` or `req.query.tenantId` without authorization)?

## 2. Fail-closed design

- Deny by default if the actor, role, or tenant context is missing or undefined.
- Beware of truthy/falsy bugs in TypeScript: `if (user.tenantId === resource.tenantId)` evaluates to `true` if **both** are `undefined`. Always assert both values are non-empty strings/IDs before comparing.
- Check both `GET` (read) and `POST`/`PUT`/`PATCH`/`DELETE` (write) paths, plus bulk/export/search endpoints.

## 3. Policy vs observed code

- An existing route without an auth middleware is an **observed fact**, not proof that the route is intentionally public.
- Record unconfirmed access rules as `status: proposed` in `security/contracts.proposed.yaml` and ask the developer to confirm.

## 4. Regression signals during diff review

- Removing or reordering `requireAuth` / `requireRole` middleware.
- Switching from `findFirst({ where: { id, tenantId } })` to `findUnique({ where: { id } })`.
- Admin bypasses (`if (user.role === 'admin')`) that lack role verification or leak across tenants in multi-tenant SaaS.

## Attribution

- OWASP Authorization Regression Testing Cheat Sheet: https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Regression_Testing_Cheat_Sheet.html
- OWASP ASVS: https://asvs.owasp.org/

