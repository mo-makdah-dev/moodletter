# Local and offline development

## Requirements

Use Node.js 24.11.0 (the `.nvmrc` version), npm and a local Chromium browser. The package engine also permits Node 20.19+ in the 20.x line or Node 22.12+. The documented verification uses Node 24.11.0; every permitted version has not been tested. Four CPU cores and 16 GB RAM are sufficient target resources; no artificial workload or large dataset is included.

No Docker, GPU, audio, external accounts, API keys, production services or database servers are needed. The application is static browser code with localStorage.

## Provision before an isolated session

```sh
npm ci --no-audit --no-fund
npx playwright install chromium
npm run notices
npm run check
npm run lint
npm run build
npm test
```

Use Ubuntu 24.04 for the pinned Playwright version and provision Chromium's system libraries in the image/setup phase, for example with `npx playwright install --with-deps chromium`. That command may need package-manager privileges and network access. Do not defer browser downloads or system library installation until an offline session. The npm mirror supplies npm packages, **not** Playwright browser binaries. A preinstalled compatible Chromium executable or the matching Playwright browser cache must be staged separately. Ubuntu 26.04 is not supported by this pinned Playwright release; if the actual session image differs, its browser provisioning needs separate verification.

Use the committed npm lockfile; the old Yarn lockfile was replaced to keep one reproducible dependency resolution. Optional native packages differ across operating systems. Install on the target Linux machine; do not copy Windows `node_modules` to Linux. The npm lock includes Linux native-platform package records.

## Running locally

```sh
npm run dev -- --host 127.0.0.1 --port 5173 --strictPort
```

Open `http://127.0.0.1:5173`. For production output:

```sh
npm run build
npm run preview -- --host 127.0.0.1 --port 4173 --strictPort
```

Open `http://127.0.0.1:4173`. Browser data is separate between these ports. Keep the chosen origin constant when testing persistence. Vite preview provides local history fallback. Other static servers must also serve `index.html` for `/recipients`, `/campaigns` and `/view/...` routes.

## Runtime without internet

With dependencies, notices and browser binaries already provisioned, all application screens and simulated workflows work with loopback access only. No hosted fonts or assets need a warm internet cache. The Playwright suite starts a production preview, aborts all off-origin requests, records attempted external requests, and asserts that none were attempted in the covered workflows. This models loss of external connectivity while preserving the local server; `context.setOffline(true)` would also disable the loopback server and is not the intended environment.

There is no service worker. The app needs its running local HTTP server; it is not a standalone PWA capable of reloading after that server stops. `npm ci --offline` additionally requires a fully prepopulated npm cache; it is not promised for an empty cache. If an npm mirror is available during setup, configure it in that environment without committing registry credentials.

## Configuration and synthetic data

No `.env` file is required. `.env.example` documents the single optional setting. By default external CTA navigation is suppressed while local clicks are recorded. `VITE_ALLOW_EXTERNAL_LINKS=true` is an explicit opt-in for connected use; restart the dev server or rebuild after changing it. Leave it false/unset for isolated sessions. Vite variables are public bundle content, so never put credentials there.

Start with an empty browser profile and enter synthetic recipients such as `Alex Example <alex@example.com>`. No seed import or backend is necessary. A local CTA such as `/campaigns` can be used without outbound navigation. Resetting the demo means clearing only `groups-storage` and `campaigns-storage` in this origin's browser developer tools; doing so removes that browser's local data.

## Checks

| Command | What it checks |
| --- | --- |
| `npm run check` | TypeScript app, Vite, Playwright configuration and tests using project references |
| `npm run lint` | Existing ESLint rules plus Node tooling/test configuration |
| `npm run build` | TypeScript compilation and Vite production assets |
| `npm test` | Two Chromium workflows: recipient CRUD, builder, previews, engagement, persistence and external-request monitoring; requires an existing build |
| `npm run audit:repository` | Redacted best-effort current-tree and reachable-history credential/contact scan |
| `npm run notices` | Complete locked dependency inventory and installed-package license texts; no network |

`npm audit` is an optional **online** advisory check during preparation, not an offline session requirement. The GitHub workflow provisions Ubuntu, dependencies and Chromium online, then runs the same browser isolation checks. It is not an official Alignerr runner.
