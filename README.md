# MoodLetter — Newsletter Management

An existing React/TypeScript application for composing themed newsletters, managing recipient groups and exploring simulated campaign engagement. All application data stays in this browser's localStorage. **Send saves a local campaign; it does not deliver email.**

MoodLetter is a functional frontend-based newsletter platform intended for future
full-stack development. No backend or database is implemented. The existing
single-application structure is retained; the [architecture decision](docs/ARCHITECTURE.md#full-stack-direction-and-repository-structure-decision)
explains why a workspace split is deferred until a real second application or
shared contract exists. Possible backend technologies remain undecided.

## Local quick start

Use Node.js 24.11.0 (`.nvmrc`) and npm. Install dependencies through the available npm registry/mirror during environment setup:

```sh
npm ci --no-audit --no-fund
npm run dev -- --host 127.0.0.1 --port 5173 --strictPort
```

Open `http://127.0.0.1:5173`. No accounts, credentials, backend, Docker, PostgreSQL or Redis are needed. Open Campaigns and choose **Load synthetic demo** for deterministic fictional campaigns, recipients, groups and engagement. Existing browser data requires confirmation before replacement. An empty profile can also be used with synthetic recipients such as `Alex Example <alex@example.com>`.

## Existing workflows

- **Builder `/`:** four themes, three color variants each, existing plain-text editor, live preview, group selection, draft save/reopen/edit and simulated send.
- **Recipients `/recipients`:** group and member CRUD, existing-recipient assignment, search/filter and reserved example-domain validation.
- **Campaigns `/campaigns`:** data-derived dashboard, status filters/search, edit/duplicate/delete, comparison and explicitly simulated statistics.
- **Campaign details `/campaigns/:id`:** content preview and source-labelled synthetic engagement log.
- **Recipient preview `/view/:id`:** display a campaign by recipient-link ID and record local opened/clicked flags.

Groups, saved drafts and campaigns persist across reloads in the same browser and origin. Save Draft before leaving the editor; unsaved fields are not autosaved. Version-0 campaigns migrate without deleting original records. Storage failures produce visible warnings. Preview links are not shared server records. There is no real email delivery, rich-text editor, CSV import/export, authentication or remote analytics.

## Stack and structure

React 19, TypeScript 5.8, Vite 7, Tailwind CSS 4, Zustand 5, React Router 7, React Modal, React Select and Lucide icons. Exact versions are in `package-lock.json`. The original application structure and Git history are preserved.

```text
src/pages/          Builder, recipient management, campaigns and previews
src/components/     Shared templates, navigation and UI
src/zustand/        Types, actions and persisted browser stores
src/utils/          Date and lead aggregation helpers
public/             Local favicon and required third-party notices
tests/              Synthetic Playwright workflow checks
scripts/            Redacted history audit and attribution generation
docs/               Architecture, actual behavior, setup and readiness report
```

## Build and verification

```sh
npm run check
npm run lint
npm run notices
npm run build
npx playwright install chromium
npm test
npm run preview -- --host 127.0.0.1 --port 4173 --strictPort
```

The browser install belongs to the provisioning phase. On Linux, preinstall Chromium system libraries (`npx playwright install --with-deps chromium` where authorized). `npm test` requires a build and starts its own production preview at port 4173. `npm run audit:repository` performs a redacted heuristic scan of tracked files and reachable Git history. The Ubuntu GitHub workflow runs installation, checks, production build and browser tests.

## Offline operation

Once dependencies and a compatible local browser are provisioned, runtime needs only the local server. Assets and styles are local; system fonts and bundled icons require no CDN. No external APIs or production services are used. External CTA navigation is disabled by default while local click tracking remains functional. The optional `VITE_ALLOW_EXTERNAL_LINKS=true` setting restores connected navigation after a restart/rebuild. No environment file is required; see `.env.example`.

An npm mirror does not provision Playwright browser binaries. An empty npm cache cannot install packages completely offline. There is no service worker: keep the loopback server running. See [offline setup](docs/OFFLINE_DEVELOPMENT.md) for the exact boundary and commands.

## Documentation

Working-app captures: [dashboard](docs/screenshots/dashboard.png), [mobile editor](docs/screenshots/builder-mobile.png), [recipient groups](docs/screenshots/recipients-mobile.png), and [campaign preview](docs/screenshots/campaign-preview.png). All contain synthetic data.

The [dashboard overview](docs/screenshots/dashboard-overview.png) shows the local
seed's actual totals and comparison. Thirteen Chromium regressions cover the
functional baseline, storage migration/failures, browser history and narrow
layouts, with off-origin requests blocked and monitored.

- [Architecture, routes and data models](docs/ARCHITECTURE.md)
- [Current functionality](docs/CURRENT_FUNCTIONALITY.md)
- [Data models, migration and deterministic seed](docs/DATA_MODEL.md)
- [Testing commands and workflow coverage](docs/TESTING.md)
- [Local/offline development and verification](docs/OFFLINE_DEVELOPMENT.md)
- [Known limitations and incomplete capabilities](docs/KNOWN_LIMITATIONS.md)
- [Repository readiness and unresolved concerns](docs/REPOSITORY_READINESS.md)
- [Licensing and asset provenance](docs/THIRD_PARTY_NOTICES.md)
- [Locked dependency license inventory](docs/DEPENDENCY_LICENSES.md)

## License and provenance

The original default branch has no project license, and this preparation preserves that status. The earlier unmerged preparation's MIT addition is removed from the proposed tree; no open-source license is added solely for evaluation eligibility. Package metadata is marked `UNLICENSED`, which does not grant redistribution rights or change dependency licenses. Dependencies retain their original licenses; keep [third-party notices](public/third-party-notices.txt) beside distributed builds. The app serves these notices locally at `/third-party-notices.txt`.

Historical commit metadata contains a personal/work contact identity, and historical binary icons have undocumented provenance. Those concerns remain in the readiness report because this preparation does not rewrite history, fabricate ownership evidence or assert official Alignerr approval. The original public repository and development history remain available at [mo-makdah-dev/newsletter-fe](https://github.com/mo-makdah-dev/newsletter-fe).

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

The repository preparation was assisted by OpenAI Codex. These are development-tool disclosures; the application itself contains no AI development, inference, training or evaluation functionality.
