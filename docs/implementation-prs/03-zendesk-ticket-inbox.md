# PR 3: Zendesk Ticket Inbox

## Goal

Build the Zendesk-style ticket inbox that starts the TSE workflow.

## Scope

Include:

- Ticket list/table.
- Zendesk ticket ID.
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
- Ticket selection.

Exclude:

- Full ticket workspace.
- Logs console filters.
- Editable ticket fields.
- Real Zendesk API.

## Suggested Files

```text
src/
  App.jsx
  data.js
  styles.css
```

Split only if needed:

```text
src/components/TicketInbox.jsx
```

## Tasks

- Render all seeded tickets.
- Sort urgent/recent tickets first.
- Highlight Acme as the highest-signal issue.
- Add badges for priority, status, SLA, provider, and error type.
- Show compact next action text.
- Let the user select a ticket.
- Keep selected ticket state in `App.jsx`.

## Row Content

Each row should show:

- Zendesk ID, like `ZD-1842`.
- Title.
- Customer.
- Requester.
- Priority badge.
- Status badge.
- SLA badge.
- Provider badge.
- Error type badge.
- Last event timestamp.
- Owner.
- One-line next action.

## Behavior

- Clicking any row selects that ticket.
- The selected row has a visible active state.
- If no ticket is selected yet, selecting the first ticket by default is acceptable.

## Acceptance Criteria

- Acme's GitHub ticket is visible without scrolling on a normal laptop viewport.
- A reviewer can tell why Acme is urgent from the row alone.
- Clicking Acme opens or prepares the workspace state.
- Empty or missing fields do not break layout.

## Review Notes

This should feel like a focused support queue, not a CRM table.
