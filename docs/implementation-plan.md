# Relay MVP Implementation Plan

## MVP Objective

Build a portfolio-ready product demo that shows how Relay helps teams investigate integration failures without jumping between Zendesk, logs, Jira, GitHub, and internal notes.

The MVP is successful when a hiring reviewer can open the app, inspect one seeded customer incident, and understand the root cause and next action in under 60 seconds.

## Target Persona

Primary persona: a product, operations, or engineering teammate investigating an integration issue.

Use case:

- A B2B customer reports that an integration stopped working.
- The support engineer needs Zendesk ticket context, customer environment, recent logs, related tickets, linked Jira/GitHub records, and a next action.

Do not optimize the MVP for Solutions Engineers, Implementation Engineers, managers, or external agents.

## MVP Scenario

Golden path ticket:

```text
Customer: Acme Analytics
Zendesk Ticket: GitHub issue sync stopped creating linked issues
Provider: GitHub
Failure: 401 Unauthorized
Root cause: expired GitHub OAuth token
Next action: ask customer admin to reconnect GitHub integration
```

Supporting evidence:

- Original Zendesk ticket with customer message, requester, priority, and SLA.
- Multiple recent GitHub `401 Unauthorized` events for Acme.
- GitHub integration marked degraded.
- Prior Acme ticket with the same provider and error type.
- Linked Jira issue documenting token refresh edge cases.
- Linked GitHub issue or PR for engineering context.
- Investigation note summarizing diagnosis and customer-facing next step.

Secondary seeded tickets should exist only to make the inbox and related-history views credible.

## MVP Scope

### Include

- Static React app.
- Seeded local data.
- Zendesk-style ticket inbox.
- Ticket workspace.
- Logs / integration health console.
- Related Zendesk tickets.
- Linked Jira and GitHub records.
- Investigation notes.
- Clear next action and blocker fields.
- Portfolio-focused README update.

### Exclude

- Real Zendesk, Jira, GitHub, or webhook API integrations.
- Backend API in the first build slice.
- Database.
- Authentication.
- MCP setup screen.
- Built-in AI.
- Standalone Customers page.
- Settings page.
- Writes back to external systems.

## Product Requirements

### Ticket Inbox

The inbox should feel like a focused Zendesk queue, not a generic task list. It shows assigned customer issues and lets the user open a ticket.

Fields:

- Zendesk ticket ID.
- Ticket title.
- Customer.
- Requester.
- Priority.
- Status.
- SLA status.
- Provider.
- Error type.
- Last event time.
- Owner.
- Next action.

Acceptance criteria:

- Acme's GitHub ticket is visually easy to find.
- A reviewer can tell which tickets are urgent without opening every row.
- Clicking a ticket opens the workspace.

### Ticket Workspace

The workspace is the primary product surface.

Sections:

- Zendesk ticket summary.
- Customer message and requester details.
- Customer and environment details.
- Current diagnosis.
- Integration status.
- Failure evidence from logs.
- Related Zendesk ticket history.
- Linked Jira records.
- Linked GitHub issues / PRs.
- Investigation notes.
- Owner, blocker, and next action.

Acceptance criteria:

- The Acme workspace makes `expired GitHub credentials` the obvious likely cause.
- Evidence is visible without requiring a separate search.
- Related history supports the “has this happened before?” promise.
- Jira/GitHub links explain whether engineering is already aware of the issue.
- The next action is clear and customer-facing.

### Logs / Integration Health Console

The console shows integration events and API logs across tickets.

Filters:

- Customer.
- Provider.
- Status code.
- Error type.

Fields:

- Timestamp.
- Customer.
- Provider.
- Event type.
- Status code.
- Error type.
- Request ID.
- Payload summary.
- Linked ticket.

Acceptance criteria:

- Filtering to Acme + GitHub shows the repeated `401` pattern.
- Selecting an event can route back to the related ticket, or at minimum shows the ticket title.

### Related History

Related history should be simple and deterministic.

Match Zendesk tickets by:

- Same customer.
- Same provider.
- Same error type.

Acceptance criteria:

- Acme's current ticket shows at least one prior related ticket.
- The related ticket explains why this is not an isolated failure.

### Investigation Notes

Notes are seeded in v1.

Fields:

- Author.
- Timestamp.
- Body.
- Tag or type, such as `diagnosis`, `customer update`, or `handoff`.

Acceptance criteria:

- At least one note states the likely cause.
- At least one note states the next customer-facing action.

### Linked External Records

Linked records are seeded but should look like real Zendesk, Jira, and GitHub references.

Record types:

- Zendesk ticket.
- Jira issue.
- GitHub issue.
- GitHub pull request.

Fields:

- Provider.
- External ID.
- Title.
- Status.
- URL.
- Summary.

Acceptance criteria:

- The Acme workspace links to a Jira issue about token refresh failures.
- The Acme workspace links to a GitHub issue or PR that gives engineering context.
- The user can understand the linked record without opening the real external URL.

## Data Model For Seeded MVP

Use plain JavaScript arrays in `src/data.js`.

```text
customers
  id
  name
  domain
  plan
  environment
  owner

tickets
  id
  source
  externalId
  customerId
  requesterName
  requesterEmail
  title
  summary
  priority
  status
  slaStatus
  provider
  errorType
  owner
  blocker
  nextAction
  createdAt
  updatedAt

integrations
  id
  customerId
  provider
  status
  configSummary
  lastHealthyAt

integrationEvents
  id
  ticketId
  customerId
  integrationId
  provider
  eventType
  statusCode
  errorType
  requestId
  payloadSummary
  occurredAt

linkedRecords
  id
  ticketId
  provider
  externalId
  title
  status
  url
  summary

investigationNotes
  id
  ticketId
  author
  type
  body
  createdAt
```

