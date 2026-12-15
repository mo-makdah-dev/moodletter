# Data model and browser persistence

Types are defined in `apps/web/src/zustand/types.ts`. All data is local to one browser
profile and origin. There is no remotely shared account or campaign store.

| Model | Stored fields |
| --- | --- |
| User | `id`, fictional `name`, normalized synthetic `email` |
| Group | `id`, `name`, `description`, embedded `users[]` |
| EmailContent | `title`, plain-text `content`, `actionUrl`, `actionLabel` |
| EmailTheme | `mainColor`, `secondaryColor`, `textColor`; no React element |
| UserLink | `id`, `groupId`, `userId`, snapshotted `userEmail`, optional `userName`, `opened`, `ctaClicked` |
| Campaign | `id`, `createdAt`, `updatedAt`, `chosenTheme`, `email`, `theme`, `status`, `groupIds[]`, `links[]`, `events[]` |
| EngagementEvent | `id`, `linkId`, `type` (`open` or `click`), ISO `createdAt`, `source` |

Theme names and the four original palettes are configured in
`apps/web/src/pages/BuildPage/logic/data.tsx`. Icons are rendered from theme names and
are not stored as JSON. Campaign IDs, link IDs, and non-seed event IDs are
generated locally with UUIDs.

Recipient records are group-scoped memberships. When assigning an existing
recipient, the selected email address identifies which details to copy and a
new membership ID is generated. Editing a copy in one group does not rename a
different membership; both addresses can be assigned independently even when
their original records shared an ID. Existing stored IDs and campaign snapshots
are preserved.

## Campaign lifecycle

- `draft`: editable composition and selected group IDs; no delivery links or events.
- `simulated`: validated local send with one link per normalized unique address.
  There is no actual delivery status, SMTP result, queue, or scheduled worker.
- Editing simulated content preserves the original audience and engagement.
- Duplication creates a new draft, retaining content/theme/group selections and
  clearing links/events. Deletion removes that campaign and its local events.
- Group/member deletion does not erase historical simulated audience snapshots.
  If a selected group disappears, a draft sends only to remaining selected groups;
  sending to an empty audience is rejected.

`demo-seed` events are fictional fixtures. `local-preview` events are generated
by this browser's recipient preview. `legacy-simulation` identifies migrated
boolean tracking; its timestamp is the old campaign creation time because the
original data did not contain event times. It is not a reconstructed real date.
All sources describe simulation, not real email engagement.

## Storage envelopes and migration

```text
groups-storage:    { state: { groups: [...] }, version: 0 }
campaigns-storage: { state: { campaigns: [...] }, version: 1 }
```

Original version-0 campaigns retain their IDs, links, content and tracking.
Migration adds `simulated` status, selected group IDs and labelled unique events,
and strips the legacy React icon. A clicked legacy link is normalized to opened.
There is no history rewrite and no silent clearing of pre-existing browser data.

The storage adapter checks the envelope and record fields before rehydration.
Unreadable values are preserved and their key is read-only for that page
lifetime. Recover the original value through browser storage tools, or clear
only the affected key after choosing to discard its data, then reload. Quota
or permission failures leave visible in-memory changes with an explicit warning.
This is not a transactional database or a full backup/recovery system.

## Deterministic demo

From Campaigns choose **Load synthetic demo**. The seed contains two groups,
four unique fictional recipients (one belongs to both groups), three campaigns
(two simulated and one draft), existing theme configurations and six synthetic
events: four opens and two clicks. The sent audiences total five link records;
aggregate unique-open rate is 80% and click/recipient rate is 40%. IDs and dates
are fixed. Loading again reproduces those records after replacement confirmation.
An empty profile stays empty until the user creates data or loads the demo.
