# Relay Architecture

Relay is a support-ticket-first web application for customer engineering work.

This document captures the current system design direction. It should evolve as the product becomes clearer.

## Product Boundary

Relay is not an AI app in v1.

The web app should be useful on its own for a support engineer. MCP support is an external interface for agents to access Relay context; it is not the core product experience.

## Primary Object

The primary object is the support ticket.

```text
User
  -> Support Tickets
       -> Customer / Account
       -> Linked Jira Issues
       -> Linked GitHub Issues / PRs
       -> Integration Events
       -> Investigation Notes
       -> Current Status / Owner / Next Action
```

Relay should help a support user manage any and all tickets assigned to them.

## Core Navigation

1. **Tickets**
   - Main page.
   - Fake seeded tickets for the first mock.
   - Later, tickets can come from support systems like Zendesk, Intercom, Jira Service Management, or manual creation.

2. **Ticket Workspace**
   - Main product surface.
   - Shows customer details, ticket details, linked records, integration events, notes, blocker, owner, and next action.

3. **Integration Health**
   - Debug console across tickets.
   - Shows event history, failures, sources, customers, status codes, timestamps, and payload summaries.

4. **Customers**
   - Lightweight customer/account pages.

5. **MCP Setup**
   - MCP server URL.
   - Connection instructions for compatible agent tools.
   - Available MCP tools.
   - Copyable config examples.

6. **Settings**
   - Integration configuration.

## V1 Workflow

1. Support engineer opens their ticket inbox.
2. They select a seeded support ticket.
3. Relay opens a ticket workspace.
4. The workspace shows related customer, integration, Jira, GitHub, and event context.
5. The engineer can inspect logs, identify likely failure modes, and write investigation notes.
6. MCP setup exists so external agents can connect to Relay later.

## No Built-In AI In V1

Relay should not call an LLM or provide an in-product AI chat experience in v1.

Instead:

- Relay structures support context.
- Relay stores investigation notes and relationships.
- Relay exposes read-only context to external agents through MCP.

## MCP Boundary

The MCP server should expose Relay context to agents, not replace the web app.

Potential v1 tools:

- `search_tickets`
- `get_ticket_workspace`
- `list_integration_events`
- `get_customer`
- `find_related_records`
- `list_investigation_notes`

Possible later write:

- `create_investigation_note`

Do not write back to Jira, GitHub, or support systems in v1.

## Stack

```text
Frontend: React + Vite
Backend: FastAPI
Database: PostgreSQL
Deployment: Railway
MCP: FastAPI backend exposes MCP endpoint
```

### Frontend

Use React + Vite for the mock and web app.

The first version should prioritize a believable workflow over real integrations:

- Ticket inbox.
- Ticket workspace.
- Integration health console.
- MCP setup page.
- Settings page.

### Backend

Use Python with FastAPI.

FastAPI fits the project because the backend needs to handle:

- Webhook-style requests.
- API calls.
- Structured request/response models.
- Support/debugging automation.
- MCP endpoints.

### Database

Use PostgreSQL for backend persistence.

The first mock does not need a database. Once the backend starts, Postgres gives the project a more realistic SaaS shape without adding much complexity.

Use a small schema:

- `users`
- `tickets`
- `customers`
- `integrations`
- `integration_events`
- `linked_records`
- `investigation_notes`

Relay should store Relay-owned data, not full copies of every external system.

Store:

- Customer/account records needed by Relay.
- Ticket records used by Relay.
- Integration configuration metadata.
- Event/error logs.
- Lightweight linked-record references.
- Investigation notes.
- Relationships discovered during support work.

Query live later:

- Full Jira issue details.
- Full GitHub issue/PR details.
- External support-ticket details.

## Data Model Sketch

```text
users
  id
  name
  email

customers
  id
  name
  domain
  plan
  environment

tickets
  id
  customer_id
  assigned_user_id
  title
  status
  priority
  source
  source_url
  summary

integrations
  id
  customer_id
  provider
  status
  config_summary

integration_events
  id
  customer_id
  ticket_id
  integration_id
  provider
  event_type
  status_code
  error_type
  payload_summary
  occurred_at

linked_records
  id
  ticket_id
  provider
  external_id
  title
  status
  url

investigation_notes
  id
  ticket_id
  user_id
  body
  created_at
```

## Failure Modes To Demonstrate

The mock and backend should model support-relevant failures:

- `401 Unauthorized`: expired or invalid credentials.
- `403 Forbidden`: missing permissions.
- `404 Not Found`: wrong project, repository, or resource ID.
- `429 Too Many Requests`: rate limiting.
- JSON parsing error: malformed webhook payload.
- Timeout: unreachable customer or third-party system.

## Deployment Direction

Use Railway.

Recommended deployment shape:

```text
Railway Project
  -> FastAPI service
  -> PostgreSQL database
  -> Built React app served by FastAPI, or separate frontend service later
```

Start with the simplest deployment that works. A separate frontend service can come later if needed.

## Build Order

1. Build clickable React mock with fake seeded data.
2. Add FastAPI backend.
3. Add PostgreSQL schema and seed data.
4. Wire frontend to backend.
5. Add integration event logging endpoints.
6. Add one real GitHub webhook.
7. Add one Jira integration.
8. Add read-only MCP tools.
9. Deploy to Railway.

## Non-Goals

- No built-in AI chat in v1.
- No full CRM.
- No broad data sync platform.
- No writes to Jira or GitHub.
- No custom agent orchestration.
- No ten integrations before the first ticket workflow works.
