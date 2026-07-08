# PR 6: Portfolio Polish And README

## Goal

Make the MVP credible to hiring reviewers.

## Scope

Include:

- UI polish.
- Responsive checks for normal desktop and narrow widths.
- README rewrite.
- Screenshots or GIF if available.
- Final verification checklist.

Exclude:

- New product features.
- Backend.
- Auth.
- Real external integrations.

## Suggested Files

```text
README.md
src/styles.css
```

Optional:

```text
docs/screenshots/
```

## Tasks

- Tighten spacing and hierarchy.
- Make badges, panels, and tables consistent.
- Ensure no text overlaps at common desktop widths.
- Rewrite README for Technical Support Engineer / Product Support Engineer positioning.
- Explain the Acme Zendesk/Jira/GitHub/logs scenario.
- List included scope and deliberate cuts.
- Add run instructions.
- Add screenshot/GIF after the UI exists.
- Run build.

## README Outline

Use this structure:

1. Project summary.
2. Target role: Technical Support Engineer / Product Support Engineer.
3. Demo scenario: Acme GitHub sync failure.
4. What Relay shows in one workspace: Zendesk, Jira, GitHub, logs, notes.
5. How to run locally.
6. MVP scope.
7. Deliberate cuts.
8. Future backend/integration path.

## Verification Commands

```bash
npm run build
```

Manual check:

- Open the app at a desktop width around 1440px.
- Open the app at a narrow width around 390px.
- Verify no text overlap, broken tables, or hidden primary actions.

## Acceptance Criteria

- App looks like a serious internal support tool.
- README explains the job-relevant story without a walkthrough.
- `npm run build` succeeds.
- MVP verification checklist passes:
  - Reviewer can find Acme immediately.
  - Reviewer can identify likely root cause in under 60 seconds.
  - Reviewer can see evidence.
  - Reviewer can answer “has this happened before?”
  - Reviewer can see Zendesk/Jira/GitHub/logs context in one place.
  - Reviewer can state the next customer-facing action.

## Review Notes

Do not add new architecture in polish. Make the existing MVP clear.
