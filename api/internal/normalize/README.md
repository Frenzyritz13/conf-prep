# api/internal/normalize/

Collapses raw mentions onto canonical entities. Without this the selector shows `React`,
`ReactJS`, `React 19` and `react.js` as four separate options and is unusable.

```
raw unknown mentions
   ├── pg_trgm similarity (GIN)    → lexical near-misses: casing, typos
   └── pgvector cosine (HNSW)      → semantic: "k8s" ≈ "Kubernetes"
              ▼ candidate equivalence pairs
        union-find → transitive closure → canonical IDs
```

## Files

| File | Purpose |
|---|---|
| [`normalize.go`](./normalize.go) | Matching and the merge orchestration. |

## Subfolders

| Folder | Purpose |
|---|---|
| [`unionfind/`](./unionfind/README.md) | Disjoint-set forest. |

## Notes

**Botched alias merging produces a visibly broken selector**, which is why this is one of the
two "fancy" algorithms kept in v1.

**pgvector is deliberately deferred.** Start with `pg_trgm` only. Add embeddings when real
semantic misses appear that trigrams do not catch — it is an entire embedding pipeline for a
maybe. See [architecture.md](../../../docs/architecture.md).
