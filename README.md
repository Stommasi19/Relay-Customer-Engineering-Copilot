# Relay — Customer Engineering Copilot

Relay is a support investigation workspace for Technical Support, Product Support, Implementation, and Solutions Engineering teams handling customer integration failures.

The current MVP turns a scattered debugging process into one focused workflow: start from a support ticket, inspect customer and environment context, correlate API logs with Jira and GitHub records, review similar incidents, record a diagnosis, and leave a clear next action.

## Quick facts

| | |
|---|---|
| **Status** | Functional static MVP; backend and live integrations are the next credibility layer |
| **Current stack** | React 19, TypeScript, Vite, CSS, Docker, Caddy |
| **Current data** | Typed, seeded support scenarios; no external credentials required |
| **Target users** | Technical Support Engineers, Product Support Engineers, Implementation Engineers, Solutions Engineers |
| **Primary scenario** | Diagnose a GitHub sync failure caused by an expired OAuth token |

## The problem

Customer-facing engineers rarely debug from one system. A single integration incident can require a support ticket, customer configuration, API logs, a Jira issue, a GitHub pull request, internal notes, and prior incidents.

The cost is not only tool switching. Important reasoning gets lost:

- Which customer and environment are affected?
- What failed, and at what point in the integration?
- Is the error caused by authentication, permissions, rate limits, malformed data, or configuration?
- Has the same failure happened before?
- Is Engineering already working on a related issue?
- What can Support confidently tell the customer now?

Relay makes that investigation path the product instead of treating it as a collection of unrelated links.

## Demo scenario

```text
Customer: Acme Analytics
Ticket: ZD-1842
Report: GitHub issue sync stopped creating linked issues
Evidence: Repeated 401 Unauthorized responses from the GitHub connector
Likely cause: Expired OAuth token
Next action: Ask an Acme administrator to reconnect GitHub
```

## What the MVP demonstrates

- Zendesk-style ticket inbox with status, priority, assignee, customer, and integration context.
- Ticket workspace with the original requester message and customer environment details.
- Diagnosis, blocker, owner, and next-action framing.
- Integration-event console with timestamps, status codes, payload summaries, and failure types.
- Related incident history for recognizing repeated failure patterns.
- Linked Jira and GitHub engineering records.
- Investigation notes that preserve the reasoning behind a support decision.
- Filterable cross-ticket logs console.
- A complete demo using seeded data, so reviewers do not need private credentials.

## Current architecture

The MVP is intentionally frontend-only. This proves the support workflow before adding infrastructure that would otherwise hide whether the product is useful.

```mermaid
flowchart LR
    Engineer["Support or solutions engineer"] --> App["React + TypeScript application"]
    App --> Inbox["Ticket inbox"]
    App --> Workspace["Ticket investigation workspace"]
    App --> Logs["Integration event console"]

    Seed["Typed seeded scenarios"] --> App
    Workspace --> Context["Customer and environment context"]
    Workspace --> Evidence["Logs and failure evidence"]
    Workspace --> Links["Jira and GitHub records"]
    Workspace --> History["Related incidents"]
    Workspace --> Notes["Diagnosis and investigation notes"]

    Build["Vite production build"] --> Image["Multi-stage Docker image"]
    Image --> Caddy["Caddy static server"]
```

## Investigation workflow

```mermaid
sequenceDiagram
    actor Engineer
    participant Inbox as Ticket inbox
    participant Workspace as Investigation workspace
    participant Logs as Integration events
    participant History as Related history
    participant Eng as Jira / GitHub context

    Engineer->>Inbox: Select customer ticket
    Inbox->>Workspace: Load ticket and account context
    Engineer->>Logs: Inspect status codes and event sequence
    Logs-->>Engineer: Show repeated 401 OAuth failures
    Engineer->>History: Compare prior incidents
    History-->>Engineer: Surface matching reconnect resolution
    Engineer->>Eng: Check linked defect or code change
    Eng-->>Engineer: Return engineering status
    Engineer->>Workspace: Record diagnosis, owner, and next action
```

## Information model

