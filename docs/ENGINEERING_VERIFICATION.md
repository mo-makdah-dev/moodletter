# Engineering verification and maintenance record

Review date: 2026-12-14. This record distinguishes observed results, retained failures and unresolved technical/provenance limits.

Current development and verification target Node.js **22.24.0 LTS** from
`.nvmrc`. The root and web engines declare `>=22.13.0 <23`. Earlier results
below are retained as historical evidence, not current runtime setup guidance.

## Node.js 22 runtime verification

Baseline: `b46a6c66f993e8a454f084b85bfdb031766459b8`.
The current pin is Node.js **22.24.0 LTS**, with bundled npm **10.9.9**.
Both project package engines target `>=22.13.0 <23`, covering the existing
locked tooling. CI selects `.nvmrc` and checks the actual version before
installation. The Windows verification uses the official portable Node
distribution, checked against its published SHA-256.

| Node 22 local verification | Observed result |
| --- | --- |
| Clean locked installation | PASS using npm 10.9.9 |
| TypeScript, lint, notices and production build | PASS |
| Existing browser suite | PASS — all 13 tests, 46.3 seconds, no retries/assertion changes |
| Root development startup | PASS — HTTP 200 and MoodLetter title |
| Synthetic data and themes | PASS — original seed counts, four themes and twelve palettes |
| Offline runtime | PASS — zero external requests and browser page errors in covered workflows |
| Source and attribution preservation | Application/tests, dependency versions/integrities, MIT license, all dependency notices and AI disclosures unchanged |

The planned backend ORM is Prisma, replacing the earlier proposal in current
documentation. NestJS, PostgreSQL, the custom PostgreSQL-backed scheduler and
delivery engine, independent TypeScript workers and local simulated delivery
remain planned only. No ORM package, schema, migration, scheduler, worker or
additional product functionality is introduced.

The final main CI and independently extracted source ZIP are verified under
the same exact Node pin and recorded at handoff and in the export manifest.
Current maintenance is pushed directly to main and the source ZIP is refreshed.

## Historical scope of the workspace change

