package core

// EntityKind facets the selector. Talks mention things at very different levels and
// flattening them into one list makes the selection UI unusable.
type EntityKind string

const (
	KindLanguage  EntityKind = "language"
	KindFramework EntityKind = "framework"
	KindProduct   EntityKind = "product"
	KindSpec      EntityKind = "spec"
	KindConcept   EntityKind = "concept"
	KindVendor    EntityKind = "vendor"
)

// Entity is a canonical technology. Aliases collapse into it via union-find.
type Entity struct {
	ID       string
	Kind     EntityKind
	Name     string
	Aliases  []string
	Homepage string
	DocsURL  string
	// Centrality ranks entities by importance to a given conference, so the
	// selector can sort by relevance rather than alphabetically.
	Centrality float64
}

// TalkEntity links a talk to an entity. EvidenceSpan is the sentence that triggered
// the match, shown in the UI so users can see why an entity is on their list.
type TalkEntity struct {
	TalkID       string
	EntityID     string
	Confidence   float64
	EvidenceSpan string
	FromTitle    bool // title mentions outweigh abstract mentions when scoring salience
}
