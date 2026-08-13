# api/internal/auth/

Verifies bearer tokens against the identity provider's JWKS.

## Files

| File | Purpose |
|---|---|
| [`auth.go`](./auth.go) | `Claims` and `Verify`. |

## Notes

**Nothing is rolled by hand here.** Password storage, session management and token issuance
belong to the identity provider (Clerk or Supabase). This package only verifies signatures
and extracts claims.

The key set is **cached and refreshed on an unknown `kid`**, so provider key rotation is
transparent rather than an outage. Never fetch JWKS per request.

Verify `exp`, `iss` and `aud`, not just the signature. A valid signature on a token minted
for a different audience is still not authorisation.
