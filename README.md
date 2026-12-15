# MoodLetter

A personal newsletter management platform for creating campaigns, managing audiences, designing newsletters and tracking campaign engagement. MoodLetter is being developed toward a full-stack architecture with a planned focus on reliable campaign scheduling and locally simulated delivery processing. The current working application runs locally in the browser.

## Existing functionality

- Compose newsletters with four themes, three palettes per theme and a live preview.
- Save, reopen and edit drafts; duplicate, delete and manage campaigns.
- Create and edit recipient groups and memberships, assign existing recipients, and search/filter audiences.
- Simulate campaign delivery and record local recipient-preview opens and clicks.
- View campaign details, engagement summaries and campaign comparisons.
- Load deterministic fictional demonstration data and use responsive desktop/mobile layouts.
- Persist groups, drafts and campaigns in browser localStorage, with legacy-data migration and visible storage-failure warnings.

**Send records a local simulation; no real email is delivered.** Engagement is explicitly synthetic. Saved data belongs to one browser profile and origin. Save Draft before navigating away; unsaved changes are not autosaved. See [implemented functionality](docs/CURRENT_FUNCTIONALITY.md).

## Stack and architectural direction

| Component | Technology | Status |
| --- | --- | --- |
| Frontend | React, TypeScript, Vite, Tailwind CSS, Zustand and React Router | Implemented |
| Automated verification | Playwright, TypeScript and ESLint | Implemented |
| Backend | NestJS and TypeScript | Planned; no server or API exists |
| Database | PostgreSQL and Prisma | Planned; no database, schema or migration exists |
| Scheduling and delivery processing | Custom PostgreSQL-backed engine and independent TypeScript workers | Planned; no engine or workers exist |

