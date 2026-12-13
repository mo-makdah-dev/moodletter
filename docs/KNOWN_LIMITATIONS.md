# Known limitations and incomplete functionality

These were observed in the existing application or its data model. Preparation preserves the application and documents its actual scope; it does not add a backend or manufacture development tasks.

- **Simulated delivery only.** Send creates browser-local records. No real email, scheduling, unsubscribe, bounce handling or provider integration is implemented. UI counts called “sent” refer to recipient-link records.
- **Browser-local data.** No accounts, backend, shared persistence, backups, export/import, schema validation or robust storage/quota recovery exists. Storage clearing loses data. A different origin or browser cannot resolve a recipient link without the same campaign records.
- **Plain-text composition.** The earlier README overstated rich-text editing and bulk import/export; those capabilities are absent. Unsaved drafts do not survive reload.
- **Limited validation.** The builder checks nonempty strings, not semantic URL validity or nonempty recipient membership. Empty groups can produce campaigns with no recipient links. The add-user button checks trimmed strings rather than enforcing email format; duplicate addresses can be added, and membership across selected groups can produce duplicate campaign recipients.
- **Edits and deletion.** Users cannot be edited in place. Campaigns cannot be edited/deleted through the UI. Removing groups/users does not cascade to campaign snapshots; names may display “Deleted User” while snapshotted email addresses remain in the browser.
- **Analytics simulation.** Open/click flags are boolean per link. Repeated interactions are not counted as events. Top Leads includes zero-click entries. There is no verified real-delivery analytics or cross-device tracking.
- **Legacy persisted theme shape.** `EmailTheme.icon` is a ReactNode saved alongside plain data; JSON does not preserve React element semantics. Rendering reconstructs icons from the theme name, so previews work, but the model remains imperfect.
- **Accessibility and layout.** Some form controls lack associated labels, the clickable user-count area is not a keyboard button, and desktop-heavy fixed widths may constrain small screens. Preparation only supplies the missing React Modal root, list key and remove-recipient name needed for clean workflow verification; it does not redesign the UI.
- **Outbound CTA behavior.** Off-origin navigation now requires explicit configuration, and local paths stay local. The preview guard does not validate arbitrary user content as a security product. Actual external destinations cannot work without internet.
- **Testing scope.** No automated test suite existed at the baseline. Two browser regressions now cover core flows, rehydration and attempted outbound requests. They do not exhaustively cover every input, theme, viewport, browser or failure mode.
- **Historical data and rights.** A personal/work-domain email identity remains in authentic commit metadata. Two old binary icons remain in history with unverified origin. No history rewrite was authorized. See [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).

These leave meaningful work in data validation, persistence integrity, recipient lifecycle handling, accessibility and test coverage, without inventing a future product brief. Any actual new feature or architecture work is outside this preparation.
