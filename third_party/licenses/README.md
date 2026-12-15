# Upstream license supplements

Some npm tarballs omit a standalone license file. These unmodified upstream texts supplement the installed packages; they retain their upstream licenses independently of the MIT-licensed original MoodLetter source.

| File | Installed package | Source inspected on 2026-12-13 |
| --- | --- | --- |
| `keyv.txt` | keyv 4.5.4 | [Keyv historical LICENSE](https://github.com/jaredwray/keyv/blob/e02ef9b9271fe48d8e1da6561f18e055995bfb1f/LICENSE), last license change before the 4.5.4 release |
| `natural-compare.txt` | natural-compare 1.4.0 | [natural-compare-lite upstream LICENSE](https://github.com/litejs/natural-compare-lite/blob/a8e1e32c85713ba7d079445207a808ce6f4852f9/LICENSE) |
| `@napi-rs__wasm-runtime.txt` | @napi-rs/wasm-runtime 1.2.2 (optional build tool) | [napi-rs upstream LICENSE](https://github.com/napi-rs/napi-rs/blob/3d3711b212a3408fca6857237dce8831e3d26af1/LICENSE) |
| `@tybys__wasm-util.txt` | @tybys/wasm-util 0.10.3 (optional build tool) | [wasm-util upstream LICENSE](https://github.com/toyobayashi/wasm-util/blob/52262c3e5bc709a0f226425ee776a475a9df489b/LICENSE) |

These upstream MIT texts agree with the installed packages' MIT declarations. Keyv's full historical notice predates the installed release and preserves both copyright holders; the current upstream notice had omitted the permission paragraph, so it was not used. The other supplements were retrieved from current upstream sources, not represented as recovered release-specific files. Keep release provenance uncertainty distinct from the verified license declaration.

Other missing standalone notices are recovered without network access by `scripts/third-party-notices.mjs`: esrecurse's full BSD source header, imurmurhash's README MIT section, native esbuild/Tailwind packages' parent-project licenses and HumanFS types' parent-project Apache license. The full license inventory includes optional platform dependencies. Regenerate notices on the target distribution platform to include its installed binaries.
