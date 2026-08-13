# api/internal/pipeline/

The persisted state machine. **The only package besides `httpapi` allowed to import several
domain packages at once.**

```
RESOLVING → ║AWAITING_EVENT_CONFIRM║ → FETCHING → EXTRACTING → NORMALIZING
          → ║AWAITING_SELECTION║ → GENERATING → READY        (any → FAILED)
```

## Files

| File | Purpose |
|---|---|
| [`fsm.go`](./fsm.go) | `Advance` — guarded state transitions. |

## Subfolders

| Folder | Purpose |
|---|---|
| [`jobs/`](./jobs/README.md) | River job payloads, one per stage. |

## Notes

**The two `AWAITING_*` states park with no worker running.** They resume only on user input.
This is why the pipeline cannot be modelled as a job that runs to completion, and why the
state lives in Postgres rather than in a job's memory.

**State write and job enqueue must share one `pgx.Tx`.** River stores jobs in our database,
so `river.Insert(tx, job)` joins the transaction and the transactional outbox pattern comes
free — no dual-write window. Splitting them reintroduces the exact bug River was chosen to
avoid. See [ADR 0002](../../../docs/decisions/0002-river-over-redis-queue.md).

Transitions are validated against the whitelist in
[`core/state.go`](../core/README.md), which is what stops an at-least-once redelivery from
advancing state twice.