The baseline is `a0e1aab75e9e36475e8de15f5bd5ccc598859b2c`, whose [Ubuntu workflow](https://github.com/mo-makdah-dev/moodletter/actions/runs/49430667882) passed all steps and all 13 browser tests.

The repository is renamed MoodLetter and its web application moves to `apps/web`. Root npm workspace commands, TypeScript/ESLint projects, Vite environment handling, host output paths, notice generation and documentation follow that move. Application modules and all 13 tests retain their behavior and assertions. The browser document title follows the project name. No backend or new product feature is implemented.

The confirmed planned direction is NestJS/TypeScript, PostgreSQL/Prisma and a custom PostgreSQL-backed scheduling/delivery engine with independent TypeScript workers and local simulated delivery. These components are documented only; no service, dependency, schema, migration, worker or empty backend package is added.

## Verification procedure

From a clean installation, run:

```sh
npm ci
npm run check
npm run lint
npm run audit:repository
npm run notices
npm run build
npx playwright install chromium
npm test
```

Also start the root development command, check HTTP/rendered functionality, and exercise all four themes and twelve palette choices with external requests blocked. The deterministic seed contains two groups, four unique fictional recipients, three campaigns and six synthetic events. Existing workflow tests verify the stored counts, lifecycle, persistence, migration, errors, mobile layouts and absence of attempted external egress/page errors.

The historical workspace-specific results are recorded with that change's review and source-package manifest. Subsequent maintenance is committed directly to main, with a refreshed source ZIP after each repository update. A check is called successful only after its actual process completes successfully. The final merged commit and workflow are recorded at handoff; the report cannot embed its own commit hash without another documentation-only revision.

Historical local workspace results before the Node 22 pin (Node.js 24.11.0, Windows):

| Check | Result |
| --- | --- |
| Clean locked installation | PASS — 331 packages, including the workspace link |
| TypeScript, ESLint and production build | PASS |
| Third-party notices | PASS — all 265 installed-package notices retained, including original bundled dependency records |
| Current-source privacy/credential audit | No findings within the heuristic scan's scope |
| Existing browser suite | PASS — 13/13 in 30.8 seconds; previous workspace run also passed 13/13 |
| Root development startup | PASS — HTTP 200 and MoodLetter document title |
| Synthetic data | PASS — two groups, four unique recipients, three campaigns, six events |
| Themes/palettes and offline runtime | PASS — four themes, twelve palettes, zero external requests/page errors |
| Application/test preservation | PASS — all 44 application/test files have identical content after relocation/rename |

The workspace lockfile retains the original bundled WASM dependency metadata
needed by the license inventory. All pre-existing dependency versions, registry
tarball locations and integrity hashes are unchanged. No legitimate upstream
license text is removed or rewritten.

## Retained regression evidence

- [Original failed workflow](https://github.com/mo-makdah-dev/moodletter/actions/runs/49419166918): the history/palette test observed the destination URL before React replaced the previous editor. A subsequent click targeted its detached Back button.
- [Correction](https://github.com/mo-makdah-dev/moodletter/pull/2): wait for the destination **Choose Your Mood** heading. Content/theme/color/persistence assertions remain; no retries or timeout increases were added. Ten consecutive executions and later complete suites passed.
- Before the workspace move, the root suite passed 13/13 in 54.6 seconds; a dev startup returned HTTP 200 with all themes/palettes and zero egress/page errors.
- The corresponding separate source extraction initially passed 11 tests and timed out in two restored Chromium context/page operations. Its unchanged full rerun passed 13/13 in 25.5 seconds. The exact environment cause was not established; failures were not relabelled successful and their traces were retained locally.
- One earlier Windows clean install encountered a native-module lock from a temporary dev server. Stopping that exact server allowed installation to succeed.
- npm emits an existing ESLint 9.35.0 deprecation notice. This record does not describe dependency modernization as completed work.

## Privacy, assets and history

The current fixtures use reserved example domains and synthetic names/content. No real email transport or production credentials are required. The redacted heuristic audit covers current tracked/untracked nonignored files and reachable Git objects/messages/contact metadata. It is not proof of absence of every secret or of asset ownership.

Authentic history includes the original 2025 commits, author/committer contact metadata and old `public/icon.png` / `public/icon.ico` objects. Their redistribution rights remain unverified. They are not current application assets. The current geometric SVG and application screenshots are locally authored/captured; screenshots use fictional data. Required public copyright contacts in dependency notices are retained. Repository control does not establish title to third-party or employer/client material; no such ownership claim was found in the reviewed source.

Original commits and AI-tool disclosures remain. No force-push, history rewrite or ownership declaration is part of maintenance. See [asset provenance](THIRD_PARTY_NOTICES.md).

## Clean source distribution

Generate the source ZIP from the exact verified final main commit:

```sh
node -e "require('node:fs').mkdirSync('.verification/exports',{recursive:true})"
git archive --format=zip --prefix=MoodLetter/ --output=.verification/exports/MoodLetter-source.zip main
```

Check entries against the tracked tree after the repository-only `.gitattributes` export exclusions. Exclude agent instructions/skills, workflow automation, Git history, local environment/IDE files, credentials, personal browser records, old favicon objects, node_modules, build/test output and temporary files. Preserve the root lockfile, workspace source/configuration, local assets, tests, documentation and legal notices. Record the source commit and SHA-256 in an external manifest.

Extract separately, then repeat installation, TypeScript, lint, production build and all 13 browser tests. The source application does not require Git; the history-audit command needs the original checkout. A clean current-source export excludes historical metadata/assets but does not establish permissions to redistribute the full historical repository.

## Licensing and architecture alignment

Baseline: `4664c42ca125f3f901b5e1278d6bf4badc2c79c3`.
The owner explicitly authorized MIT for the current original source/assets,
confirmed the necessary rights and approved the copyright notice
`2026 mo-makdah-dev`. Third-party legal texts and historical PNG/ICO assets
are not relicensed. Historical asset provenance remains unverified; those
objects and Git contact metadata stay outside the current-source ZIP.

The current confirmed custom PostgreSQL-backed scheduling/delivery
engine direction uses NestJS/TypeScript, PostgreSQL/Prisma, independent
TypeScript workers and local simulated delivery. Architecture documentation
records the unresolved problems and possible future verification properties,
including the distinction between controlled database recording and external
email delivery. No backend, additional frontend/product feature, schema,
migration, entity, worker, endpoint, queue, scaffold or future test is implemented.

The independent baseline suite passed 13/13 in 24.3 seconds after a clean
331-package installation; TypeScript, lint, notices, build and the redacted
repository audit passed. Post-change results, final merged CI and the fresh
source-archive verification are recorded with the maintenance PR and final
artifact manifest. Source/tests and dependency versions remain unchanged.

Observed post-change local results: clean locked installation (331 packages), TypeScript, lint, complete third-party notices (265 packages), production build and all 13 existing browser tests PASS (24.4 seconds). Root development startup returned HTTP 200; the MoodLetter title, exact synthetic seed, all four themes/twelve palettes and zero external requests/page errors were verified. The current-file, historical-text and commit-message portions of the redacted audit have no findings; historical binary/contact findings remain subject to the limits above. Application/test files and all dependency versions/integrity hashes are unchanged. All upstream notice bodies and the AI development disclosures were compared with the baseline and are unchanged.

## Source distribution safety review

The current source and normal local/published branch history were scanned offline
with checksum-verified Gitleaks 8.30.1, default rules, full redaction and no inline
allow-comment exceptions: zero credential findings in both scans. This checks
credential signatures independently of active/expired status; it does not contact
production accounts or prove absence of every possible secret.

The reviewed tracked tree has no private environment files, logs, databases,
private keys, agent instruction files or skills. The sole environment example
contains the public boolean `VITE_ALLOW_EXTERNAL_LINKS=false`. Configuration
uses local browser storage and static-host fallbacks; no production account or
live API is required. The four demonstration recipients and all campaigns/events
are explicitly synthetic. One intentionally fictitious URL-userinfo fixture is
disclosed in [TESTING.md](TESTING.md#synthetic-url-credential-fixture).

All five screenshots were visually inspected: only synthetic application data
is visible, with no account/browser chrome. PNG text/EXIF metadata is absent.
Required public copyright/author credits remain intact and are distinguished
from private contact records. No customer records or employer/service-account
configuration were found in the reviewed source; scanners cannot establish
ownership, so the prior owner rights confirmation and historical asset limits
remain relevant.

Source archives honor `.gitattributes`: GitHub CI remains in the repository,
while workflow automation and agent configuration are omitted from the upload
package. Logs, local files and Git history remain outside the package. Each fresh
archive is checked for forbidden paths, scanned again and independently built/
tested under the pinned Node 22 runtime. Known tool findings are reviewed; any
new upload warning still needs review before the upload is accepted. This record
is engineering evidence, not an external validator's acceptance result.
