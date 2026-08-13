# api/internal/ingest/render/

Tier-3 fallback for JS-only conference sites (Cvent, Bizzabo, Swoogo, Hopin and similar).

Delegates to a **hosted** headless browser — Firecrawl or Browserbase — and returns rendered
HTML for [`generic`](../generic/README.md)-style cleaning.

## Files

| File | Purpose |
|---|---|
| [`render.go`](./render.go) | Hosted-browser client. |

## Notes

**Chrome does not run in this process, deliberately.** It eats memory and dies, and it must
not share a process with the API. Outsourcing costs one HTTP call and removes all of that
operational surface. Self-hosting `chromedp` in a separate worker deployment is the later
optimisation if the cost math turns — see
[ADR 0005](../../../../docs/decisions/0005-adapter-ladder.md).

This is the most expensive rung. It should be the last thing tried, and its results are the
most valuable to cache.
