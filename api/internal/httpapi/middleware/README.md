# api/internal/httpapi/middleware/

Cross-cutting request handling. Order is defined in [`../router.go`](../router.go).

## Files

| File | Purpose |
|---|---|
| [`reqlog.go`](./reqlog.go) | Structured request logging with a request ID. |
| [`ratelimit.go`](./ratelimit.go) | Per-user limits, protecting the scrape endpoints. |
| [`auth.go`](./auth.go) | Bearer token verification, delegating to [`auth`](../../auth/README.md). |
| [`idempotency.go`](./idempotency.go) | Dedupes mutations by `Idempotency-Key`. |

## Notes

**Idempotency is not optional here.** Mobile connections drop mid-request and clients retry;
without dedupe, one tap can enqueue two scrapes of the same conference. Store the key with
the response so a replay returns the original result rather than doing the work again.

**Rate limiting protects the expensive path.** Scraping costs browser minutes and LLM tokens
on our account, so the ingest endpoints need tighter limits than the read endpoints.

Order matters: log and assign a request ID first (so failures in later layers are
attributable), then authenticate, then rate limit per user, then check idempotency.
