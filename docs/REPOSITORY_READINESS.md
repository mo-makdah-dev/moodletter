# RCS V2 repository preparation review

Review date: 2026-12-14. This report addresses the requirements supplied by the
user. It is an engineering review, not Alignerr approval or a Meridian submission.

## Repository and authentic history

Repository: https://github.com/mo-makdah-dev/newsletter-fe

Default branch: `main`. Preparation branch: `codex/alignerr-repository-preparation`.
Original baseline: `c99dcb7378a143a7640bd1ec181489a8761b94d9`, with 12 authentic
original commits from September 2025. Prior preparation commits are preserved.
This pass extends the existing application and PR #1; no original commit is
rewritten, backdated, squashed or force-pushed. Repository visibility remains
public. No open-source license is required or added for eligibility. The prior
unmerged MIT addition is removed so the proposed tree retains the default
branch's original absence of a project license. Dependency notices are preserved.

## Compliance table

| Requirement | Status | Evidence / limitation |
| --- | --- | --- |
| Existing working application and authentic history | PASS | Existing React app and original baseline preserved; ancestry/fsck verification |
| Functional dashboard | PASS | Stored campaign/status/audience/engagement counts; synthetic labels |
| Campaign management | PASS | Create/edit/duplicate/delete, draft save/reopen, details, preview, group selection |
| Existing newsletter editor | PASS | Original text/template architecture, four themes, colors, live preview, saved drafts |
| Recipient/group management | PASS | CRUD, assignment, search/filter, duplicate checks, synthetic-domain validation |
| Local campaign simulation | PASS | Browser-local snapshots and unique events; no emails/providers |
| Analytics/comparison | PASS | Shared stored-data metrics and source-labelled event records |
| Preserve actual technology stack | PASS | React 19, TypeScript 5.8, Vite 7, Tailwind 4, Zustand 5, React Router 7 |
| Browser persistence | PASS | Original keys retained; version-0 migration, structural checks and failure warnings |
| Runtime isolation | PASS | Thirteen Chromium workflows block off-origin traffic; zero attempted egress or uncaught page errors |
| Actual target RCS image compatibility | UNVERIFIED | No access to official image; compatible browser/system libraries must be provisioned |
| Visibility and licensing preservation | PASS | Public visibility unchanged; no project license added to original unlicensed baseline |
| Third-party dependencies/notices | PASS | Locked inventory and installed-package notices retained/generated; original terms apply |
| All historical asset/source ownership | UNVERIFIED | Two old binary icons have undocumented provenance; repository control does not establish rights |
| Synthetic current demo/workflows | PASS | Deterministic example-domain recipients/campaigns/events; no production configuration |
| History audit and separate reporting | PASS | Reachable history reviewed; personal contact metadata reported without its values; no rewrite performed |
| Intentional public retention of historical contact metadata | UNVERIFIED | One author/committer email identity remains; owner confirmation is pending for the conditional merge decision |
| Listed prohibited product functionality | PASS | Source/dependency review found newsletter UI/simulation only; AI tool disclosures are development provenance |
| Code quality/build/tests | PASS | Clean install, referenced TypeScript checks, lint, production build and thirteen browser workflows pass on Windows and Ubuntu 24.04 |
| Accurate required documentation | PASS | Architecture, functionality, offline setup, data model, testing, limitations and report |
| Genuine future development scope | PASS | Existing architectural/functional limits documented without invented defects or milestone submissions |
| GitHub branch/commits/PR | PASS | Existing preparation branch and [draft PR #1](https://github.com/mo-makdah-dev/newsletter-fe/pull/1) retain the original history; current continuation CI status recorded below |
| Conditional merge | NOT APPLICABLE | Merge condition is unmet while historical privacy and ownership blockers remain |
| Backend/PostgreSQL/Redis/Docker/GPU/audio/SMTP | NOT APPLICABLE | None required by this application |
| Official evaluation approval | UNVERIFIED | Must still be obtained through Meridian |

## Verification ledger

Executed on Windows and provisioned Ubuntu 24.04 CI with Node 24.11.0 and npm,
2026-12-14. Screenshots and manual theme checks were performed on Windows:

| Check | Result |
| --- | --- |
| Locked dependency installation | PASS - `npm ci --no-audit --no-fund`; 330 packages installed |
| TypeScript | PASS - `npm run check` checks app, tooling and browser tests through project references |
| Lint | PASS - `npm run lint`, zero warnings/errors |
| Production build | PASS - `npm run build`, local JS/CSS output |
| Development startup | PASS - Vite loopback HTML/entry module and rendered editor; all four themes and twelve palette choices exercised with zero egress/page errors |
| Browser workflows | PASS - final continuation run 13/13 in 31.9 seconds, with normal process exit; the original nine regressions remain in place |
| Runtime egress/page errors | PASS - every covered browser workflow monitors/blocks off-origin requests; zero attempted egress and uncaught page errors |
| Refresh and restored persistence | PASS - original regressions plus saved drafts, recipient/group changes, and legacy migration |
| Storage failure recovery reporting | PASS - corrupt values retained; quota failures visibly remain in memory |
| Mobile/visual inspection | PASS - 390/360/320px checks across navigation, recipients, dashboard, editor, details and recipient preview; desktop/mobile captures inspected |
| Dependency notices | PASS - texts for 265 installed packages plus full lockfile inventory |
| Online dependency advisory check | PASS - `npm audit --json`, zero known vulnerabilities on review date |
| Redacted repository audit | PASS for current credential-pattern/contact scan; historical contact and binary-rights limitations remain separately classified |
| Original-head ancestry / Git integrity | PASS - original head remains ancestor, `git fsck --full` reports no corruption (one harmless dangling empty tree) |
| Diff formatting | PASS - `git diff --check` |
| Ubuntu 24.04 CI | PASS - all steps including 13/13 tests in the [push run](https://github.com/mo-makdah-dev/newsletter-fe/actions/runs/49417050710) and [PR run](https://github.com/mo-makdah-dev/newsletter-fe/actions/runs/49417059108) for implementation commit `48ab49219e72c0f02c336ba14b1229d65a2d2f3b` |
| Actual RCS runner | UNVERIFIED - unavailable; no checks counted as executed there |

Failed/interrupted attempts are not counted as passes: the first sandboxed npm
install failed with an npm exit-handler error; the authorized retry succeeded.
The new browser tests initially exposed missing DOM types in the test tsconfig;
adding the appropriate DOM library fixed the check. All nine first-run browser
assertions passed, but the sandboxed command hung during local-server teardown
and was interrupted. The final authorized run passed and exited normally.
Installation emits the existing ESLint 9.35.0 deprecation notice; this is not
silently removed or treated as a lint error. Actual target-image provisioning
and provenance checks needing owner evidence remain blocked/unverified, not
skipped tests represented as passes.

The continuation fetched and fast-forwarded a clean workspace from `bb393a6` to
the already-pushed V2 commit `99be417`, preserving that prior work. Review of the
failed [Linux run](https://github.com/mo-makdah-dev/newsletter-fe/actions/runs/49411713809)
identified a navigation row that could exceed its available width with Linux
font metrics. Navigation now wraps; cards and previews shrink/wrap appropriately,
and mobile action fields stack. No horizontal overflow is hidden to pass tests.

The continuation also corrected browser-history palette restoration, consistent
Send/preview URL parsing, and assignment of independently edited recipient
memberships. Four regression tests were added. The URL regression initially
failed on malformed input, including an incomplete absolute URL inheriting the
loopback hostname; the resolver was fixed and all thirteen tests then passed.
Those failed attempts are not represented as passes. No dependencies or original
historical commits were changed during this continuation.

Screenshots: [dashboard overview](screenshots/dashboard-overview.png), [full dashboard](screenshots/dashboard.png),
[mobile builder](screenshots/builder-mobile.png),
[mobile recipients](screenshots/recipients-mobile.png), and
[campaign preview](screenshots/campaign-preview.png). All show fictional data.

## Unresolved compliance concerns

1. A personal/work-domain email identity remains in original author/committer
   metadata. Matched values are not printed. Current application fixtures contain
   synthetic data. This satisfies the brief's instruction to report historical
   findings separately without rewriting history. Whether public retention is
   intentional remains awaiting owner confirmation for the merge decision.
2. Historical `public/icon.png` and `public/icon.ico` objects remain reachable.
   Their provenance/redistribution rights were not established. The current
   original SVG does not use them. Removing current files does not clear history.
3. Account ownership and commit metadata were not treated as proof of rights in
   historical assets. No actual employer/client ownership claim or prohibited
   product functionality was found in the reviewed source. This is not an
   independent legal-title investigation.
4. The official isolated image and acceptance decision are unavailable. A
   provisioned Ubuntu 24.04 verification environment is evidence of compatibility,
   not proof that the actual RCS image has the necessary browser libraries.

Historical asset rights and intentional retention of public contact metadata
remain awaiting owner confirmation under the user's conditional merge rule.
The actual-runner verification limit is documented separately; no current
compatibility failure remains in Windows or Ubuntu 24.04 checks.
No history rewrite, visibility change or unrelated branch deletion is performed.
No Alignerr questionnaire, personal motivation or milestone submission is written.
