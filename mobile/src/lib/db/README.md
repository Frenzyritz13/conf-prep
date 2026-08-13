# mobile/src/lib/db/

The local expo-sqlite replica. This is what makes the app usable in a conference hall with no
signal.

## Files

| File | Purpose |
|---|---|
| [`schema.ts`](./schema.ts) | Table definitions and local migrations. |
| [`sync.ts`](./sync.ts) | Pull from server, push dirty selections. |

## Notes

**This database is a replica, never a source of truth.** The server owns conference data. The
only user-owned writable state is the selection, and there are no concurrent editors, so
**last-write-wins on `updated_at`** is sufficient — no CRDT needed.

Rows written offline are flagged `dirty` and flushed on reconnect.

WAL journal mode is set in the first migration: concurrent reads during a sync write should not
block the UI.

`talks_conf_start` indexes `(conference_id, starts_at, id)` — the same ordering the server's
keyset pagination uses, so local and remote paginate identically.

Concept traces are cached here too, which is what lets the
[x-ray toggle](../../features/xray/README.md) work offline — exactly where someone would poke
at it.
