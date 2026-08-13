# api/internal/resource/

Assembles prep material for the selected technologies.

```
  ├─ curated per-entity links (docs, repo, awesome-list)
  ├─ search provider results (Exa/Brave)
  └─ the speaker's prior talks
         ▼  concurrent HEAD validation, errgroup + semaphore(16)
            only 2xx survive → LLM ranks and annotates
```

## Files

| File | Purpose |
|---|---|
| [`resource.go`](./resource.go) | `Kind`, `Resource`, and `Discover`. |
| [`validate.go`](./validate.go) | Bounded-concurrency HEAD checks, memoized with a TTL. |

## Notes

**The model never authors a URL.** Hallucinated links are the fastest way to lose a user's
trust. Every URL originates from a curated list, a real search result, or a speaker lookup,
and every one is liveness-checked before it ships. The model's only job is ranking and
annotating.

**Speaker prior talks are the highest-value resource here.** Speakers usually give evolved
versions of the same talk, so last year's recording is often better preparation than any
documentation page. It needs nothing but the speaker table and a search call.

Validation results are memoized by URL: entities share canonical links, and re-checking the
Kubernetes docs for every user is waste.
