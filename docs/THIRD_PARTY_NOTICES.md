# Licensing and third-party materials

The root MIT license covers project code and original assets that the repository owner has the right to license, under the owner's express authorization. It does not relicense dependencies, third-party designs, trademarks or historical assets. Repository control and commit authorship alone do not prove legal ownership.

## Current assets and distribution notices

- `public/icon.svg` is an original geometric envelope created during preparation and covered by the project MIT license.
- Lucide icons are bundled from `lucide-react`; its installed license includes ISC terms and the MIT notice for portions derived from Feather. Both are preserved verbatim in `public/third-party-notices.txt`.
- There are no hosted fonts, stock photographs, audio or remote image dependencies in the application. The CSS uses a system font stack.
- The unused Vite starter logo and the previous undocumented PNG favicon were removed from the current tree. The historical ICO and PNG remain reachable because history has deliberately not been rewritten. Their original provenance/redistribution permission is **UNVERIFIED**.

`public/third-party-notices.txt` is served with development and production output. Keep it beside any distributed build. `docs/DEPENDENCY_LICENSES.md` inventories every locked npm package, including development and optional native-platform packages. Run `npm run notices` after dependency changes or on a new distribution platform to retain the installed packages' complete license and notice texts. The generator uses the documented source-header, parent-project and [upstream supplements](../third_party/licenses/README.md) for packages without root license files, and fails on any unhandled omission.

The inventory includes MIT, ISC, BSD, Apache, Python, Blue Oak, CC BY data and MPL licenses. In particular Lightning CSS is an MPL-2.0 build dependency, not code relicensed under MIT. Its source has not been vendored or modified here. Preserve its notices and follow its original terms if redistributing that tool. Browser binaries and Node.js are provisioned separately; they are not committed or covered by the project license.

## Ownership and provenance still requiring human evidence

The original README disclosed design inspiration from Lovable.dev, coding assistance from GitHub Copilot, colors/themes/sample-data assistance from GPT/ChatGPT, and organization/refactoring/initial markup assistance from Cursor. That disclosure remains in the README. This preparation was also assisted by OpenAI Codex. No model inference, training or AI service is implemented by this application.

There is no supplied assignment record or asset provenance record establishing the rights to all historical materials. A work-domain address in original commit metadata is a reason to confirm whether any employer or client rights apply; it is not evidence that they do. The owner must establish any such rights before claiming the entire reachable history is cleared. This preparation neither fabricates ownership nor grants permission for material the owner does not own.

No official Alignerr eligibility or acceptance decision is asserted.
