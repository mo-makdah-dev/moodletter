# Licensing and third-party materials

The current original MoodLetter source, documentation and original assets are licensed under the [MIT License](../LICENSE), with `Copyright (c) 2026 mo-makdah-dev`. The owner explicitly authorized this release and confirmed the necessary rights. The root and web package metadata and workspace lockfile identify this project license as MIT. This records the owner's confirmation, not an independent certification of title.

Third-party dependencies, upstream license supplements, designs and trademarks retain their own applicable terms. The root LICENSE does not replace those terms or grant rights to third-party materials. Historical PNG/ICO assets with unverified provenance are expressly outside this project MIT grant. Repository control and commit authorship alone do not establish their ownership.

Historical commits and their license files remain intact. This document describes the current source and does not determine historical licensing rights.

## Current assets and distribution notices

- `apps/web/public/icon.svg` is an original geometric envelope created during repository maintenance; no third-party source asset was used for it. It is included in the owner-authorized MIT release of original current assets.
- `docs/screenshots/` contains Playwright captures of this application with fictional seed/test data, generated from the running application. They are not imported stock images or evidence of real campaign activity.
- Lucide icons are bundled from `lucide-react`; its installed license includes ISC terms and the MIT notice for portions derived from Feather. Both are preserved verbatim in `apps/web/public/third-party-notices.txt`.
- There are no hosted fonts, stock photographs, audio or remote image dependencies in the application. The CSS uses a system font stack.
- The unused Vite starter logo and the previous undocumented PNG favicon were removed from the current tree. The historical ICO and PNG remain reachable because history has deliberately not been rewritten. Their original provenance/redistribution permission is **UNVERIFIED**.

`apps/web/public/third-party-notices.txt` is served with development and production output. Keep it beside any distributed build. `docs/DEPENDENCY_LICENSES.md` inventories every locked npm package, including development and optional native-platform packages. Run `npm run notices` after dependency changes or on a new distribution platform to retain the installed packages' complete license and notice texts. The generator uses the documented source-header, parent-project and [upstream supplements](../third_party/licenses/README.md) for packages without root license files, and fails on any unhandled omission.

The inventory includes MIT, ISC, BSD, Apache, Python, CC BY data and MPL licenses. In particular Lightning CSS is an MPL-2.0 build dependency. Its source has not been vendored or modified here. Preserve its notices and follow its original terms if redistributing that tool. Browser binaries and Node.js are provisioned separately and are not committed.

## Ownership and provenance still requiring human evidence

The original README disclosed design inspiration from Lovable.dev, coding assistance from GitHub Copilot, colors/themes/sample-data assistance from GPT/ChatGPT, and organization/refactoring/initial markup assistance from Cursor. That disclosure remains in the README. Repository maintenance was also assisted by OpenAI Codex. No model inference, training or AI service is implemented by this application.

The two historical PNG/ICO favicon objects have no supplied provenance record.
They are not used by the current application and are excluded from a current-tree
source-only export. If full Git history must be transferred, their redistribution
rights require owner confirmation. No actual employer/client ownership claim was
found in the reviewed source; a commit contact domain alone is not evidence of
one. This review does not certify title to the entire historical repository or
grant rights the owner does not have. See the [engineering record](ENGINEERING_VERIFICATION.md) for audit scope and current-source export verification.
