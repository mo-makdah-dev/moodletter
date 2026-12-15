# Application architecture

MoodLetter is a newsletter management platform being developed toward a full-stack architecture with a planned focus on reliable campaign scheduling and locally simulated delivery processing. The implemented web application uses React/TypeScript and browser-local Zustand persistence. There is currently no backend, database, authentication, email transport or AI product feature. Vite bundles runtime code and Tailwind CSS locally.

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

The deterministic seed lives in `apps/web/src/data/synthetic.ts`. Loading it is an explicit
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
apps/web/src/pages/          Existing editor, recipients, campaigns, details and previews
apps/web/src/components/     Shared rendering, navigation and explicit demo-loading UI
apps/web/src/zustand/        Persisted models, lifecycle actions and storage diagnostics
apps/web/src/data/           Deterministic fictional dataset
apps/web/src/utils/          Analytics, validation, dates and lead aggregation
apps/web/public/             Original local SVG favicon and third-party notices
scripts/            Redacted repository audit and dependency notice generation
tests/              Playwright end-to-end and offline regression workflows
docs/               Implemented behavior, models, limitations and verification
.github/workflows/  Ubuntu 24.04 verification with complete Git history
```

## Workspace and planned architecture

The root package is `moodletter` and declares `apps/*` and `packages/*` as npm workspace locations.
The implemented `@moodletter/web` package lives in `apps/web`; root scripts
delegate dev/build/preview to it. Root TypeScript checks cover the web/Vite
projects and the root Playwright tests. ESLint retains browser and Node rules.
Vite resolves `@` to web source and reads optional environment files from the
repository root. Build output stays in `apps/web/dist`.

This layout leaves room for an implemented `apps/api` and genuinely shared
packages later. Neither exists yet. Browser-state types remain with the web
application because no cross-application contract has been implemented.

| Area | Implemented | Planned |
| --- | --- | --- |
| Frontend | React, TypeScript, Vite, Tailwind CSS, Zustand, React Router | Continue as the web workspace |
| Persistence | Origin-scoped localStorage and browser migration | PostgreSQL with TypeORM |
| Backend | None; local campaign simulation only | NestJS with TypeScript |
| Scheduling and delivery | None | Custom PostgreSQL-backed engine, independent TypeScript workers and local simulation |
| Verification | Playwright, TypeScript, ESLint, Ubuntu CI | Maintain automated application verification |

No API contracts, database schemas/migrations, workers, queues, authentication,
multi-user system, scheduling or email infrastructure are implemented. The plan
describes architectural direction, not completed services. Current page/store/
storage boundaries remain frontend code, with storage isolated in
`apps/web/src/zustand/storage.ts`.

The root lockfile is authoritative. Run `npm ci` at the root before invoking
workspace commands. No database, worker service, Docker or external API is required.

## Unresolved scheduling and delivery problems

The confirmed future direction uses NestJS, PostgreSQL and TypeORM with a
custom PostgreSQL-backed scheduling/delivery engine and independent TypeScript
worker processes. All delivery processing targets a local simulation. These
components do not exist in the current application, and no new runtime
dependency is introduced by this documentation.

The following diagram distinguishes working browser behavior from conceptual
future components. Dotted arrows describe planned integration only.

```mermaid
flowchart LR
  Web["Web application - implemented"] --> Storage["Browser localStorage - implemented"]
  Web -. planned .-> API["NestJS backend - planned"]
  API -. planned .-> DB["PostgreSQL / TypeORM - planned"]
  Workers["Independent TypeScript workers - planned"] -. planned .-> DB
  Workers -. planned .-> Simulation["Local delivery simulation - planned"]
```

| Unresolved problem | Future design question |
| --- | --- |
| Transactional job creation | How should campaign changes and creation of their jobs remain consistent across transaction failure? |
| Concurrent worker coordination | How should independent workers cooperate without conflicting ownership? |
| Atomic job claiming | What constitutes an indivisible claim, and when does it become valid? |
| Leases and expired-lease recovery | How should ownership expire and recovery interact with a stalled or returning worker? |
| Idempotent delivery recording | What identifies one logical simulated delivery across repeated execution? |
| Duplicate prevention | How should repeat work avoid duplicate persisted simulated outcomes? |
| Retry policies | Which failures should retry, and what termination rules apply? |
| Transient and permanent failures | How should simulated outcomes be classified and recorded consistently? |
| Cancellation, pause and resume | Where are the applicable state-transition boundaries, including already running work? |
| Coordinated delivery rate limits | How should multiple workers respect a shared limit? |
| Crash recovery | How should interrupted jobs regain progress without permanent loss? |
| Delivery-state consistency | How should job, delivery and campaign states remain mutually consistent? |
| Progress reconciliation | How should displayed campaign progress agree with persisted outcomes? |
| Event aggregation | How should derived statistics account for repeated processing and stored events? |

These are open engineering problems, not completed capabilities or a selected
implementation. No database schema, TypeORM entity, SQL locking algorithm,
lease duration, retry formula, worker protocol, API contract, benchmark or
supported throughput is chosen here. No future backend test or failure-injection
infrastructure is implemented.

### Recording semantics and delivery boundary

Exactly-once recording of simulated deliveries within a controlled database
system is a distinct property from exactly-once delivery through an external
email provider. A future database design may aim to record one logical simulated
outcome despite repeat execution; that property must be demonstrated and is
not currently provided by an implemented backend. It must not be described as
a guarantee about external email delivery.

The backend plan uses local simulated delivery. Real SMTP/provider integration
and actual mass-email transmission are outside this direction and this
maintenance task. Existing browser previews/events remain local simulations.

### Future verification properties

When a backend exists, relevant properties to specify and verify include:

- Concurrent workers do not claim the same active job.
- Expired jobs/claims can be recovered.
- Worker termination does not permanently lose jobs.
- Repeated execution does not duplicate simulated delivery records.
- Permanent failures do not retry indefinitely.
- Campaign cancellation prevents new claims after the applicable state transition;
  the treatment of already running work remains a design question.
- Campaign statistics reconcile with persisted delivery outcomes.

These are future verification considerations, not existing tests or recorded
results. Their eventual definitions and test scenarios depend on the future
design. No performance numbers or failure-recovery guarantees are claimed.
