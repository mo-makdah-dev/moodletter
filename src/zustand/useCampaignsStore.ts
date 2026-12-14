import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import { v4 as uuidv4 } from "uuid";
import type { Campaign, CampaignsStore, CampaignInput, UserLink } from "./types";
import { browserStorage } from "./storage";
import { recipientError, validActionUrl } from "@/utils/validation";

function audience(input: CampaignInput): UserLink[] {
  const unique = new Map<string, UserLink>();
  for (const group of input.groups) for (const user of group.users) {
    const email = user.email.trim().toLowerCase();
    const error = recipientError(user.name, email);
    if (error) throw new Error(error);
    if (!unique.has(email)) unique.set(email, {
      id: uuidv4(), groupId: group.id, userId: user.id, userEmail: email,
      userName: user.name, opened: false, ctaClicked: false,
    });
  }
  return [...unique.values()];
}

export const useCampaignsStore = create<CampaignsStore>()(persist((set, get) => ({
  campaigns: [],
  saveCampaign: (input, simulate) => {
    const previous = get().campaigns.find((campaign) => campaign.id === input.id);
    if (!input.email.title.trim()) throw new Error("Enter a campaign title.");
    if (simulate && previous?.status === "simulated") throw new Error("Duplicate a simulated campaign to send a new version.");
    if ((simulate || previous?.status === "simulated") && (!input.email.content.trim() || !input.email.actionLabel.trim() || !validActionUrl(input.email.actionUrl))) {
      throw new Error("Complete the content, action label, and a valid HTTP(S) or local action URL.");
    }
    const links = previous?.status === "simulated" ? previous.links : simulate ? audience(input) : [];
    if (simulate && !links.length) throw new Error("Select a group containing at least one synthetic recipient.");
    const now = new Date().toISOString();
    const campaign: Campaign = {
      id: previous?.id ?? uuidv4(), createdAt: previous?.createdAt ?? now, updatedAt: now,
      chosenTheme: input.chosenTheme, email: { ...input.email }, theme: { ...input.theme },
      status: previous?.status === "simulated" || simulate ? "simulated" : "draft",
      groupIds: previous?.status === "simulated" ? previous.groupIds : input.groups.map((group) => group.id),
      links, events: previous?.events ?? [],
    };
    set((state) => ({ campaigns: previous ? state.campaigns.map((item) => item.id === campaign.id ? campaign : item) : [...state.campaigns, campaign] }));
    return campaign.id;
  },
  deleteCampaign: (id) => set((state) => ({ campaigns: state.campaigns.filter((campaign) => campaign.id !== id) })),
  duplicateCampaign: (id) => {
    const original = get().campaigns.find((campaign) => campaign.id === id);
    if (!original) throw new Error("Campaign no longer exists.");
    const now = new Date().toISOString();
    const copy: Campaign = { ...original, id: uuidv4(), createdAt: now, updatedAt: now,
      email: { ...original.email, title: `${original.email.title} (copy)` }, theme: { ...original.theme },
      groupIds: [...original.groupIds], status: "draft", links: [], events: [] };
    set((state) => ({ campaigns: [...state.campaigns, copy] }));
    return copy.id;
  },
  updateLinkOpened: (linkId) => set((state) => ({ campaigns: state.campaigns.map((campaign) => {
    const link = campaign.links.find((item) => item.id === linkId);
    if (!link || link.opened || campaign.status !== "simulated") return campaign;
    return { ...campaign, links: campaign.links.map((item) => item.id === linkId ? { ...item, opened: true } : item),
      events: [...campaign.events, { id: uuidv4(), linkId, type: "open", createdAt: new Date().toISOString(), source: "local-preview" }] };
  }) })),
  updateLinkCtaClicked: (linkId) => set((state) => ({ campaigns: state.campaigns.map((campaign) => {
    const link = campaign.links.find((item) => item.id === linkId);
    if (!link || link.ctaClicked || campaign.status !== "simulated") return campaign;
    const createdAt = new Date().toISOString();
    const events = [...campaign.events];
    if (!link.opened) events.push({ id: uuidv4(), linkId, type: "open", createdAt, source: "local-preview" });
    events.push({ id: uuidv4(), linkId, type: "click", createdAt, source: "local-preview" });
    return { ...campaign, links: campaign.links.map((item) => item.id === linkId ? { ...item, opened: true, ctaClicked: true } : item), events };
  }) })),
}), {
  name: "campaigns-storage", version: 1, storage: createJSONStorage(() => browserStorage),
  migrate: (value) => {
    const state = value as { campaigns?: Campaign[] };
    return { campaigns: (state.campaigns ?? []).map((campaign) => {
      const { mainColor, secondaryColor, textColor } = campaign.theme;
      const events = campaign.links.flatMap((link) => [
        ...(link.opened || link.ctaClicked ? [{ id: `legacy-open-${link.id}`, linkId: link.id, type: "open" as const, createdAt: campaign.createdAt, source: "legacy-simulation" as const }] : []),
        ...(link.ctaClicked ? [{ id: `legacy-click-${link.id}`, linkId: link.id, type: "click" as const, createdAt: campaign.createdAt, source: "legacy-simulation" as const }] : []),
      ]);
      return { ...campaign, theme: { mainColor, secondaryColor, textColor }, status: "simulated" as const,
        updatedAt: campaign.createdAt, groupIds: [...new Set(campaign.links.map((link) => link.groupId))], events,
        links: campaign.links.map((link) => ({ ...link, opened: link.opened || link.ctaClicked })) };
    }) };
  },
}));
