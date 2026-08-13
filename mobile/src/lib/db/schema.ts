/**
 * Local expo-sqlite replica schema.
 *
 * This database is a REPLICA, never a source of truth. It exists so a user standing
 * in a conference hall on bad wifi can still read their schedule, selections and prep
 * plan. Reconciliation is last-write-wins on updated_at.
 */
export const MIGRATIONS: string[] = [
  `PRAGMA journal_mode = WAL;`,
  `CREATE TABLE IF NOT EXISTS conferences (
     id TEXT PRIMARY KEY,
     name TEXT NOT NULL,
     year INTEGER NOT NULL,
     payload TEXT NOT NULL,
     updated_at TEXT NOT NULL
   );`,
  `CREATE TABLE IF NOT EXISTS talks (
     id TEXT PRIMARY KEY,
     conference_id TEXT NOT NULL REFERENCES conferences(id) ON DELETE CASCADE,
     starts_at TEXT NOT NULL,
     payload TEXT NOT NULL
   );`,
  // Supports the keyset ordering the server uses, so local and remote paginate alike.
  `CREATE INDEX IF NOT EXISTS talks_conf_start ON talks(conference_id, starts_at, id);`,
  `CREATE TABLE IF NOT EXISTS entities (
     id TEXT PRIMARY KEY,
     conference_id TEXT NOT NULL REFERENCES conferences(id) ON DELETE CASCADE,
     kind TEXT NOT NULL,
     name TEXT NOT NULL,
     centrality REAL NOT NULL DEFAULT 0,
     payload TEXT NOT NULL
   );`,
  `CREATE TABLE IF NOT EXISTS selections (
     conference_id TEXT PRIMARY KEY,
     entity_ids TEXT NOT NULL,
     talk_ids TEXT NOT NULL,
     updated_at TEXT NOT NULL,
     dirty INTEGER NOT NULL DEFAULT 0
   );`,
  `CREATE TABLE IF NOT EXISTS concept_traces (
     id TEXT PRIMARY KEY,
     conference_id TEXT NOT NULL REFERENCES conferences(id) ON DELETE CASCADE,
     payload TEXT NOT NULL
   );`,
];
