import type { Conference, ConceptTrace, Entity, Idea, Resource, Speaker, Talk } from './types';

/**
 * Typed fetch wrapper for the Go API.
 *
 * Mutations carry an Idempotency-Key so a retry after a dropped mobile connection
 * cannot enqueue the same pipeline job twice.
 */
export class ApiClient {
  constructor(
    private baseUrl: string,
    private getToken: () => Promise<string | null>,
  ) {}

  private async request<T>(path: string, init?: RequestInit): Promise<T> {
    throw new Error('TODO: implement request');
  }

  resolveByName(_query: string): Promise<{ jobId: string }> {
    throw new Error('TODO');
  }

  resolveByUrl(_url: string): Promise<{ jobId: string }> {
    throw new Error('TODO');
  }

  confirmEvent(_jobId: string, _candidateIndex: number): Promise<Conference> {
    throw new Error('TODO');
  }

  getConference(_id: string): Promise<Conference> {
    throw new Error('TODO');
  }

  /** Keyset-paginated; cursor is an opaque (startsAt, id) pair. */
  listTalks(_id: string, _cursor?: string): Promise<{ talks: Talk[]; nextCursor?: string }> {
    throw new Error('TODO');
  }

  listSpeakers(_id: string): Promise<Speaker[]> {
    throw new Error('TODO');
  }

  listEntities(_id: string): Promise<Entity[]> {
    throw new Error('TODO');
  }

  saveSelection(_id: string, _entityIds: string[], _talkIds: string[]): Promise<void> {
    throw new Error('TODO');
  }

  getPrep(_id: string): Promise<{ ideas: Idea[]; resources: Resource[] }> {
    throw new Error('TODO');
  }

  listTraces(_id: string): Promise<ConceptTrace[]> {
    throw new Error('TODO');
  }
}
