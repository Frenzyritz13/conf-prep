# api/internal/resolve/

Conference name → candidate events. Feeds gate 1.

## Files

| File | Purpose |
|---|---|
| [`resolve.go`](./resolve.go) | `Candidate` type and the search-provider query. |

## Notes

**This never auto-picks, by design.** "KubeCon" is at least three events a year across three
continents, plus every previous year. Guessing wrong means scraping the wrong conference and
generating a prep plan for talks the user will never see. Returning candidates and parking
the pipeline at `AWAITING_EVENT_CONFIRM` costs one tap and removes the whole failure class.

On mobile this package matters **more** than it would on the web: typing a schedule URL on a
phone is miserable, so name search is a primary input rather than a convenience. See
[ADR 0001](../../../docs/decisions/0001-expo-plus-go-split.md).

Once an event is resolved, persist the name → URL mapping. The accumulated registry gets
more valuable over time and is the part that is hard to copy.