## Suggested Frontend Shape

Start with the smallest React structure that stays readable.

```text
src/
  App.jsx
  data.js
  styles.css
```

Split only if files become annoying:

```text
src/
  components/
    TicketInbox.jsx
    TicketWorkspace.jsx
    IntegrationHealth.jsx
  data.js
  App.jsx
  styles.css
```

No router is required for the first MVP. Use local state for the selected ticket and active view.

## Implementation Parts

### Part 1: Project Scaffold

Goal: get a runnable React app.

Tasks:

- Create Vite React app in the repo.
- Remove default demo content.
- Add base layout with left navigation and main panel.
- Add placeholder views for Tickets and Integration Health.

Done when:

- `npm run dev` starts successfully.
- The app shows a Relay shell with empty Tickets and Integration Health views.

### Part 2: Seeded Data

Goal: create the support-debugging world before building UI.

Tasks:

- Add Acme customer.
- Add Acme golden-path Zendesk ticket.
- Add 3-4 secondary Zendesk tickets.
- Add GitHub integration metadata.
- Add 10-20 integration events.
- Add linked Jira issue.
- Add linked GitHub issue or PR.
- Add investigation notes.

Done when:

- `src/data.js` can support every required screen without fetches or mocks hidden inside components.
- The Acme ticket has enough evidence to diagnose expired credentials.

### Part 3: Ticket Inbox

Goal: make the starting workflow credible.

Tasks:

- Render all seeded tickets.
- Add status, priority, provider, and error badges.
- Add Zendesk ticket ID, requester, and SLA status.
- Sort urgent or recently updated tickets first.
- Open selected ticket on click.

Done when:

- Acme's GitHub ticket is visible as the highest-signal issue.
- Selecting it opens the workspace.

### Part 4: Ticket Workspace

Goal: prove the core product value.

Tasks:

- Render ticket summary and customer details.
- Render Zendesk requester, SLA, and original customer message.
- Render diagnosis, blocker, owner, and next action.
- Render integration status.
- Render failure evidence from matching integration events.
- Render linked Jira/GitHub records.
- Render investigation notes.

Done when:

- A reviewer can identify root cause and next action in under 60 seconds.
- The workspace does not require the Integration Health view to understand the Acme issue.

### Part 5: Related History

Goal: fulfill “has this happened before?”

Tasks:

- Add a helper that finds tickets with same customer, provider, or error type.
- Show related tickets in the workspace.
- Exclude the current ticket.

Done when:

- Acme's current ticket shows a prior related GitHub auth failure.
- Clicking or selecting a related ticket opens it.

### Part 6: Logs / Integration Health Console

Goal: show support debugging depth across tickets.

Tasks:

- Render event/log table.
- Add native select filters for customer, provider, status code, and error type.
- Add a clear filters button.
- Link each event to its ticket.

Done when:

- Acme + GitHub + `401` filter exposes the repeated failure pattern.
- The event table is useful without a backend.

### Part 7: Visual Polish

Goal: make it portfolio-presentable without building a design system.

Tasks:

- Tighten spacing and hierarchy.
- Use readable tables and compact panels.
- Add badges for priority, status, provider, and error type.
- Ensure mobile or narrow-width layout does not break.

Done when:

- The app looks like a serious internal support tool.
- No text overlaps or unreadable table states appear at common desktop widths.

### Part 8: README Rewrite

Goal: make the project legible to hiring reviewers.

Tasks:

- Position Relay as evidence of broad product, operations, and engineering problem-solving.
- Explain the Acme demo scenario.
- Name the recognizable systems: Zendesk, Jira, GitHub, and API logs.
- List what the MVP includes.
- List what was intentionally cut.
- Add run instructions.
- Add screenshots or a short GIF after the UI exists.

Done when:

- The README explains the job-relevant story without needing a walkthrough.

### Part 9: Optional Backend Slice

Only build this after the static MVP works.

Goal: show backend competence without changing the product.

Tasks:

- Add FastAPI app.
- Move seeded data into backend fixtures or JSON.
- Add:
  - `GET /tickets`
  - `GET /tickets/{id}`
  - `GET /integration-events`
- Keep Zendesk/Jira/GitHub as seeded linked records unless real API access is specifically needed.
- Update frontend data access behind a tiny API helper.

Done when:

- The frontend behaves the same with API data.
- The backend adds credibility without expanding product scope.

## Build Sequence Summary

1. Scaffold React.
2. Add seeded data.
3. Build Zendesk-style ticket inbox.
4. Build Acme ticket workspace.
5. Add related history.
6. Add logs / integration health console.
7. Polish UI.
8. Rewrite README.
9. Add backend only if the static demo is already convincing.

## MVP Verification Checklist

- Can a reviewer find the Acme ticket immediately?
- Can they identify the likely root cause in under 60 seconds?
- Can they see the exact evidence?
- Can they answer “has this happened before?”
- Can they see the Zendesk/Jira/GitHub/logs context in one place?
- Can they state the next customer-facing action?
- Does the app avoid AI/MCP distractions?
- Does the README make the project’s cross-functional value clear?

## First Implementation Task

Scaffold the Vite React app and build the shell with two views:

- Tickets.
- Logs.

Then add `src/data.js` with the Acme seeded scenario before building more UI.
