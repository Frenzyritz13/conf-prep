// Package auth verifies bearer tokens against the identity provider's JWKS.
// The key set is cached and refreshed on unknown-kid so key rotation is transparent.
package auth

import "context"

// Claims is the verified subset of a token we act on.
type Claims struct {
	UserID string
	Email  string
}

// Verify parses and cryptographically verifies a bearer token.
func Verify(ctx context.Context, bearer string) (*Claims, error) { panic("TODO") }
