package core

import "time"

// Concept names an algorithm or technique the backend actually ran. These are surfaced
// in the app behind the x-ray toggle; see docs/decisions/0004-concept-traces.md.
type Concept string

const (
	ConceptAhoCorasick    Concept = "aho-corasick"
	ConceptUnionFind      Concept = "union-find"
	ConceptTrigram        Concept = "pg-trgm-similarity"
	ConceptVectorANN      Concept = "pgvector-hnsw-ann"
	ConceptRecordLinkage  Concept = "record-linkage-blocking"
	ConceptSweepLine      Concept = "sweep-line"
	ConceptIntervalSched  Concept = "weighted-interval-scheduling"
	ConceptFanOutFanIn    Concept = "fan-out-fan-in"
	ConceptTokenBucket    Concept = "token-bucket-rate-limit"
	ConceptCircuitBreaker Concept = "circuit-breaker"
	ConceptContentHash    Concept = "content-addressed-cache"
	ConceptMapReduce      Concept = "map-reduce"
	ConceptSetCover       Concept = "greedy-set-cover"
)

// ConceptTrace is an append-only record of one algorithm execution.
//
// Outcome is deliberately untyped JSON: every concept reports something different
// (llm_calls_avoided for Aho-Corasick, merges for union-find, overlaps for the sweep
// line) and a typed column per algorithm would mean a migration per algorithm.
type ConceptTrace struct {
	ID           string
	ConferenceID string
	Stage        PipelineState
	Concept      Concept
	DisplayName  string
	Explanation  string // one or two sentences, user-facing
	InputSize    map[string]int
	DurationMS   int64
	Outcome      map[string]any
	CreatedAt    time.Time
}
