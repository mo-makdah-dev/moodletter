# Engineering verification and maintenance record

Review date: 2026-12-14. This record distinguishes observed results, retained failures and unresolved technical/provenance limits.

## Scope of the workspace change

The baseline is `a0e1aab75e9e36475e8de15f5bd5ccc598859b2c`, whose [Ubuntu workflow](https://github.com/mo-makdah-dev/moodletter/actions/runs/49430667882) passed all steps and all 13 browser tests.

The repository is renamed MoodLetter and its web application moves to `apps/web`. Root npm workspace commands, TypeScript/ESLint projects, Vite environment handling, host output paths, notice generation and documentation follow that move. Application modules and all 13 tests retain their behavior and assertions. The browser document title follows the project name. No backend or new product feature is implemented.

The planned stack is NestJS/TypeScript, PostgreSQL/TypeORM and Redis/BullMQ. Those components are documented only; no service, dependency, schema, migration, worker or empty backend package is added.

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

The workspace-specific execution results are recorded with the change's pull request and final source-package manifest. A check is called successful only after its actual process completes successfully. The final merged commit and workflow are recorded at handoff; the report cannot embed its own commit hash without another documentation-only revision.

Observed local workspace results (Node.js 24.11.0, Windows):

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

Check entries against the tracked tree and exclude Git history, local environment/IDE files, credentials, personal browser records, old favicon objects, node_modules, build/test output and temporary files. Preserve the root lockfile, workspace source/configuration, local assets, tests, documentation and legal notices. Record the source commit and SHA-256 in an external manifest.

Extract separately, then repeat installation, TypeScript, lint, production build and all 13 browser tests. The source application does not require Git; the history-audit command needs the original checkout. A clean current-source export excludes historical metadata/assets but does not establish permissions to redistribute the full historical repository.
