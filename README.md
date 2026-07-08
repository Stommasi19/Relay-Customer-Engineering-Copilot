# Relay Customer Engineering Copilot

Relay is a debugging workspace for Technical Support Engineers and Product Support Engineers handling customer integration failures.

The MVP shows one focused workflow: a customer reports that GitHub issue sync stopped working, and the support engineer can diagnose the likely cause from Zendesk ticket context, API logs, Jira/GitHub engineering records, related history, and investigation notes.

## Target Role

Relay is built as a portfolio project for:

- Technical Support Engineer
- Product Support Engineer
- API Support Engineer
- Customer Support Engineer

The product is intentionally support-work first. It is not an AI chatbot, CRM, or integration platform in this MVP.

## Demo Scenario

```text
Customer: Acme Analytics
Zendesk Ticket: ZD-1842
Issue: GitHub issue sync stopped creating linked issues
Failure: 401 Unauthorized
Likely root cause: expired GitHub OAuth token
Next action: ask an Acme admin to reconnect GitHub
```

Relay helps answer:

- What did the customer report?
- What customer environment is affected?
- What logs show the failure pattern?
- Has this happened before?
- Is there related Jira or GitHub engineering context?
- What should support tell the customer next?

## MVP Includes

- Zendesk-style ticket inbox.
- Ticket workspace for the selected customer issue.
- Customer context and original requester message.
- Current diagnosis, blocker, owner, and next action.
- API log / integration event evidence.
- Related Zendesk ticket history.
- Linked Jira and GitHub records.
- Seeded investigation notes.
- Filterable logs console.
- Static seeded data, no external API credentials required.

## Deliberate Cuts

- No real Zendesk, Jira, GitHub, or webhook API integrations.
- No backend API yet.
- No database.
- No authentication.
- No built-in AI.
- No MCP setup screen.
- No writes back to external systems.

Those are later credibility layers. The first goal is proving the support debugging workflow.

## Run Locally

```bash
npm install
npm run dev
```

Then open the local Vite URL, usually:

```text
http://127.0.0.1:5173/
```

Build check:

```bash
npm run build
```

## Railway Deployment

This repo includes a `Dockerfile` and `Caddyfile` for Railway deployment.

The Docker build:

1. Installs dependencies with Node 22.
2. Runs `npm run build`.
3. Serves the Vite `dist` output with Caddy.

Railway should use:

- Build: Dockerfile.
- Runtime port: `$PORT`.
- Static output served from: `dist`.

Docker verification requires Docker Desktop or another running Docker daemon:

```bash
docker build -t relay-mvp .
```

## Future Backend Path

After the static MVP is convincing, add a small FastAPI backend:

- `GET /tickets`
- `GET /tickets/{id}`
- `GET /integration-events`

Keep Zendesk/Jira/GitHub as seeded linked records until the UI proves the workflow.
