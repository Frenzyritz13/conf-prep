-- +goose Up
-- Initial schema. Extensions first: pg_trgm powers fuzzy alias matching,
-- fuzzystrmatch powers double-metaphone blocking for speaker dedup.
CREATE EXTENSION IF NOT EXISTS pg_trgm;
CREATE EXTENSION IF NOT EXISTS fuzzystrmatch;

-- TODO: conferences, talks, speakers, talk_speakers, entities, entity_aliases,
-- talk_entities, concept_traces, users, selections, ideas, resources.

-- +goose Down
DROP EXTENSION IF EXISTS fuzzystrmatch;
DROP EXTENSION IF EXISTS pg_trgm;
