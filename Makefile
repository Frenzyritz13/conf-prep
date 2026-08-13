.PHONY: help dev api worker mobile gen migrate lint test check-links

help: ## Show available targets
	@grep -E '^[a-z-]+:.*?## ' $(MAKEFILE_LIST) | awk -F':.*?## ' '{printf "  %-12s %s\n", $$1, $$2}'

dev: ## Run api + worker + expo concurrently (needs 3 terminals for now)
	@echo "Run in separate terminals: make api | make worker | make mobile"

api: ## Run the HTTP API
	cd api && go run ./cmd/server

worker: ## Run the River workers
	cd api && go run ./cmd/worker

mobile: ## Start the Expo dev server
	cd mobile && npx expo start

gen: ## Regenerate all generated code (sqlc, oapi-codegen, openapi-typescript)
	cd api && sqlc generate
	cd api && oapi-codegen -config oapi-codegen.yaml ../contracts/openapi.yaml
	cd mobile && npx --yes openapi-typescript@7 ../contracts/openapi.yaml -o src/lib/api/schema.d.ts

migrate: ## Apply database migrations (app + River)
	cd api && go run ./cmd/migrate up

check-links: ## Verify every relative markdown link resolves
	python3 scripts/check_links.py

lint: ## Lint both sides
	cd api && golangci-lint run
	cd mobile && npx tsc --noEmit && npx eslint .
	python3 scripts/check_links.py

test: ## Test both sides
	cd api && go test ./...
	cd mobile && npx jest
