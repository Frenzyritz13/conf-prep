/**
 * Central query key factory. Keys live in one place so cache invalidation after a
 * mutation cannot silently miss a dependent query.
 */
export const qk = {
  conference: (id: string) => ['conference', id] as const,
  talks: (id: string) => ['conference', id, 'talks'] as const,
  speakers: (id: string) => ['conference', id, 'speakers'] as const,
  entities: (id: string) => ['conference', id, 'entities'] as const,
  selection: (id: string) => ['conference', id, 'selection'] as const,
  prep: (id: string) => ['conference', id, 'prep'] as const,
  traces: (id: string) => ['conference', id, 'traces'] as const,
  resolveJob: (jobId: string) => ['resolve', jobId] as const,
};
