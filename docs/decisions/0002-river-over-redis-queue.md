# 0002 — River (Postgres) over a Redis-backed queue

- **Status:** accepted
- **Date:** 2026-08-07

## Context

The pipeline is a multi-step state machine that must survive restarts, retry with backoff,
and pause indefinitely at two gates waiting on user input. Candidates: River (Postgres),
Asynq (Redis), Temporal, or a hand-rolled `FOR UPDATE SKIP LOCKED` loop.

## Decision

River, storing jobs in the same Postgres database as application data.

## Consequences

The decisive property is that `river.Insert(tx, job)` joins the caller's `pgx.Tx`. A state
transition and the job that follows from it commit **atomically** — the transactional
outbox pattern, for free, with no dual-write problem and no reconciliation loop. With a
Redis queue, "write state, then enqueue" is two systems and a window where one succeeded
and the other did not.

Secondary: one less piece of infrastructure to run and back up.

Temporal was considered and rejected for v1. Its Go SDK is the flagship, and workflow
signals model "pause until the user confirms" natively, which fits the gates exactly. But
it needs a server or Temporal Cloud, and that is a lot of operational surface before the
product has proven the output is valuable. Revisit if the pipeline grows genuinely gnarlier
— the gate states are already explicit in Postgres, so the migration path is open.

Because River delivers **at-least-once**, every handler must be idempotent. Writes use
`ON CONFLICT` on natural keys from the source platform, never generated UUIDs. The FSM
transition whitelist in [core/state.go](../../api/internal/core/state.go) is the second
line of defence: a redelivered job cannot advance state twice.
