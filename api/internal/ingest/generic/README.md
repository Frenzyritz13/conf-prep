# api/internal/ingest/generic/

Tier-2 fallback: for conference sites with no platform API but usable server-rendered HTML.

Fetch, strip navigation and boilerplate with `goquery` plus `go-readability`, then hand the
cleaned text to [`extract`](../../extract/README.md).

## Files

| File | Purpose |
|---|---|
| [`generic.go`](./generic.go) | Fetch, clean, and emit talk stubs for LLM extraction. |

## Notes

`go-readability` is **weaker than Python's trafilatura**, and that is a known cost of the Go
choice — see [ADR 0001](../../../../docs/decisions/0001-expo-plus-go-split.md). It matters
less than it sounds because Tier 1 handles most conferences.

If the cleaned text comes back suspiciously short, that is the signal to escalate to
[`render/`](../render/README.md) rather than to feed the LLM an empty page.
