package ingest

import (
	"context"
	"net/url"
	"sync"

	"github.com/Frenzyritz13/conf-prep/api/internal/core"
)

// registry is built once at startup; adapters are stateless and safe to share.
var (
	registryOnce sync.Once
	registry     []Adapter
)

// Chain dispatches to the first adapter that claims the URL, cheapest rung first:
// platform APIs, then static HTML, then headless render. Falling through is normal.
type Chain struct{ adapters []Adapter }

// Resolve picks an adapter for u.
func (c *Chain) Resolve(ctx context.Context, u *url.URL) (Adapter, error) { panic("TODO") }

// Ingest runs the winning adapter and fans out over per-talk detail pages.
func (c *Chain) Ingest(ctx context.Context, u *url.URL) (*core.Conference, []core.Talk, []core.Speaker, error) {
	panic("TODO")
}
