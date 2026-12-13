# Current functionality

## Newsletter builder

Four theme cards (Celebration, Urgent, Informative, Other) each offer three color variants. Selecting a theme opens a builder with title, plain-text content, CTA label, CTA URL, a multiple-group selector and live preview. Reset clears the draft. Back returns to theme selection. An empty group store shows a link to create groups.

Send requires nonempty content fields and at least one selected group. It saves a campaign and links locally and simulates a one-second sending delay. **It never sends email.** Existing “Send”, “Total Sent” and “sent newsletters” labels describe this simulation. There is no HTML email generation, rich-text editor, delivery queue or provider integration.

CTA URLs with no protocol retain the existing HTTPS normalization. Root-relative paths and fragments now remain local. Malformed partial URLs do not crash the live preview. Off-origin CTAs have no navigation target by default, but can still mark the recipient link clicked. Explicit opt-in restores outbound HTTP(S) navigation.

## Recipients

Create a group with a name and optional description, edit its name/description, or delete it with confirmation. Click its user count to open the member modal. Add a recipient name and email, clear the add form, or remove an existing recipient. Users cannot currently be edited in place; remove and re-add them. There is no CSV import/export or bulk-edit UI.

Initial groups and campaigns are empty; no personal fixture data is shipped. Browser tests use Alex Example / Sam Example and reserved `example.com` / `example.org` addresses. Use synthetic data during sessions. Existing local browser data is neither uploaded nor silently erased by preparation.

## Campaigns and engagement

Campaign cards are sorted newest first. Each displays its title, creation date, theme, recipient count, open percentage and individual recipient links. “Visit Link” opens a local recipient preview in a new tab. Visiting it marks that link opened; using its CTA marks it clicked. Records are boolean per recipient link, not a time series or delivery telemetry.

The dashboard displays campaign count, simulated recipient count, opens, open rate, CTA clicks and click rate. Top Leads aggregates by email, sorts by click count and displays up to ten entries; users with zero clicks are currently included. No external tracking pixel or remote analytics exists.

## Persistence and routes

Groups and campaigns survive reloads through localStorage. Recipient previews resolve from those same records in the same origin/profile. A new independent browser has no campaign data, so shared links are not public hosted newsletter records. Missing recipient links show Newsletter Not Found; unknown routes show Page Not Found.

For known limitations and incomplete capabilities, see [KNOWN_LIMITATIONS.md](KNOWN_LIMITATIONS.md). These are observations of the current implementation, not a proposal for additional product requirements.
