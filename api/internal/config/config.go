// Package config loads environment into a typed struct and fails fast at boot, so a
// missing key surfaces on start rather than mid-pipeline.
package config

// Config is the full runtime configuration for both binaries.
type Config struct {
	DatabaseURL     string
	AnthropicAPIKey string
	SearchAPIKey    string
	RenderAPIKey    string
	JWKSURL         string
	Port            int
}

// Load reads and validates configuration.
func Load() (*Config, error) { panic("TODO") }
