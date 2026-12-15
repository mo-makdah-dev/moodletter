# Current architectural limitations

The working web application is in `apps/web`. NestJS/TypeScript, PostgreSQL/TypeORM, a custom PostgreSQL-backed scheduling/delivery engine and independent TypeScript workers are planned components; none is currently implemented or required. Future processing targets local simulated delivery. These limitations describe actual behavior.

- **Local simulation:** no email is sent; no scheduler, retries, unsubscribe,
  bounce handling, transport, or server-side execution exists. Engagement is
  explicitly synthetic/local and counts unique recipient interactions, not
  repeated activity or verified delivery.
- **Browser-local persistence:** one origin/profile owns its data. Clearing it
  removes stored records. Recipient preview URLs use records saved in that browser.
  There is no backend, account isolation, cross-tab synchronization, import/export,
  transaction across stores, or concurrent-edit conflict handling. Loading demo
  data writes two storage keys, not one atomic database transaction.
- **Failure recovery:** invalid records are kept read-only with a warning; quota
  failures leave in-memory changes only. Manual recovery/backup through browser
  tools is required. Structural checks are not a complete schema/security audit.
- **Existing editor scope:** plain text and four configured themes, with three
  colors each. No rich-text/HTML designer or user-managed template library.
  Save Draft is explicit; unsaved changes can be lost on refresh, navigation,
  reset or theme switching. No unsaved-change prompt is implemented.
- **Recipient model:** members remain embedded per group. Editing one membership
  does not propagate to other groups. Sent simulations intentionally retain their
  original audience snapshots after member/group edits/deletion. Large datasets
  require in-memory scans; there is no pagination or normalized central directory.
- **Legacy data:** version-0 campaigns migrate from the original boolean tracking.
  Event dates cannot be recovered and are labelled legacy simulation. Existing
  browser data is neither uploaded nor automatically sanitized. Use a fresh
  profile or explicitly load the synthetic dataset for demonstrations.
- **Testing:** Chromium workflow coverage includes the implemented lifecycle,
  migration, failure reporting, mobile checks and blocked internet egress. It
  does not prove every browser/input/large dataset, permission configuration,
  race condition or accessibility requirement.
- **Provisioning:** npm mirrors do not supply Chromium/system libraries. The
  pinned Playwright release is verified on Ubuntu 24.04 CI; provision compatible
  browsers before isolation. No Docker workaround or production service is needed.
- **Privacy:** non-example author/committer contact metadata remains in authentic
  Git history. Its values are not printed in reports. No history rewrite or
  force-push is authorized. Current fixtures and demo workflows are synthetic.
- **Ownership:** original historical PNG/ICO assets have undocumented provenance.
  Current assets no longer use them, but their Git objects remain. Source/asset
  ownership and any employer/client rights cannot be proven from repository
  control. No ownership declaration is fabricated.
- **Licensing:** current original source/documentation/assets are MIT-licensed following owner authorization and confirmation of rights. Third-party materials retain their original licenses/notices. Historical PNG/ICO assets with unverified provenance are excluded from the grant; authentic historical license files and metadata remain unchanged.

Historical contact metadata and old favicon objects are excluded from a current-tree source export. Distributing full Git history still requires evidence of rights to the old assets. A source export does not grant those permissions. See [engineering verification](ENGINEERING_VERIFICATION.md) and [asset provenance](THIRD_PARTY_NOTICES.md).