The planned backend uses NestJS, PostgreSQL and Prisma with a custom database-backed engine and local simulated delivery. Concurrency, leases, crash recovery, idempotent recording, retries, cancellation, rate limits and reconciliation remain unresolved future engineering problems. No detailed implementation or performance guarantee is selected. See [planned engineering properties](docs/ARCHITECTURE.md#unresolved-scheduling-and-delivery-problems).

The root npm workspace contains the independently runnable web application. Future backend and shared packages can be added when implemented; no empty backend or shared-package placeholders are present. Planned services are not dependencies and are not required for current development. See [architecture](docs/ARCHITECTURE.md).

## Repository structure

```text
apps/web/
  src/                 Pages, templates, browser stores, utilities and synthetic data
  public/              Local assets, notices and static-host fallback
  index.html           Browser entry
  vite.config.ts       Web build and root environment configuration
  tsconfig*.json       Frontend and Vite TypeScript projects
  package.json         @moodletter/web
docs/                  Architecture, setup, behavior, verification and screenshots
scripts/               Repository audit and dependency-notice generation
tests/                 Application and offline Playwright workflows
third_party/           Required upstream license supplements
.github/workflows/     Ubuntu automated verification
package.json           moodletter workspace and root development commands
package-lock.json      Locked workspace dependencies
```

## Installation and development

Use Node.js **22.24.0 LTS** (pinned in `.nvmrc`) and its bundled npm. Root and web package engines target Node 22 (`>=22.13.0 <23`), matching the locked tooling requirements. Local verification and Ubuntu CI use the exact pin. With nvm installed, run `nvm install` and `nvm use` from the root; on nvm-windows use `nvm install 22.24.0` and `nvm use 22.24.0`. Then run:

```sh
npm ci
npm run dev
```

Open the local address printed by Vite (normally `http://localhost:5173`). For a fixed loopback origin:

```sh
npm run dev -- --host 127.0.0.1 --port 5173 --strictPort
```

Open Campaigns and choose **Load synthetic demo** for fictional recipients, groups, campaigns and engagement. Replacing existing browser data requires confirmation. No account, credentials, database, worker service, Docker or external API is required.

Build and preview production output:

```sh
npm run build
npm run preview -- --host 127.0.0.1 --port 4173 --strictPort
```

Output is written to `apps/web/dist`. Browser persistence is origin-scoped, so changing the hostname or port changes which local records are visible. Vercel uses the root build command/output configuration; the web public directory contains Azure's static-host route fallback. Hosted deployment is optional.

## Testing and maintenance

```sh
npm run check
npm run lint
npm run notices
npm run build
npx playwright install chromium
npm test
npm run audit:repository
```

All commands run from the root. The 13 browser tests use a production preview on port 4173, fresh contexts, one worker and no retries. They cover campaign/recipient workflows, persistence, storage failures, responsive layouts and blocked external network requests. On Linux provision Chromium libraries with `npx playwright install --with-deps chromium`. Provision browsers before restricting network access.

The web package can also be run directly with `npm run dev --workspace @moodletter/web`. Install the workspace from the root so the single lockfile remains authoritative. See [testing](docs/TESTING.md) and the [engineering verification record](docs/ENGINEERING_VERIFICATION.md). Source ZIP exports honor `.gitattributes`, omitting agent configuration and GitHub workflow automation while keeping runnable application source, tests, configuration and legal notices.

## Local and offline operation

Runtime needs only the local server once dependencies are installed. Assets, styles and icons are bundled locally, fonts use the system stack, and no external APIs or email providers are contacted. External CTA navigation is disabled by default while local click tracking still works.

No environment file is required. The optional root `.env.example` documents `VITE_ALLOW_EXTERNAL_LINKS`; Vite reads root environment files. Enabling external navigation requires a restart/rebuild. Public Vite variables must never contain secrets. Keep the local server running; there is no service worker or standalone file mode. See [offline development](docs/OFFLINE_DEVELOPMENT.md).

## Application screenshots

These captures show the existing application with synthetic data.

![Campaign dashboard](docs/screenshots/dashboard-overview.png)
![Newsletter preview](docs/screenshots/campaign-preview.png)
![Mobile newsletter editor](docs/screenshots/builder-mobile.png)
![Mobile recipient management](docs/screenshots/recipients-mobile.png)

## Current architectural limitations

The implemented application has browser-local persistence and simulated delivery/engagement. There is no backend, shared account storage, authentication, email transport, scheduling or background processing. The editor uses plain text and configured themes. Browser-data backup and recovery remain manual. These limits describe current behavior; planned components are not claimed as implemented. See [known limitations](docs/KNOWN_LIMITATIONS.md) and [data models](docs/DATA_MODEL.md).

## Licensing and development provenance

The current original MoodLetter source, documentation and original assets are released under the [MIT License](LICENSE), with copyright attributed to `2026 mo-makdah-dev`, following the owner's authorization and confirmation of the necessary rights. Third-party code/materials retain their own licenses and are not relicensed by the project LICENSE. Include the project LICENSE with source/build distributions and preserve the [third-party notices](apps/web/public/third-party-notices.txt), served locally at `/third-party-notices.txt`, with distributed builds.

Authentic development history is preserved at [mo-makdah-dev/moodletter](https://github.com/mo-makdah-dev/moodletter). Historical commit contact metadata and old PNG/ICO favicon objects remain in Git history. The old assets are not used or included in current-tree source exports; their redistribution provenance is unverified, and they are excluded from this MIT grant. See [licensing and asset provenance](docs/THIRD_PARTY_NOTICES.md). No ownership evidence is fabricated.

## AI development tools — original disclosure retained

This project was developed using a combination of AI-powered tools, each serving specific roles in the development process:

### Lovable.dev

Used as my main designer - gave me the initial design inspiration and UI/UX examples to work with. Basically set the visual direction for the whole project.

### GitHub Copilot

Helped with utility functions and auto-completion to speed up development. Made coding much faster with its suggestions.

### GPT (ChatGPT)

Used for color selection, theme ideas, and generating sample data. Also helped with technical questions and design decisions when I got stuck.

### Cursor

Handled folder organization and code refactoring. Also helped with initial HTML/CSS structures through the development process.

Repository maintenance and workspace organization were also assisted by OpenAI Codex. These are development-tool disclosures; the application contains no model inference, training or AI service.
