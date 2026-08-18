Security hardening applied in branch fix/security/hardening

This branch implements prioritized security fixes and hardening steps described in the review.

Summary of changes

1) CORS lockdown
- Added api/_shared.js which defines a configurable whitelist: FRONTEND_ORIGINS env var (comma-separated).
- API handlers use setCorsHeaders(req,res) which returns specific allowed origin or rejects preflight for disallowed origins.
- Avoids Access-Control-Allow-Origin: * and only sets Access-Control-Allow-Credentials when origin is explicit.

2) Stop sending secrets in URLs
- Project and State endpoints now reject memberCode passed in URL query parameters. They require member codes in either:
  - Authorization: Bearer <memberCode>
  - POST JSON body memberCode field (preferred for POST)
- Callers should be updated to stop embedding member codes in links and URLs.

3) Shared helpers
- api/_shared.js centralises CORS and member-code extraction logic to avoid duplication and drift.

4) AI JSON response validation
- Frontend DocumentIntelligenceLayer.jsx now validates the parsed AI output: elements must be a non-empty array and each element must include a type and a name/description. Truncated/malformed responses are rejected and logged for retry.

5) Patch file
- A patch file was created at 39a18d3-security-fixes.patch for portability.

Next recommended steps (not yet applied in this branch)

A) Rate limiting and anti-brute-force
- Add Redis-backed rate limiter for per-IP and per-project counters.
- Implement lockouts and exponential backoff on repeated failed member-code attempts.

B) Privilege hardening
- Replace any logic that trusts client-sent role flags with server-side authoritative role lookups and one-time setup tokens for initial project claiming.

C) Data encryption
- Encrypt sensitive fields stored in Redis. Use KMS envelope encryption where available; otherwise use libsodium locally with a rotation plan.

D) Tests & monitoring
- Add unit tests for the AI parser validation and integration tests for CORS and member-code handling.
- Add logging/alerts for suspicious patterns and deprecated endpoint usage.

How to use

- Set FRONTEND_ORIGINS env var to a comma-separated list of allowed origins (defaults provided for local dev).
- Supply member codes using Authorization: Bearer <code> or in POST JSON body.

Applying to another repo

- A patch file 39a18d3-security-fixes.patch is included to apply the changes to other clones using `git am`.

Contact

If you'd like, the next step is to implement rate-limiting and privilege hardening (I can add these in follow-up commits)."}]}{