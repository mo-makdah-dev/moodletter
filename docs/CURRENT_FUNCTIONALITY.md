# Implemented functionality

This is the functional frontend starting point for a potential full-stack
newsletter platform. Every capability below runs in the existing web application
and browser storage. There is no API, database, Redis service or backend process.
The architectural direction and intentionally retained layout are documented in
[ARCHITECTURE.md](ARCHITECTURE.md#full-stack-direction-and-repository-structure-decision).

## Dashboard and campaigns

Campaigns displays stored campaign totals, group/unique-recipient counts, draft
and simulated status counts, unique opens/clicks and rates. No displayed metric
represents real-world email delivery. Demo and locally generated engagement are
labelled explicitly. Search by campaign title, filter by status, and select
campaigns for a comparison table using their actual stored results.

Create a campaign in the existing builder. Save a draft, reopen/edit it, duplicate
it, delete it with confirmation, or open its details and newsletter preview.
Incomplete drafts need only a title. Simulated sending additionally requires
content, action label, valid HTTP(S)/local URL, and a nonempty synthetic audience.
Selected groups resolve to their latest members at send time, deduplicated by
normalized address. All campaign lifecycle actions persist in browser storage.

Simulated campaign content can be edited without changing its historical
audience or interactions. Duplicate it to send a new version. Details preview
does not count as recipient engagement. **Visit Link** opens a recipient preview;
opening/clicking records unique local simulation events. Repeating those actions
does not inflate unique counts. The log distinguishes demo, local and migrated
simulation sources.

## Existing editor

The original four-theme selection, three color variants, plain-text fields and
`LetterTemplate` live preview are retained. Multiline content renders as text;
no arbitrary HTML is executed. Save Draft before leaving or refreshing to retain
work. Back/theme switching and Reset operate on unsaved editing state; there is
no autosave or unsaved-change prompt. A saved draft restores content, color,
theme and group selections.

Browser back/forward navigation restores the selected saved campaign's editor
and palette. An unknown campaign ID shows a missing-campaign page. Send and the
live preview share URL normalization: hostnames become HTTPS targets and local
paths stay local. Malformed/incomplete URLs and URLs with credentials cannot be
sent; incomplete drafts can still be saved.

There is no advanced visual editor or template designer. Existing templates
are theme configurations, not server-managed template records. Empty groups
do not prevent composition or draft saving; recipients are required to send.
External CTA navigation is blocked by default while local bookkeeping works.

## Recipients and groups

Create/edit/delete groups; open a group's member count to manage its users.
Add fictional recipients, edit names/emails, remove memberships, or assign an
existing recipient from another group. Search within a group's members or
search/filter groups by name, description and member identity. Inputs accept
reserved `example.com`, `example.net`, `example.org`, or `.test` addresses.
Duplicate addresses in one group are rejected; whitespace/case are normalized.
Names cannot be automatically proven fictional: users must supply synthetic
names and content. Existing persisted data is not silently scrubbed.

Memberships remain embedded records in the original model. Editing one copy
does not update another group's copy or a historical simulated audience.
Group/member CRUD and assignment persist after refresh.

## Demo, reliability and responsive use

**Load synthetic demo** reproducibly initializes campaigns, groups, fictional
recipients and labelled events. Existing data requires replacement confirmation.
No external account is needed. Storage read/write failures appear visibly;
invalid stored values are preserved rather than silently replaced. Layouts
stack on small screens; the same controls are available by keyboard.

No actual emails, analytics pixels, production services, SMTP, AI functionality,
backend, or authentication are implemented. See [KNOWN_LIMITATIONS.md](KNOWN_LIMITATIONS.md).
