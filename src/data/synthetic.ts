import type { Campaign, EngagementEvent, Group } from "@/zustand/types";

// Fictional, deterministic fixtures. Dates, identities, and events are synthetic.
export function syntheticDataset(): { groups: Group[]; campaigns: Campaign[] } {
  const alex = { id: "demo-alex", name: "Alex Example", email: "alex@example.com" };
  const groups: Group[] = [
    { id: "demo-readers", name: "Demo Readers", description: "Fictional community subscribers", users: [alex,
      { id: "demo-sam", name: "Sam Example", email: "sam@example.org" },
      { id: "demo-robin", name: "Robin Example", email: "robin@example.net" }] },
    { id: "demo-events", name: "Demo Events", description: "Fictional event subscribers", users: [alex,
      { id: "demo-taylor", name: "Taylor Example", email: "taylor@example.com" }] },
  ];
  const campaigns: Campaign[] = ["Community bulletin", "Open studio invitation", "Next edition draft"].map((title, index) => {
    const id = `demo-campaign-${index + 1}`;
    const createdAt = `2026-01-${15 + index}T12:00:00.000Z`;
    const group = groups[index === 1 ? 1 : 0];
    const links = index === 2 ? [] : group.users.map((user, userIndex) => ({
      id: `${id}-link-${userIndex + 1}`, groupId: group.id, userId: user.id,
      userName: user.name, userEmail: user.email, opened: userIndex < 2, ctaClicked: userIndex === 0,
    }));
    const events: EngagementEvent[] = links.flatMap((link) => [
      ...(link.opened ? [{ id: `${link.id}-open`, linkId: link.id, type: "open" as const, createdAt, source: "demo-seed" as const }] : []),
      ...(link.ctaClicked ? [{ id: `${link.id}-click`, linkId: link.id, type: "click" as const, createdAt, source: "demo-seed" as const }] : []),
    ]);
    return { id, createdAt, updatedAt: createdAt, status: index === 2 ? "draft" : "simulated",
      chosenTheme: "informative", theme: { mainColor: "#2563EB", secondaryColor: "#60A5FA", textColor: "white" },
      email: { title, content: "A fictional community newsletter for local demonstrations. No email was delivered.", actionLabel: "Explore the demo", actionUrl: "https://example.com/community" },
      groupIds: [group.id], links, events };
  });
  return { groups, campaigns };
}
