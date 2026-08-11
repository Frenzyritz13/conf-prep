/**
 * Domain types mirroring api/internal/core.
 *
 * TEMPORARY. These are hand-written until contracts/openapi.yaml is filled in, at
 * which point `npm run gen:api` emits src/lib/api/schema.d.ts and these are replaced
 * by generated types. Do not grow this file; grow the spec instead.
 */

export type PipelineState =
  | 'RESOLVING'
  | 'AWAITING_EVENT_CONFIRM'
  | 'FETCHING'
  | 'EXTRACTING'
  | 'NORMALIZING'
  | 'AWAITING_SELECTION'
  | 'GENERATING'
  | 'READY'
  | 'FAILED';

export type EntityKind = 'language' | 'framework' | 'product' | 'spec' | 'concept' | 'vendor';

export interface Conference {
  id: string;
  name: string;
  year: number;
  location: string;
  startsAt: string;
  endsAt: string;
  state: PipelineState;
}

export interface Talk {
  id: string;
  title: string;
  abstract: string;
  track: string;
  room: string;
  startsAt: string;
  endsAt: string;
  speakerIds: string[];
  entityIds: string[];
}

export interface Speaker {
  id: string;
  name: string;
  company: string;
  bio: string;
}

export interface Entity {
  id: string;
  kind: EntityKind;
  name: string;
  homepage: string;
  /** Ranks importance to this conference, so the selector sorts by relevance. */
  centrality: number;
  talkCount: number;
}

export interface Idea {
  title: string;
  pitch: string;
  steps: string[];
  coversEntity: string[];
  estHours: number;
}

export interface Resource {
  kind: 'docs' | 'repo' | 'tutorial' | 'prior_talk';
  title: string;
  url: string;
  note: string;
  entityId: string;
}

/** One algorithm execution, surfaced behind the x-ray toggle. */
export interface ConceptTrace {
  id: string;
  stage: PipelineState;
  concept: string;
  displayName: string;
  explanation: string;
  inputSize: Record<string, number>;
  durationMs: number;
  outcome: Record<string, unknown>;
}
