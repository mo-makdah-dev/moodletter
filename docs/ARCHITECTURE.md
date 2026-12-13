# Application architecture

MoodLetter is a client-only single-page application. Vite compiles React and TypeScript; Tailwind generates local CSS. There is no backend, network data layer, authentication, email transport, PostgreSQL or Redis requirement.

## Rendering and routes

`src/main.tsx` creates a React StrictMode root and configures React Modal's application element. `App` renders `AppRouter`, which uses browser-history routes:

| Route | Responsibility |
| --- | --- |
| `/` | Select one of four themes; compose and preview a newsletter; save a simulated campaign |
| `/recipients` | Create, rename and delete groups; add and remove recipients |
| `/campaigns` | Campaign history, per-recipient preview links, aggregate analytics and top leads |
| `/view/:id` | Resolve a **recipient-link ID**, display its campaign and record opened/clicked booleans |
| unmatched | Local 404 page |

Builder, recipients and campaigns share `Layout`, `Navbar` and `SectionsBar`. Recipient previews have no navigation layout. Static hosting must fall back to `index.html` for unknown routes; the existing Vercel/Azure configuration provides host-specific routing. Neither host is needed for local execution.

## State flow and persistence

Group forms call actions in `useGroupsStore`. The builder hook holds the unsaved draft and selected groups in React state. Its Send action creates a campaign and one recipient link for each user in each selected group, saves it immediately, then waits one second before navigating to campaigns. No mail is sent.

`useCampaignsStore` updates opened and CTA-clicked booleans. Analytics derive counts, percentages and top-ten lead rankings from those records. Repeated opens/clicks do not increment an event counter. Both stores use Zustand `persist` with JSON in localStorage:

| Key | Payload |
| --- | --- |
| `groups-storage` | Zustand envelope containing `state.groups` and persistence version |
| `campaigns-storage` | Zustand envelope containing `state.campaigns` and persistence version |

Storage belongs to the browser profile and origin (scheme, host and port). A recipient link resolves only where that campaign's storage is present. There is no server-side sharing or synchronization. Unsaved draft state is lost on reload. Tests export and restore browser storage into a fresh context to check JSON rehydration.

## Data models

Actual interfaces are in `src/zustand/types.ts` and theme configuration in `src/pages/BuildPage/logic/types.ts`.

| Model | Fields |
| --- | --- |
| `User` | `id`, `name`, `email` |
| `Group` | `id`, `name`, `description`, `users: User[]` |
| `UserLink` | `id`, `groupId`, `userId`, `userEmail`, `opened`, `ctaClicked` |
| `EmailContent` | `title`, plain-text `content`, `actionUrl`, `actionLabel` |
| `EmailTheme` | `mainColor`, `secondaryColor`, `textColor`, `icon: ReactNode` |
| `Campaign` | `id`, ISO `createdAt`, `chosenTheme`, `email`, `theme`, `links: UserLink[]` |

UUIDs are generated locally. Campaigns snapshot content, colors and recipient email addresses. Names are looked up from current groups, so deleted recipients appear as “Deleted User”. `icon` is a legacy ReactNode field that is not a reliable JSON data model; preview rendering reconstructs icons from `chosenTheme`, so existing data remains readable without migrating the store.

## Local isolation boundary

Application dependencies and icon components are bundled locally. Fonts use the system stack. No automatic fetch, remote image, CDN, analytics, authentication or SMTP service is configured. External CTA navigation is disabled unless explicitly enabled through `VITE_ALLOW_EXTERNAL_LINKS=true`; local HTTP(S) destinations remain usable. Local click bookkeeping still runs when outbound navigation is disabled. This is a preview guard, not a security boundary for arbitrary user-authored content.

## Repository layout

```text
src/components/       Shared navigation, newsletter template and UI pieces
src/navigation/       Browser router
src/pages/            Builder, recipients, campaigns, recipient preview and 404
src/zustand/          Types and persisted stores
src/utils/            Date formatting and engagement aggregation
public/               Original favicon and distributable dependency notices
tests/                Synthetic Playwright workflows
scripts/              Redacted repository audit and license-notice generation
docs/                 Current behavior, setup, limitations and readiness evidence
.github/workflows/    Linux verification
```
