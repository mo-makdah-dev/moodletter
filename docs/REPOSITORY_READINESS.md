# Repository preparation and readiness

Prepared on 2026-12-13 for review against the supplied Realistic Coding Sessions requirements. This is an engineering report, not official Alignerr acceptance or a completed evaluation questionnaire.

## Scope and history

The public repository is [mo-makdah-dev/newsletter-fe](https://github.com/mo-makdah-dev/newsletter-fe). Preparation branches from `main` at `c99dcb7378a143a7640bd1ec181489a8761b94d9`. The fetched repository had 12 commits dated 2025-09-08 through 2025-09-09, one published branch and no published tags. The initial commit already contained the application; this establishes an existing repository, not any particular level of historical development activity or official project eligibility.

The preparation branch is `codex/alignerr-repository-preparation`. No original commit is changed, backdated, squashed or force-pushed. New preparation commits use the repository owner's GitHub noreply identity rather than reproducing the old personal contact address. Existing functionality, stack, routes, storage keys and campaign records are preserved.

## Compliance classification

| Requirement | Status | Evidence and limits |
| --- | --- | --- |
| Established repository | PASS | Existing source and 12 original commits predate preparation; baseline SHA above. Eligibility thresholds beyond the supplied requirements remain unverified. |
| Public accessibility | PASS | Anonymous public repository metadata and public Git fetch verified during preparation; no visibility setting changed. |
| Permissive licensing | PASS | Standard MIT license, npm metadata and README added under express authorization for owner-controlled materials. This does not prove title to every historical item or relicense dependencies. |
| Third-party asset rights | UNVERIFIED | Current undocumented favicon and unused Vite logo removed; original SVG added; dependency texts/inventory retained. Historical PNG/ICO provenance and any employer/client rights require evidence beyond engineering changes. |
| Personal and confidential data | FAIL | Current application and synthetic tests contain no real recipient data or detected credentials. One personal/work email identity remains in original author/committer metadata; complete historical privacy is incompatible with preserving that metadata. Values are not reproduced here. |
| Offline compatibility | PASS | Client-only runtime with local assets/fonts and no service dependencies; default external CTA suppression; two browser workflows pass with off-origin traffic blocked and zero unexpected external attempts. Provisioning dependencies/browser/system libraries must happen before isolation. |
| Prohibited functionality | PASS | Source/dependencies implement a newsletter UI and browser bookkeeping; no listed prohibited functionality found. Existing AI-assisted development disclosures retained. This is a source review, not platform approval. |
| Build and verification status | PASS | Clean installation, build, type checking, lint, audit, notices and two Chromium tests pass on Windows and Ubuntu 24.04 CI; the actual Alignerr runner remains unverified. |
| Preservation of authentic development history | PASS | Preparation starts at the exact original head and preserves all reachable original objects; no rewrite or force push. |
| Remaining meaningful development opportunities | PASS | Genuine existing validation, persistence, recipient-lifecycle, accessibility and coverage limitations are documented, without manufacturing defects or writing a project proposal. |

PostgreSQL, Redis, Docker, GPUs, audio, external authentication and email-delivery credentials are NOT APPLICABLE to this application. Ownership and official eligibility cannot be certified by changing code.

## Verification evidence

Baseline `npm install` succeeded using the original Yarn resolution as input to npm. The existing production build passed; baseline lint reported three unused imports. The former `npm run check` used `tsc --noEmit` against an empty reference-only root and did not actually check app projects; it now uses `tsc -b` and includes test/tool configuration.

| Check | Result at preparation review |
| --- | --- |
| Dependency installation | PASS — final clean `npm ci --no-audit --no-fund` on Windows and Ubuntu 24.04 CI |
| Development startup | PASS — Vite 7.3.8 at loopback port 5173 |
| Production build | PASS — TypeScript and Vite output in ignored `dist/` |
| Type checking | PASS — app, Vite and Playwright projects |
| Lint | PASS — no warnings/errors after import cleanup |
| Existing automated tests | NOT APPLICABLE — none existed at the original head |
| Added browser regression tests | PASS — 2 Chromium tests; recipient CRUD, builder, previews, analytics and missing routes |
| Browser persistence | PASS — reload and restoration of saved localStorage into fresh browser contexts |
| Offline runtime / unexpected requests | PASS — off-origin traffic aborted and monitored; zero attempted external requests in both workflows |
| Development browser smoke | PASS — all four themes, malformed partial URL, local CTA navigation, served notices and visual inspection; zero page errors/external requests |
| Connected-mode opt-in | PASS — `VITE_ALLOW_EXTERNAL_LINKS=true` preserves the normalized external HTTPS target; verified without visiting it or sending external requests |
| Dependency advisory audit | PASS — final online `npm audit` reported 0 known vulnerabilities on 2026-12-13 after compatible updates; this is time-dependent |
| Notice generation | PASS — full installed-package notices and locked dependency inventory generated locally |
| Ubuntu 24.04 CI | PASS — [push workflow](https://github.com/mo-makdah-dev/newsletter-fe/actions/runs/49150976845) and [PR workflow](https://github.com/mo-makdah-dev/newsletter-fe/actions/runs/49150983644) for implementation commit `4de9ced547a72385aa3b7920a54baa59f6e589f0`, including 2/2 Chromium tests |
| Official isolated runner | UNVERIFIED — no access to an actual Alignerr session image; Ubuntu 26.04 needs a different compatible browser provisioning path |

The first build/lint attempts were started before dependency installation finished and reported missing executables; they were rerun successfully after installation. One clean-install attempt encountered a Windows native-module lock from the task's dev server; that server was stopped before retrying. The first Ubuntu CI attempt passed installation, type checking, lint, audit, notice generation and build, then failed browser provisioning because `ubuntu-latest` resolved to Ubuntu 26.04, unsupported by pinned Playwright 1.58.2. CI now targets supported Ubuntu 24.04; the failed run did not execute browser tests. Failures were not hidden or counted as passes. Browser provisioning downloaded Chromium during preparation; runtime checks themselves do not fetch external dependencies. The GitHub workflow installs dependencies online before testing runtime isolation.

## Audit coverage and findings

All reachable refs were fetched. The baseline scan covered all 12 commit messages, author/committer email metadata and 69 unique reachable blobs, including deleted files. Manual source review checked configuration, data stores, network references and asset usage. There were no real recipient fixtures, environment files, credential assignments/private keys or production configurations detected in source contents. A reserved example URL was the only default URL placeholder.

The two reachable historical binary assets are `public/icon.png` (also in the former current tree) and `public/icon.ico` (deleted earlier in history). Their appearance/provenance is not proof of ownership. The PNG depicts a generic envelope; historical binaries have not been certified free of metadata or cleared for redistribution. The current SVG is newly authored and has no dependency on those files. No original secrets or contacts are printed in this report. Required third-party copyright attribution remains separate from personal recipient data.

`npm run audit:repository` prints categories, paths and object IDs, never matched credential/contact values. It is heuristic, skips binary contents and cannot prove absence of all secrets or confidentiality issues. It does not inspect unreachable Git objects, remote service settings, browser profiles or external employer agreements. No history rewrite is performed. If the historical contact metadata or asset rights are disqualifying, the owner/platform must resolve the conflict with the explicit preserve-history requirement.

## Changes and remaining concerns

Changes include npm lockfile/provisioning, accurate Node engines, corrected type checking, scoped ESLint configuration, Playwright verification, Linux CI, offline-safe CTA handling, explicit simulated-send copy, React Modal setup/list-key cleanup, an original favicon, expanded ignore rules, MIT licensing, dependency notices and the documentation in this directory. Unused generated starter art and the duplicate Yarn lockfile were removed. No generated build output, browser binaries, npm cache or node_modules are tracked.

Remaining external concerns are historical asset provenance, historical personal commit metadata, any employer/client ownership obligations, and the platform's actual acceptance decision. The original README's AI tool disclosure is retained and Codex preparation assistance is added. No questionnaire answers or project proposal were written.

Draft review: [pull request #1](https://github.com/mo-makdah-dev/newsletter-fe/pull/1), targeting `main`. The PR Files changed view is the complete file manifest. The implementation is verified at `4de9ced547a72385aa3b7920a54baa59f6e589f0`; a subsequent documentation-only commit records these observed results.

See [KNOWN_LIMITATIONS.md](KNOWN_LIMITATIONS.md) for the genuine technical limitations and [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md) for licensing scope and attribution sources.
