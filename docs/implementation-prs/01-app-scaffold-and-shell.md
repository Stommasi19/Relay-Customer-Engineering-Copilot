# PR 1: App Scaffold And Shell

## Goal

Create a runnable Vite React TypeScript app with the Relay shell, baseline visual direction, CI, and Railway deployment readiness.

## Scope

Include:

- Vite React TypeScript scaffold.
- Removed default demo content.
- App shell with sidebar/top-level navigation.
- Placeholder Tickets view.
- Placeholder Logs view.
- Basic CSS reset and layout.
- Baseline visual direction for a serious internal support tool.
- Responsive shell behavior for desktop and narrow mobile widths.
- Frontend tooling scripts.
- GitHub Actions build check.
- Railway deployment readiness.

Exclude:

- Seeded domain data.
- Ticket tables.
- Workspace details.
- Filters.
- Backend.
- Real Railway deployment.
- Product data.

## Suggested Files

```text
package.json
index.html
.github/
  workflows/
    ci.yml
src/
  App.tsx
  main.tsx
  styles.css
```

## Tasks

- Initialize Vite React TypeScript in the repo with `npm create vite@latest . -- --template react-ts`.
- Add `npm run dev`, `npm run build`, `npm run preview`, and lint/typecheck scripts if Vite scaffold provides them cleanly.
- Replace starter UI with Relay shell.
- Add local state for active view: `tickets` or `logs`.
- Create empty-state panels for Tickets and Logs.
- Style the layout as an internal support tool, not a marketing page.
- Add responsive layout rules for desktop and narrow mobile widths.
- Add GitHub Actions workflow that installs dependencies and runs the build.
- Add Railway deployment notes or config needed for a static Vite app.

## Shell Requirements

- App name in the chrome: `Relay`.
- Primary nav items:
  - `Tickets`
  - `Logs`
- Default view: `Tickets`.
- Main content should have a page title and one short empty-state block.
- No landing page, hero, marketing copy, or auth screen.

## Visual Direction Requirements

- Quiet operational UI: dense, readable, and support-work focused.
- Use neutral backgrounds, clear panel boundaries, and restrained accent color.
- Keep cards/panels at 8px radius or less.
- Avoid marketing-style hero sections, decorative gradients, oversized typography, or fake AI surfaces.
- Establish reusable badge/button/table-adjacent styles only if needed for the shell.

## Responsive Requirements

- Desktop: sidebar and main content fit cleanly around 1440px wide.
- Narrow mobile: navigation remains usable around 390px wide.
- Text must not overlap, clip awkwardly, or require horizontal page scrolling.
- Placeholder panels should stack or compress predictably on narrow widths.

## Tooling Requirements

- Frontend language: TypeScript.
- Package manager: npm unless the scaffold creates something else for a concrete reason.
- Keep dependencies to Vite/React defaults for this PR.
- `npm run build` is the required verification command.
- Do not add a UI framework, routing library, table library, state library, or test framework in PR 1.

## CI Requirements

Create a GitHub Actions workflow that:

- Runs on pull requests and pushes to the default branch.
- Uses Node LTS.
- Runs `npm ci`.
- Runs `npm run build`.

No deploy job is required in PR 1.

## Railway Readiness

Add enough config or documentation so Railway can deploy the static Vite app.

Minimum:

- Build command: `npm run build`.
- Static output directory: `dist`.
- Start/serve command documented for Railway if needed.

Prefer Railway's native static/Vite support if available. Add a config file only if Railway needs it.

## Acceptance Criteria

- `npm install` completes.
- `npm run dev` starts the app.
- `npm run build` succeeds.
- The app opens to a Relay shell.
- Tickets and Logs navigation switches views without a router.
- The app is TypeScript-based.
- The shell has an intentional internal-tool visual baseline.
- The layout is usable at desktop and narrow mobile widths.
- GitHub Actions build workflow exists.
- Railway deployment path is documented or configured.

## Review Notes

This PR should not introduce product logic. It only creates the runnable app surface.
