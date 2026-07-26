# PR 4: Ticket Workspace

## Goal

Build the core Relay workspace where the TSE diagnoses the Acme issue.

## Scope

Include:

- Zendesk ticket summary.
- Customer message and requester details.
- Customer environment panel.
- Current diagnosis.
- Integration status.
- Failure evidence from logs.
- Linked Jira records.
- Linked GitHub issue / PR records.
- Investigation notes.
- Owner, blocker, and next action.

Exclude:

- Full logs console filters.
- Editing notes.
- Writes to Zendesk/Jira/GitHub.
- Backend.

## Suggested Files

```text
src/
  App.jsx
  data.js
  styles.css
```

Split only if needed:

```text
src/components/TicketWorkspace.jsx
```

## Tasks

- Render selected ticket details.
- Show original customer message and requester.
- Show customer plan/environment/owner.
- Show current diagnosis and next action prominently.
- Show matching integration status.
- Show recent failure events tied to the selected ticket/customer/provider.
- Show linked Jira/GitHub records with title, status, and summary.
- Show investigation notes grouped or ordered by time.

## Workspace Layout

Use these sections in this order:

1. Header: Zendesk ID, title, priority, status, SLA, owner.
2. Diagnosis strip: likely cause, confidence text, blocker, next action.
3. Customer context: company, domain, plan, environment, requester.
4. Original customer message.
5. Integration status: provider, status, config summary, last healthy time.
6. Failure evidence: most recent matching log events.
7. Linked records: Jira and GitHub.
8. Investigation notes.

## Data Joins

- Ticket customer: `ticket.customerId === customer.id`.
- Integration: same `customerId` and `provider`.
- Failure events: same `ticketId`; if fewer than 3, also include same `customerId` and `provider`.
- Linked records: same `ticketId`.
- Notes: same `ticketId`, newest first.

## Acceptance Criteria

- Acme workspace makes expired GitHub credentials the obvious likely cause.
- Evidence is visible without leaving the workspace.
- Jira/GitHub links explain whether engineering is already aware.
- A reviewer can state root cause and next action in under 60 seconds.

## Review Notes

This is the most important PR. Do not bury diagnosis under decorative UI.
