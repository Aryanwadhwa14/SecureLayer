# Authentication Reference

Concise, original guidance grounded in OWASP ASVS (Authentication & Session Management).

## 1. Middleware & token verification

- **Verify, don't just decode:** JWTs must be verified with `jwt.verify()` using an explicit allowed `algorithms` list (e.g., `['HS256']` or `['RS256']`) and a validated secret/public key—never `jwt.decode()` alone and never accept `alg: none`.
- **Fail closed on missing config:** Never fall back to a hardcoded default secret (`process.env.JWT_SECRET || 'dev-secret'`). Missing signing keys must fail startup or reject tokens.
- **Check claims:** Enforce `exp` (expiration) and, where applicable, `iss` and `aud`.

## 2. Sessions & cookies

- Session cookies should set `HttpOnly: true`, `SameSite: 'Lax'` (or `'Strict'`), and `Secure: true` in production/HTTPS.
- Regenerate session identifiers on login/privilege change to prevent session fixation.
- Ensure logout invalidates the server-side session or token revocation state where stateful sessions are used.

## 3. Credentials & secrets hygiene

- Passwords must be hashed with a strong slow KDF (e.g., `argon2` or `bcrypt` with appropriate cost)—never plain SHA-256/MD5.
- Compare secret tokens/API keys using constant-time comparison (`crypto.timingSafeEqual`).
- Never log `Authorization` headers, cookies, session tokens, passwords, or `.env` values.

## 4. Common Express/TS pitfalls

- Auth middleware that calls `next()` after `res.status(401).json(...)` without `return`, allowing the route handler to still execute.
- Attaching `req.user` from an unverified header (e.g., `x-user-id`) left over from local testing.

## Attribution

- OWASP ASVS: https://asvs.owasp.org/
- OWASP Secure Coding with AI Cheat Sheet: https://cheatsheetseries.owasp.org/cheatsheets/Secure_Coding_with_AI_Cheat_Sheet.html

