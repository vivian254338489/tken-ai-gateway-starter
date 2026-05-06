# TKEN AI Gateway Starter

A minimal one-click starter for an OpenAI-compatible multi-model AI gateway.

Use this template to deploy a small proxy-style starter, test selected free/low-cost model routes, and keep premium GPT models available when needed.

## Positioning

This project is not an official OpenAI service and does not resell official service credits. It is a developer starter for working with OpenAI-compatible API gateways.

## Features

- OpenAI-compatible `/v1/chat/completions` starter route
- Docker and Docker Compose
- Railway/Render/Vercel deployment notes
- Environment-based upstream configuration
- Example free/low-cost route and premium route names

## Quick Start

```bash
cp .env.example .env
docker compose up --build
```

Then call:

```bash
curl http://localhost:8787/v1/chat/completions \
  -H "Authorization: Bearer local-dev-key" \
  -H "Content-Type: application/json" \
  -d '{"model":"free-model","messages":[{"role":"user","content":"Hello"}]}'
```

## Try TKEN

Use selected free/low-cost models for testing, and premium GPT models when you need stronger reasoning.

https://www.tken.shop/?utm_source=github&utm_medium=readme&utm_campaign=ai_gateway_starter

## Deployment

- Docker: see `docker-compose.yml`
- Railway: see `deploy/railway.md`
- Render: see `deploy/render.md`
- Vercel: see `deploy/vercel.md`

## Publishing Assets

Use `docs/screenshot-gif-brief.md` to capture Docker, local cURL, and deployment-option screenshots before public launch. Do not expose upstream keys.

## License

MIT
