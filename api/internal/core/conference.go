package core

import "time"

// SourcePlatform identifies which ingestion adapter produced a Conference.
type SourcePlatform string

const (
	PlatformSessionize SourcePlatform = "sessionize"
	PlatformPretalx    SourcePlatform = "pretalx"
	PlatformFrab       SourcePlatform = "frab"
	PlatformSched      SourcePlatform = "sched"
	PlatformGeneric    SourcePlatform = "generic"
)

// Conference is a single dated event. Cached and shared across all users.
type Conference struct {
	ID           string
	Name         string
	Year         int
	CanonicalURL string
	Location     string
	StartsAt     time.Time
	EndsAt       time.Time
	Platform     SourcePlatform
	ContentHash  string // sha256 of normalized source body; drives re-scrape avoidance
	State        PipelineState
	UpdatedAt    time.Time
}

// Talk is one session. ExternalID is the source platform's own identifier and is
// the natural key used for idempotent upserts.
type Talk struct {
	ID           string
	ConferenceID string
	ExternalID   string
	Title        string
	Abstract     string
	Track        string
	Room         string
	StartsAt     time.Time
	EndsAt       time.Time
	SpeakerIDs   []string
	EntityIDs    []string
}

// Speaker may appear on many talks. Deduplicated by record linkage; see internal/people.
type Speaker struct {
	ID       string
	Name     string
	Bio      string
	Company  string
	Socials  map[string]string
	BlockKey string // double-metaphone of surname, used to bound dedup comparisons
}
