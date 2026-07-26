# PR 2: Seeded Support Data

## Goal

Create the seeded Zendesk/Jira/GitHub/log dataset that powers the MVP.

## Scope

Include:

- Acme golden-path Zendesk ticket.
- 3-4 secondary Zendesk tickets.
- Customers.
- Integrations.
- Integration events / API logs.
- Linked Jira records.
- Linked GitHub issue or PR records.
- Investigation notes.
- Small lookup/helper functions if needed.

Exclude:

- Real API calls.
- Backend.
- LocalStorage persistence.
- UI beyond enough smoke rendering to verify imports.

## Suggested Files

```text
src/
  data.js
```

Optional if `data.js` becomes annoying:

```text
src/
  data/
    seed.js
```

## Required Golden Path

```text
Customer: Acme Analytics
Zendesk Ticket: GitHub issue sync stopped creating linked issues
Provider: GitHub
Failure: 401 Unauthorized
Root cause: expired GitHub OAuth token
Next action: ask customer admin to reconnect GitHub integration
```

## Required Data Objects

- `customers`
- `tickets`
- `integrations`
- `integrationEvents`
- `linkedRecords`
- `investigationNotes`

## Exact Seed Minimum

Use these records as the minimum dataset.

### Customers

- `acme`: Acme Analytics, `acme.example`, Enterprise, Production, owner `Maya Chen`.
- `northstar`: Northstar Labs, `northstar.example`, Growth, Sandbox, owner `Leo Patel`.
- `orbital`: Orbital Retail, `orbital.example`, Enterprise, Production, owner `Nina Brooks`.

### Tickets

- `zd-1842`: Acme, `GitHub issue sync stopped creating linked issues`, urgent, open, breached SLA, GitHub, `auth_expired`.
- `zd-1799`: Acme, `GitHub sync intermittently returns unauthorized`, high, solved, GitHub, `auth_expired`.
- `zd-1831`: Northstar, `Webhook payload rejected after schema change`, normal, pending, Webhooks, `malformed_payload`.
- `zd-1827`: Orbital, `Jira export timing out for large project`, high, open, Jira, `timeout`.
- `zd-1814`: Acme, `Rate limit warnings during nightly sync`, normal, solved, GitHub, `rate_limited`.

### Integration Events

Add at least 12 events:

- At least 4 Acme GitHub `401 Unauthorized` events tied to `zd-1842`.
- At least 2 Acme GitHub `401 Unauthorized` events tied to `zd-1799`.
- At least 2 Northstar webhook `400 malformed_payload` events.
- At least 2 Orbital Jira timeout events.
- At least 2 non-failure or warning events so the logs table is not only errors.

### Linked Records

- Jira `CE-2147`: `GitHub OAuth refresh can fail silently after token expiry`, status `In Progress`, linked to `zd-1842`.
- GitHub issue `relay/relay#88`: `Handle expired GitHub tokens in issue sync`, status `Open`, linked to `zd-1842`.
- GitHub PR `relay/relay#91`: `Surface reconnect required state for GitHub`, status `Draft`, linked to `zd-1842`.

### Investigation Notes

- Diagnosis note: repeated `401` events indicate expired GitHub OAuth token.
- Customer update note: ask an Acme admin to reconnect GitHub.
- Handoff note: if reconnect fails, escalate with request IDs from latest failures.

## Tasks

- Add Acme Analytics customer.
- Add Acme Zendesk ticket with requester, SLA, owner, blocker, and next action.
- Add prior Acme related ticket with same provider/error type.
- Add secondary tickets for other customers/providers.
- Add GitHub integration marked degraded for Acme.
- Add repeated Acme GitHub `401 Unauthorized` events with request IDs.
- Add linked Jira issue about token refresh failures.
- Add linked GitHub issue or PR for engineering context.
- Add notes for diagnosis, customer update, and handoff.

## Acceptance Criteria

- The Acme ticket has enough data to diagnose expired credentials.
- Related history can be computed from same customer, provider, and error type.
- Logs can be filtered by customer, provider, status code, and error type.
- No component hides its own private mock data.
- IDs are stable strings, not array indexes.
- Timestamps are realistic ISO strings.

## Review Notes

Seeded external systems are the MVP. Real Zendesk/Jira/GitHub connectors come later.
