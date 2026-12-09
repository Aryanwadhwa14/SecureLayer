# Express & TypeScript Security Reference

Concise, original guidance for Express + TypeScript backends. Grounded in OWASP ASVS and OWASP Secure Coding with AI practices.

## 1. Middleware ordering & trust boundaries

- **Order matters:** Express executes middleware in registration order. Authentication, rate limiting, and body parsing limits must be registered *before* protected route handlers.
- **Router-level vs app-level:** Verify whether `app.use('/api', authMiddleware)` covers all mounted sub-routers, or if a router was mounted before the middleware or on a different prefix.
- **Error-handling middleware:** Express recognizes error handlers only with 4 parameters `(err, req, res, next)`. Ensure errors do not leak stack traces, SQL/ORM errors, or internal paths in responses.

## 2. Input validation & mass assignment

- **Validate at the boundary:** Parse and validate `req.params`, `req.query`, and `req.body` with an explicit schema (e.g., Zod/Joi/class-validator) before passing data to services or ORMs.
- **Prevent mass assignment:** Never spread `req.body` directly into ORM `.create()`, `.update()`, or `Object.assign()` on domain models (risk: overwriting `role`, `tenantId`, `isAdmin`, `ownerId`). Pick allowed fields explicitly.
- **TypeScript types are erased at runtime:** A TypeScript interface on `req.body as CreateOrderDto` provides zero runtime validation.

## 3. Data access, caching & injection

- **Parameterized queries:** Never concatenate or interpolate user input into raw SQL/NoSQL queries.
- **Cache key tenancy:** When adding caching (in-memory `Map`, Redis, etc.), include tenant ID and/or user ID in the cache key whenever data is tenant- or user-scoped. Never cache authenticated responses under a generic resource ID alone.
- **Response filtering:** Map database entities to explicit response DTOs so sensitive fields (`passwordHash`, internal flags, other tenants' metadata) are not serialized.

## 4. Common refactor regressions

- Extracting a route handler into a shared service without preserving caller-side auth/tenant checks.
- Moving a route between routers and losing router-level `use(requireAuth)` middleware.
- Adding a fast-path or cache lookup that bypasses the ownership/tenant `WHERE` clause.

## Attribution

- OWASP ASVS: https://asvs.owasp.org/
- OWASP Secure Coding with AI Cheat Sheet: https://cheatsheetseries.owasp.org/cheatsheets/Secure_Coding_with_AI_Cheat_Sheet.html

