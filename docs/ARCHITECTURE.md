# Application architecture

MoodLetter is a functional frontend-based newsletter platform intended for future
full-stack development. Its implemented application is client-only React/TypeScript.
The preparation extends its original builder, templates, routes, and Zustand
stores. There is no backend, database, authentication, email transport, or AI
product feature. Vite bundles all runtime code and Tailwind CSS locally.

## Routes

| Route | Responsibility |
| --- | --- |
| `/` | Four-theme picker, existing plain-text newsletter editor and live preview |
| `/?campaign=<id>` | Reopen and edit a saved draft or simulated campaign |
| `/recipients` | Group CRUD, recipient CRUD, membership assignment and search |
| `/campaigns` | Data-derived dashboard, campaign lifecycle, filters and comparison |
| `/campaigns/:id` | Details, content preview and explicitly synthetic event log |
| `/view/:id` | Recipient-link preview recording unique local open/click events |
| unmatched | Local 404 page |

Shared application pages use `Layout` and `Navbar`. Recipient-link previews
render separately with a local-simulation banner. Hosting must fall back to
`index.html` for browser-history routes; Vite and the existing Vercel/Azure
configurations do so. Those production services are not needed locally.

## State and persistence

`useNewsLetterBuilder` retains the existing React-state editing architecture.
**Save Draft** persists incomplete composition with a required title. **Send**
validates complete fields and snapshots the current unique email audience into
a local simulated campaign. It never contacts an email service. Editing a
simulated campaign preserves its audience and engagement; duplicating creates
a draft with no engagement so a new version can be simulated separately.

`useGroupsStore` retains groups with embedded member records. Membership is
scoped to a group; selecting an existing member copies its identity into that
group with a new membership ID. Email addresses are normalized, duplicates within a group are rejected,
and delivery deduplicates addresses across selected groups. Recipient names
and emails are snapshotted for sent simulations.

Both stores use Zustand `persist` with the original `groups-storage` and
`campaigns-storage` keys. Campaign version 1 migrates original version-0 records,
removes the serialized React icon, and labels old tracking as legacy simulation.
Stored collections receive structural checks. Invalid stored values are kept
intact and writes to their key are blocked for the page lifetime. Storage
unavailability/quota errors show a persistent warning; in-memory changes are not
claimed as successfully persisted. See [DATA_MODEL.md](DATA_MODEL.md).

The deterministic seed lives in `src/data/synthetic.ts`. Loading it is an explicit
UI action, with replacement confirmation when data already exists. It uses
reserved example domains and labels its event source `demo-seed`. It never
silently replaces an existing browser profile.

## Analytics and isolation

Statistics derive from campaign/link data. Both open and click rates use
simulated recipient count as denominator. A click implies an open. Unique
open/click flags are accompanied by source-labelled events; repeated actions
do not inflate unique engagement. Campaign comparison uses the same metric
helper. Top leads exclude recipients with no interaction.

Assets, fonts and dependencies are local. No automatic remote requests,
tracking pixels, APIs, SMTP, or hosted authentication exist. External CTA
navigation is disabled by default. Explicit connected-mode opt-in remains
available; leave it disabled for isolated sessions.

CTA validation and rendering use the same URL resolver. Root-relative paths and
fragments stay local; hostnames without a scheme normalize to HTTPS. Incomplete
absolute URLs, unescaped whitespace, non-HTTP(S) schemes and embedded credentials
are rejected. Changing the campaign query ID remounts its editor state so browser
history cannot carry a different campaign's palette into a saved draft.

## Folder structure

```text
src/pages/          Existing editor, recipients, campaigns, details and previews
src/components/     Shared rendering, navigation and explicit demo-loading UI
src/zustand/        Persisted models, lifecycle actions and storage diagnostics
src/data/           Deterministic fictional dataset
src/utils/          Analytics, validation, dates and lead aggregation
public/             Original local SVG favicon and third-party notices
scripts/            Redacted repository audit and dependency notice generation
tests/              Playwright end-to-end and offline regression workflows
docs/               Implemented behavior, models, limitations and verification
.github/workflows/  Ubuntu 24.04 verification with complete Git history
```

## Full-stack direction and repository structure decision

**Decision: retain the current single-application structure.** The root package
is independently installable, runnable, buildable and testable. It already has
separate application source, tests, documentation and verification scripts.
There is no implemented second application or independently consumed package.

Moving this application into `apps/web` now would require changing Vite entry
paths, TypeScript/ESLint projects, test startup, hosting and CI configuration
without providing isolation between two actual applications. The current
store types describe browser state, and some utilities depend on browser
origins or display concerns. No server contract has been selected. Moving them
into `packages/shared` would imply cross-application reuse that does not yet
exist. No empty `apps/api`, shared-package scaffold, API adapter stub or database
placeholder is created.

The current boundaries are usable for later full-stack work: page components
render the UI, Zustand stores own browser-local actions/state, and persistence
is isolated in `src/zustand/storage.ts`. These are current frontend boundaries,
not an implemented service or database layer. A later repository-layout change
can be evaluated when a real backend or shared contract supplies a concrete
reason for one; this is not a selected evaluation milestone.

| Area | Implemented now | Potential direction, not implemented or committed |
| --- | --- | --- |
| User interface | React, TypeScript, Vite, Tailwind, React Router | Retain the functional frontend while subsequent architectural decisions are made |
| State and persistence | Zustand and origin-scoped browser localStorage | Server-backed persistence would require a deliberate future design and data transition |
| Server | None; campaign delivery and events are local simulations | NestJS is a possible framework named by the owner, not a selected dependency |
| Database / ORM | None; no schemas or migrations | PostgreSQL and TypeORM are possible future choices |
| Redis | None | Optional future choice only if an actual requirement justifies it |
| Shared package | None; current TypeScript models/utilities are frontend-owned | Extract only a genuinely shared contract or utility when there is another consumer |

REST/GraphQL APIs, server authentication, multi-user behavior, WebSockets,
background queues, scheduling, server-side analytics and email infrastructure
are not implemented. These are scope boundaries, not deliberately introduced
defects or requirements being claimed as completed. No backend stack, milestone
sequence, personal motivation or evaluation proposal is chosen by this report.
