# mobile/app/resolve/

Gate 1: confirming which conference was meant before anything gets scraped.

## Files

| File | Route | Purpose |
|---|---|---|
| [`[jobId].tsx`](./[jobId].tsx) | `/resolve/:jobId` | Shows candidates, sends the confirmation. |

## Notes

**The server never auto-picks**, which is why this screen exists. "KubeCon" is several events
a year across continents, plus every prior year. One tap here removes a whole class of
failure — scraping the wrong conference and generating a prep plan for talks the user will
never attend.

Keyed by `jobId`, not conference ID: at this point no conference has been chosen yet.
