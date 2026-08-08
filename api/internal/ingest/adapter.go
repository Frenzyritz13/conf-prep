package ingest

import (
	"context"
	"net/url"

	"github.com/Frenzyritz13/conf-prep/api/internal/core"
)

// Adapter is one rung of the ingestion ladder. Implementations live in subpackages.
type Adapter interface {
	// Name is the adapter's stable identifier, used in traces and logs.
	Name() core.SourcePlatform
	// CanHandle reports whether this adapter recognises the target.
	CanHandle(ctx context.Context, u *url.URL) (bool, error)
	// Extract returns the conference with its talks and speakers populated.
	Extract(ctx context.Context, u *url.URL) (*core.Conference, []core.Talk, []core.Speaker, error)
}
