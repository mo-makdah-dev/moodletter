# Local and offline development

## Provisioning

Run all commands from the workspace root; the frontend lives in `apps/web`.

Use Node.js 22.24.0 LTS (the exact `.nvmrc` pin) and its bundled npm. Both
workspace package engines require Node 22 (`>=22.13.0 <23`); this floor covers
the existing locked tooling. Ubuntu CI verifies the exact pin before installation.
On nvm-windows use `nvm install 22.24.0` then `nvm use 22.24.0`; other nvm
installations can use `nvm install` then `nvm use` at the root. The application
needs no Docker, GPU, audio, database, worker service, SMTP, account, or production data.

Before entering an isolated session, use the available npm registry/mirror:

```sh
npm ci --no-audit --no-fund
npx playwright install --with-deps chromium
npm run notices
npm run check
npm run lint
npm run build
npm test
```

On Windows use `npx playwright install chromium`; system libraries are a Linux
provisioning concern. The committed workflow uses Ubuntu 24.04. Playwright 1.58.2
needs compatible browser binaries and OS libraries staged beforehand; npm mirrors
alone do not provide them. Other development images need compatible browser provisioning.
Install dependencies separately on each operating system. Optional native package records for
Linux are present in the lockfile. An empty npm cache cannot install fully offline.

## Run the application

```sh
npm run dev -- --host 127.0.0.1 --port 5173 --strictPort
```

Open `http://127.0.0.1:5173`. To run production output:

```sh
npm run build
npm run preview -- --host 127.0.0.1 --port 4173 --strictPort
```

Open `http://127.0.0.1:4173`. Keep the origin constant for browser persistence;
these two ports have different storage. Keep the local server running: there
is no service worker or standalone file:// mode. No remote runtime services,
hosted assets/fonts, authentication or email providers are needed.

## Synthetic starting data

Open Campaigns and choose **Load synthetic demo**. The same fixed dataset is
recreated each time, after confirmation if replacing browser data. See
[DATA_MODEL.md](DATA_MODEL.md) for counts, statuses and event provenance.
Alternatively start empty and enter fictional recipients on reserved example
domains. Save Draft before leaving the editor. Real emails are never sent.

## Configuration and egress verification

No .env file is required. Vite reads optional environment files from the repository root. Leave `VITE_ALLOW_EXTERNAL_LINKS` unset/false for
isolated sessions. The existing connected-mode opt-in is documented in
`.env.example`; changing it needs a restart/rebuild. Never put secrets in public
Vite variables. Local CTA routes remain usable with no external traffic.

Browser tests run a loopback preview, block every off-origin request, monitor
attempted requests, and require zero unexpected attempts or browser page errors.
`context.setOffline(true)` would block the local server too, so it is not used.
These checks demonstrate covered runtime workflows under blocked external egress;
they cover the tested application workflows, not every possible browser or configuration.

Browser storage tools can back up or explicitly clear `groups-storage` and
`campaigns-storage`. Corrupt values remain intact until recovered/cleared and
the page reloaded. The test suite uses clean temporary browser contexts and
does not touch the user's personal browser profile.
