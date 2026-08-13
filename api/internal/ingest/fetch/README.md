# api/internal/ingest/fetch/

The polite, resilient HTTP client every adapter shares. Scraping someone's conference site
should not look like an attack.

## Files

| File | Purpose |
|---|---|
| [`fetch.go`](./fetch.go) | Client construction and the middleware stack. |

## The stack, outermost first

| Layer | Mechanism | Why |
|---|---|---|
| Rate limit | `x/time/rate` token bucket, **per host** | One conference site should see a trickle, not a flood |
| Politeness | `temoto/robotstxt` | Honour `crawl-delay` and disallow rules |
| Circuit breaker | `sony/gobreaker`, per host | Stop hammering a host that is already failing |
| Retry | Exponential backoff with **full jitter** | Un-jittered retries synchronise into a thundering herd |

## Notes

Rate limiting is **per host, not global**. A global limiter throttles unrelated conferences
against each other; a per-host limiter is what politeness actually means.

Every request takes a `context.Context` and must honour cancellation. That is the mechanism
that stops a 340-page crawl when the user backs out.
