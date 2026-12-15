# Licensing and third-party materials

The original default branch has no project license. This V2 preparation preserves that status by removing the earlier unmerged preparation's MIT addition from the proposed tree, rather than adding an open-source license for eligibility. Package metadata is `UNLICENSED`; this grants no new rights and does not relicense dependencies, third-party designs, trademarks or historical assets. Repository control and commit authorship alone do not prove legal ownership.

The earlier preparation commits and their LICENSE files remain in authentic Git
history. This engineering report describes the current tree and does not assess
historical licensing rights.

## Current assets and distribution notices

- `public/icon.svg` is an original geometric envelope created during preparation; no third-party source asset was used for it. No new open-source license is added by this pass.
- `docs/screenshots/` contains Playwright captures of this application with fictional seed/test data, generated during this preparation. They are not imported stock images or evidence of real campaign activity.
- Lucide icons are bundled from `lucide-react`; its installed license includes ISC terms and the MIT notice for portions derived from Feather. Both are preserved verbatim in `public/third-party-notices.txt`.
- There are no hosted fonts, stock photographs, audio or remote image dependencies in the application. The CSS uses a system font stack.
- The unused Vite starter logo and the previous undocumented PNG favicon were removed from the current tree. The historical ICO and PNG remain reachable because history has deliberately not been rewritten. Their original provenance/redistribution permission is **UNVERIFIED**.

`public/third-party-notices.txt` is served with development and production output. Keep it beside any distributed build. `docs/DEPENDENCY_LICENSES.md` inventories every locked npm package, including development and optional native-platform packages. Run `npm run notices` after dependency changes or on a new distribution platform to retain the installed packages' complete license and notice texts. The generator uses the documented source-header, parent-project and [upstream supplements](../third_party/licenses/README.md) for packages without root license files, and fails on any unhandled omission.

The inventory includes MIT, ISC, BSD, Apache, Python, CC BY data and MPL licenses. In particular Lightning CSS is an MPL-2.0 build dependency. Its source has not been vendored or modified here. Preserve its notices and follow its original terms if redistributing that tool. Browser binaries and Node.js are provisioned separately and are not committed.

## Ownership and provenance still requiring human evidence

The original README disclosed design inspiration from Lovable.dev, coding assistance from GitHub Copilot, colors/themes/sample-data assistance from GPT/ChatGPT, and organization/refactoring/initial markup assistance from Cursor. That disclosure remains in the README. This preparation was also assisted by OpenAI Codex. No model inference, training or AI service is implemented by this application.

The two historical PNG/ICO favicon objects have no supplied provenance record.
They are not used by the current application and are excluded from a current-tree
source-only export. If full Git history must be transferred, their redistribution
rights require owner confirmation. No actual employer/client ownership claim was
found in the reviewed source; a commit contact domain alone is not evidence of
one. This review does not certify title to the entire historical repository or
grant rights the owner does not have. Submission-format acceptance for a
history-free export has not been established; see the final readiness report.

No official Alignerr eligibility or acceptance decision is asserted.
