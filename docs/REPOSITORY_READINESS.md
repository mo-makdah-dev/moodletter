# MoodLetter — final repository readiness

Review date: 2026-12-14. This is an engineering verification against the supplied
RCS V2 requirements, not official Alignerr approval or a Meridian submission.

## Merged baseline and scope

Preparation PR #1 was merged into `main` at
`9302a84b74e162c5e23f9e5b43c7b88041da9cac`. The original application and the
12 original commits ending at `c99dcb7378a143a7640bd1ec181489a8761b94d9`
remain in its ancestry. Visibility remains public and package licensing remains
`UNLICENSED`; no open-source license is added for eligibility.

This final pass changes a browser-test synchronization point and readiness
records only. There are no changes to product source, dependencies, application
architecture, data models, editor features, analytics, delivery or scheduling.
Final correction branch: `codex/final-readiness-check`. Its merge and default-
branch CI evidence will be recorded after execution.

## Failed post-merge CI: actual cause and correction

[Run 49419166918](https://github.com/mo-makdah-dev/newsletter-fe/actions/runs/49419166918)
passed installation, TypeScript, lint and build, then failed 1 of 13 browser tests.
The history/palette regression observed the new `/` URL before React finished
replacing the previous campaign editor. Its immediate `count()` branch found
that old editor's Back to Theme Selection button; the following click then waited
on a button that had been detached by the route transition.

The correction waits for the destination's **Choose Your Mood** heading before
selecting Urgent. All saved-title, restored-theme, persisted-color and missing-
campaign assertions remain. No test is disabled, no assertion weakened, no retry
added and no timeout increased. The application itself is unchanged.

## Verification ledger

Executed locally on Windows, Node 24.11.0:

| Check | Observed result |
| --- | --- |
| Clean locked installation | PASS — `npm ci --no-audit --no-fund`, 330 packages |
| TypeScript | PASS — `npm run check` |
| Lint | PASS — `npm run lint`, no lint warnings/errors |
| Required third-party notices | PASS — `npm run notices`, installed-package notices and lockfile inventory preserved |
| Production build | PASS — `npm run build` |
| Development startup | PASS — local HTTP 200, rendered editor, all four themes and twelve palette choices; no egress/page errors |
| Previously failing regression | PASS — 10 consecutive executions using `--repeat-each=10`, no retries |
| Existing browser suite | PASS — all 13 tests, 41.6 seconds, normal process exit |
| Functional workflows | PASS — campaign/draft lifecycle, previews, recipient/group CRUD and assignment, analytics, migration and storage-failure reporting |
| Persistence | PASS — refresh, saved draft restoration and fresh-context storage restoration |
| Runtime without internet | PASS — browser workflows abort off-origin traffic and assert zero attempted egress/uncaught page errors |
| Synthetic data / email safety | PASS — deterministic example-domain fixtures; no email transport or production-service code |
| Prohibited functionality | PASS — source review found newsletter UI/local simulation, no listed prohibited application functionality |
| Current-tree privacy/credentials | PASS within stated scan limits — no private recipient/contact records, production secrets or credential-pattern findings |
| Authentic history | PASS — original-head ancestry and Git object integrity; no rewrite or force-push |
| Current product/dependency changes | None — diff of `src/`, `package.json` and `package-lock.json` against merged baseline is empty |
| Linux / final main CI | Pending the final correction PR and post-merge run; actual outcomes recorded below |

One clean-install attempt encountered a Windows native-module file lock from
the temporary dev server left by earlier work. Stopping that exact server allowed
the clean installation to pass. npm still emits the existing ESLint 9.35.0
deprecation notice. Neither this setup failure nor the failed post-merge run is
counted as a successful verification.

## Current source and historical findings

Current application fixtures are fictional. The current favicon is the original
geometric SVG authored during preparation; screenshots were captured from this
application with fictional data. Required npm copyright and license attribution
is retained, including public third-party copyright names/contacts. These are
legal attribution, not private recipient records or confidential configuration.

Original Git history still contains author/committer contact metadata and two
old favicon objects, `public/icon.png` and `public/icon.ico`. Their historical
redistribution provenance has not been established. Values of historical contact
metadata are not printed. Counts in the heuristic audit include service identities
and must not be interpreted as a count of private people. The original history
is preserved; this review does not invent asset ownership or clear those old
objects for redistribution.

There is no detected ownership/credential issue in the current source files
changed or intended for the source-only package. Historical findings are separate
from this minimal CI correction; they are not newly introduced content. If the
submission process transfers full Git history, historical favicon rights still
require owner confirmation. No employer/client ownership claim was found in the
reviewed source; a contact domain alone is not evidence of such a claim.

## Source-only export and submission boundary

A source-only package can be generated from the final verified `main`:

```sh
node -e "require('node:fs').mkdirSync('.verification/exports',{recursive:true})"
git archive --format=zip --prefix=MoodLetter/ --output=.verification/exports/MoodLetter-source.zip main
```

This packages only the tracked current tree: no `.git` directory, commit
messages, author metadata, old favicon objects, local browser data, private `.env`,
node_modules, build output, test artifacts or local verification logs. It retains
the application, tests, lockfile, original local SVG, synthetic fixtures,
documentation and required third-party notices. Export integrity and contents
will be checked after the final main merge. The original repository is untouched.
The Git-history audit command requires the original checkout; application build,
type checks, lint and browser tests do not require Git history.

No accessible current instruction established whether Meridian accepts a
history-free source ZIP or requires a Git repository import. The archive is a
clean technical handoff option, not a claim of submission-format acceptance.
Confirm the actual intake format before using it. If Git history is mandatory,
the historical favicon rights question remains; source-export preparation does
not fabricate those permissions or modify the original development history.

## Compliance classification

| Requirement | Status | Scope |
| --- | --- | --- |
| Functional starting application | PASS | Existing workflows verified; no additional development |
| Stack, architecture and future project preserved | PASS | Product/dependency source unchanged in this final pass |
| Installation, types, lint and build | PASS | Executed checks above |
| All 13 browser tests | PASS | Local execution; final Linux/main evidence below |
| Offline runtime, synthetic data and no real email | PASS | Covered workflows; provisioning dependencies/browser remains a setup step |
| No prohibited product functionality | PASS | Source review; AI coding-tool disclosure remains accurate |
| Current source assets and third-party notices | PASS | Original current assets and required dependency notices retained |
| Private data / credentials in intended source package | PASS within audit limits | No detected private records or secrets; required public legal attribution preserved |
| Original development history | PASS | Preserved without rewriting, force-push or unrelated branch deletion |
| Historical favicon redistribution rights | UNVERIFIED | Relevant if full history is transferred; owner evidence needed then |
| Source-only submission format | UNVERIFIED | No official intake-format instruction available; do not assume acceptance |
| Actual RCS image and official approval | UNVERIFIED | No access to official isolated runner or Meridian acceptance decision |
| Backend, PostgreSQL, Redis, SMTP, Docker, GPU, audio | NOT APPLICABLE | Not required by this application |

## Final merged verification

Pending execution of the final correction PR, its post-merge workflow and the
source-export integrity check. No pending or unexecuted check is counted as passed.

[Architecture](ARCHITECTURE.md), [functionality](CURRENT_FUNCTIONALITY.md),
[data model](DATA_MODEL.md), [testing](TESTING.md),
[offline setup](OFFLINE_DEVELOPMENT.md), [actual limitations](KNOWN_LIMITATIONS.md)
and [third-party notices](THIRD_PARTY_NOTICES.md) describe the unchanged application.
