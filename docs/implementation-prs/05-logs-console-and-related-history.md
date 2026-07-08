# PR 5: Logs Console And Related History

## Goal

Add debugging depth: related Zendesk history in the workspace and a filterable logs console.

## Scope

Include:

- Related ticket matching.
- Related tickets panel in workspace.
- Logs table.
- Native select filters.
- Clear filters button.
- Link from logs to selected ticket.

Exclude:

- Advanced search syntax.
- Saved filters.
- Charts.
- Real log ingestion.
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
src/components/IntegrationHealth.jsx
```

## Tasks

- Add helper to find related tickets by same customer, provider, or error type.
- Exclude the current ticket from related results.
- Show related tickets in the workspace.
- Render logs table with timestamp, customer, provider, event type, status code, error type, request ID, payload summary, and linked ticket.
- Add filters for customer, provider, status code, and error type.
- Add clear filters button.
- Let log rows select/open their linked ticket.

## Related Ticket Rules

Sort related tickets by strongest match:

1. Same customer + same provider + same error type.
2. Same customer + same provider.
3. Same provider + same error type.
4. Same customer.

Show at most 3 related tickets.

## Filter Behavior

- Filter values come from the seeded data.
- Empty filter value means `All`.
- Filters combine with AND logic.
- Clear filters resets all filters to `All`.

## Acceptance Criteria

- Acme workspace shows a prior related GitHub auth failure.
- Filtering logs to Acme + GitHub + `401` shows the repeated pattern.
- A log row connects back to the Zendesk ticket.
- The console stays readable with 10-20 events.

## Review Notes

Use native controls. No table library unless the simple table is actually painful.
