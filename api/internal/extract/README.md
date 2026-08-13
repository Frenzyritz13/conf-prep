# api/internal/extract/

Finds technology mentions in talk titles and abstracts. Two passes, because most mentions
are of things already known.

```
340 talks
  ├── PASS 1  Aho-Corasick over ~500 known aliases
  │           one O(n+m+z) scan, ZERO LLM cost
  │           title hits weighted above abstract hits
  └── PASS 2  residual text → LLM, batched ~25 talks/call
              schema reflected from a Go struct, taxonomy in the cached prefix
```

## Files

| File | Purpose |
|---|---|
| [`extract.go`](./extract.go) | Orchestrates both passes; defines `Mention`. |
| [`automaton.go`](./automaton.go) | Aho-Corasick trie with failure links. |

## Notes

**Pass 1 is what keeps this affordable.** LLM spend scales with *novelty*, not talk count: a
340-talk conference full of familiar technologies costs almost nothing. This is one of two
algorithms worth keeping even though it looks fancy — see
[architecture.md](../../../docs/architecture.md).

The automaton is built **once** from the alias dictionary and shared via `sync.Once` plus an
`atomic.Pointer`. Rebuilding per request would dwarf the scan it saves.

Capture an **evidence span** — the sentence that triggered the match — for every mention. The
client shows it so users can see *why* an entity is on their list, and unexplained entities
read as noise.

Batch pass 2 and put the taxonomy and instructions in the **prompt-cache prefix**, so
repeated batches amortise it.
