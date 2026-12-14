import type { Campaign } from "@/zustand/types";

export function campaignMetrics(campaign: Campaign) {
  const recipients = campaign.status === "simulated" ? campaign.links.length : 0;
  const opens = campaign.links.filter((link) => link.opened).length;
  const clicks = campaign.links.filter((link) => link.ctaClicked).length;
  return { recipients, opens, clicks,
    openRate: recipients ? Math.round(opens / recipients * 100) : 0,
    clickRate: recipients ? Math.round(clicks / recipients * 100) : 0 };
}
