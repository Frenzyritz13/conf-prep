/**
 * Domain types for the client.
 *
 * These are thin aliases over the generated schema, so contracts/openapi.yaml stays the
 * single source of truth and these names never drift from the wire format. Add a field
 * to the spec and regenerate; do not widen a type here.
 */
import type { components } from './schema';

type S = components['schemas'];

export type PipelineState = S['PipelineState'];
export type EntityKind = S['EntityKind'];
export type Conference = S['Conference'];
export type Talk = S['Talk'];
export type Speaker = S['Speaker'];
export type Entity = S['Entity'];
export type Idea = S['Idea'];
export type Resource = S['Resource'];
export type Candidate = S['Candidate'];
export type ConceptTrace = S['ConceptTrace'];
export type Prep = S['Prep'];
export type TalkPage = S['TalkPage'];
export type IngestAccepted = S['IngestAccepted'];

/**
 * A talk with a known time slot. Some conferences publish the lineup before the
 * timetable, so startsAt/endsAt are optional on the wire; scheduling code needs them
 * present and narrows with isScheduled first.
 */
export type ScheduledTalk = Talk & { startsAt: string; endsAt: string };

export function isScheduled(t: Talk): t is ScheduledTalk {
  return typeof t.startsAt === 'string' && typeof t.endsAt === 'string';
}
