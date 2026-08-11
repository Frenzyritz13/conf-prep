/**
 * Pull-down and push-up between the server and the local replica.
 *
 * Selections are the only user-owned writable state, and there are no concurrent
 * editors, so last-write-wins on updated_at is sufficient — no CRDT needed. Rows
 * written offline are flagged dirty and flushed on reconnect.
 */
export async function pullConference(_conferenceId: string): Promise<void> {
  throw new Error('TODO');
}

export async function pushDirtySelections(): Promise<void> {
  throw new Error('TODO');
}
