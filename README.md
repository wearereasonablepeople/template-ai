# Template AI

## Status

- Lifecycle: `active`
- Maintainer/Owner: `TBD`
- Last reviewed: `TBD`

## Purpose and Context

Base template for building NestJS LLM pipeline services with a consistent layering model and minimal operational dependencies.

## Architecture

- `src/api`: modules, routes, response interceptors
- `src/infrastructure`: http/bootstrap, pipeline services, provider integrations
- `src/domain`: contracts
- `src/shared`: shared types

Route composition:
- Router path: `/api/pipeline/request`
- Controller method: `POST /api/pipeline/request`

Execution model:
1. Bootstrap provider integration.
2. Enqueue request through `PipelineService`.
3. Execute inside session isolation boundary.
4. Return standardized envelope `{ statusCode, data }`.

## Setup

### Prerequisites

- Node.js 22+
- npm
- Docker (optional)

### Local run

```bash
cp .env.example .env
npm install
npm run start:dev
```

### Docker run

```bash
docker compose up --build
```

Service URL: `http://localhost:3001`

## Environment Variables

| Variable | Required | Default | Example | Secret | Used by | Notes |
| --- | --- | --- | --- | --- | --- | --- |
| `PORT` | Optional | `3001` | `3001` | No | HTTP service | Listen port |
| `PIPELINE_OPENAI_API_KEY` | Yes | None | `sk-...` | Yes | OpenAI integration | Required secret |
| `PIPELINE_OPENAI_API_MODEL` | Yes | `gpt-5.1` | `gpt-5.1` | No | OpenAI integration | Model id |
| `PIPELINE_OPENAI_API_EMBEDDING` | Optional | `text-embedding-3-large` | `text-embedding-3-large` | No | OpenAI integration | Embedding model id |

## Operations Runbook

### Core commands

```bash
npm run build
npm run lint
npm run test
npm run test:cov
npm run test:e2e
npm run pipeline:embed
```

### Common troubleshooting

- Startup failures: verify `.env` exists and required vars are set.
- Provider errors: validate key/model compatibility with selected provider account.

## API/Integration Contract

### Pipeline request

`POST /api/pipeline/request`

```bash
curl -X POST http://localhost:3001/api/pipeline/request \
  -H "Content-Type: application/json" \
  -d '{"content":"Summarize this note","sessionId":"optional-session-id"}'
```

Expected envelope shape:

```json
{
  "statusCode": 200,
  "data": {
    "message": "..."
  }
}
```

## Extension/Customization Guidance

- Replace/extend integration service under `src/infrastructure/services/integrations`.
- Keep controller contract stable while evolving pipeline internals.
- Add request auth, persistence, and observability for production variants.

## Security Notes

- Never commit real API credentials.
- Rotate keys if accidentally exposed.
- Prefer env injection through secret manager in production environments.

## Development Workflow

1. Branch from `main`.
2. Run locally:

```bash
npm install
npm run start:dev
```

3. Validate `/api/pipeline/request` behavior after changes.
4. Execute checks before PR:

```bash
npm run build
npm run lint
npm run test
```

5. Keep extension guidance aligned with integration points.

## Maintenance Guide

- Preserve template simplicity and avoid product-specific coupling.
- Version defaults intentionally (model, embedding, env keys).
- Add migration notes for any breaking contract changes.