```mermaid
erDiagram
    CUSTOMER ||--o{ TICKET : opens
    CUSTOMER ||--o{ INTEGRATION : configures
    TICKET ||--o{ INTEGRATION_EVENT : contains
    INTEGRATION ||--o{ INTEGRATION_EVENT : produces
    TICKET ||--o{ LINKED_RECORD : references
    TICKET ||--o{ INVESTIGATION_NOTE : accumulates
    USER ||--o{ TICKET : owns
    USER ||--o{ INVESTIGATION_NOTE : writes

    CUSTOMER {
      string id
      string name
      string environment
      string plan
    }
    TICKET {
      string id
      string title
      string status
      string priority
      string nextAction
    }
    INTEGRATION {
      string id
      string provider
      string status
    }
    INTEGRATION_EVENT {
      string id
      int statusCode
      string errorType
      datetime occurredAt
    }
    LINKED_RECORD {
      string provider
      string externalId
      string status
    }
    INVESTIGATION_NOTE {
      string id
      string body
      datetime createdAt
    }
    USER {
      string id
      string name
    }
```

## Why the MVP is seeded first

| Decision | Reason |
|---|---|
| Support workflow before AI | The product must help a human engineer even if no model is available. |
| Seeded incidents before live connectors | A reviewer can reproduce the intended workflow without credentials or external setup. |
| One deep incident before many shallow integrations | The project demonstrates diagnosis and communication rather than a logo wall. |
| Read-only external context first | It avoids accidental writes while the investigation model is still changing. |
| Explicit diagnosis and next action | Good support work ends with an understandable decision, not only raw logs. |

## Planned production architecture

The next version keeps the current React workflow and replaces seeded records with a small, observable backend.

```mermaid
flowchart LR
    UI["React / TypeScript"] --> API["FastAPI service"]
    API --> DB["PostgreSQL"]
    API --> Webhooks["Webhook ingestion"]
    API --> MCP["Read-only MCP tools"]

    Zendesk["Zendesk or support source"] --> Webhooks
    GitHub["GitHub API / webhooks"] --> Webhooks
    Jira["Jira API"] --> API

    API --> Obs["Structured logs and trace IDs"]
    API --> Jobs["Retry and replay worker"]
    Jobs --> DB
```

## Highest-value next milestones

1. Add FastAPI and PostgreSQL persistence for tickets, events, linked records, and notes.
2. Ingest one real GitHub webhook and preserve its request ID, delivery ID, signature result, and processing status.
3. Add retry, replay, idempotency, and dead-letter behavior for failed events.
4. Add structured logs and a trace ID that connects a customer ticket to webhook processing and outbound API calls.
5. Add a Postman collection, public API documentation, and a customer-facing integration guide.
6. Add component, API, and end-to-end tests for the primary incident workflow.
7. Deploy a public demo with synthetic data and a resettable scenario.

These milestones are deliberately support-engineering focused: authentication, webhooks, logs, data mapping, failure recovery, documentation, and customer communication.

## Run locally

Requirements: Node.js 22 or newer.

```bash
npm install
npm run dev
```

Open the Vite URL printed in the terminal, usually `http://127.0.0.1:5173/`.

Production build:

```bash
npm run build
```

Container build, when a Docker daemon is available:

```bash
docker build -t relay-mvp .
docker run --rm -p 8080:8080 -e PORT=8080 relay-mvp
```

## Repository map

```text
src/App.tsx                 Main navigation and investigation surfaces
src/data.ts                Typed customers, tickets, events, and linked records
src/styles.css              Responsive product styling
docs/architecture.md        Product boundary and target backend architecture
docs/implementation-plan.md Incremental delivery plan
Dockerfile                  Production build image
Caddyfile                   Static asset serving and SPA fallback
```

## Current limitations

- Static seeded data only.
- No backend, database, authentication, or authorization yet.
- No live Zendesk, GitHub, Jira, or webhook integration yet.
- No automated test suite yet; `npm run build` is the current executable check.
- No public hosted demo yet.
- No built-in AI or MCP endpoint in the current MVP.

Those are explicit project boundaries, not hidden claims. The roadmap above is ordered to turn the prototype into evidence of real integration-support engineering.
