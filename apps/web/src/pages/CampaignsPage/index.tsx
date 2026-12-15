import { useCampaignsStore } from "@/zustand/useCampaignsStore";
import { useGroupsStore } from "@/zustand/useGroupsStore";
import { Mail, Eye, TrendingUp, Target, BarChart3, Send } from "lucide-react";
import { AnalyticsCard } from "./components/AnalyticsCard";
import { CampaignCard } from "./components/CampaignCard";
import TopLeads from "./components/TopLeads";
import { useState } from "react";
import { Link } from "react-router-dom";
import { DemoDataButton } from "@/components/DemoDataButton";
import { campaignMetrics } from "@/utils/analytics";

const CampaignsPage = () => {
  const { campaigns } = useCampaignsStore();
  const { groups } = useGroupsStore();
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("all");
  const [compared, setCompared] = useState<string[]>([]);
  const recipientCount = new Set(groups.flatMap((group) => group.users.map((user) => user.email.toLowerCase()))).size;

  // Calculate statistics
  const totalCampaigns = campaigns.length;
  const totalSent = campaigns.reduce(
    (sum, campaign) => sum + campaign.links.length,
    0
  );
  const totalOpens = campaigns.reduce(
    (sum, campaign) =>
      sum + campaign.links.filter((link) => link.opened).length,
    0
  );

  const avgOpenRate =
    totalOpens > 0 ? Math.round((totalOpens / totalSent) * 100) : 0;

  const totalCtaClicked = campaigns.reduce(
    (sum, campaign) =>
      sum + campaign.links.filter((link) => link.ctaClicked).length,
    0
  );

  const avgCtaClickedRate =
    totalSent > 0 ? Math.round((totalCtaClicked / totalSent) * 100) : 0;

  // sort campaigns by createdAt from newest to oldest
  const sortedCampaigns = [...campaigns].filter((campaign) => (status === "all" || campaign.status === status) && campaign.email.title.toLowerCase().includes(query.toLowerCase())).sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
  );

  return (
    <div className="flex flex-col min-h-full w-full p-4 md:p-6 bg-gray-50">
      {/* Analytics Dashboard */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Analytics</h1>
        <p className="text-gray-600 mb-6">
          Synthetic/local simulation only. Engagement comes from demo events or previews, never real email delivery.
        </p>
        <div className="flex flex-wrap gap-3 items-center mb-6">
          <Link to="/" className="rounded-lg bg-orange-600 px-4 py-2 text-white">Create Campaign</Link>
          <DemoDataButton />
          <span>{recipientCount} unique recipients · {groups.length} groups · {campaigns.filter((campaign) => campaign.status === "draft").length} drafts · {campaigns.filter((campaign) => campaign.status === "simulated").length} simulated</span>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6">
          <AnalyticsCard
            value={totalCampaigns}
            isPercentage={false}
            title="Campaigns"
            Icon={<Mail className="h-6 w-6 text-white" />}
          />
          <AnalyticsCard
            value={totalSent}
            isPercentage={false}
            title="Simulated Recipients"
            Icon={<Send className="h-6 w-6 text-white" />}
          />
          <AnalyticsCard
            value={totalOpens}
            isPercentage={false}
            title="Total Opens"
            Icon={<Eye className="h-6 w-6 text-white" />}
          />
          <AnalyticsCard
            value={avgOpenRate}
            isPercentage={true}
            title="Avg Open Rate"
            Icon={<TrendingUp className="h-6 w-6 text-white" />}
          />
          <AnalyticsCard
            value={totalCtaClicked}
            isPercentage={false}
            title="Total CTA Clicked"
            Icon={<Target className="h-6 w-6 text-white" />}
          />
          <AnalyticsCard
            value={avgCtaClickedRate}
            isPercentage={true}
            title="Click Rate / Recipients"
            Icon={<BarChart3 className="h-6 w-6 text-white" />}
          />
        </div>
      </div>

      <h2 className="text-2xl font-bold text-gray-900 mb-2">
        Campaign History
      </h2>
      <p className="text-gray-600 mb-6">
        View saved drafts and simulated newsletters. Select campaigns to compare their stored results.
      </p>
      <div className="flex flex-wrap gap-3 mb-4">
        <input aria-label="Search campaigns" placeholder="Search campaigns" value={query} onChange={(event) => setQuery(event.target.value)} className="rounded-lg border p-2 bg-white" />
        <select aria-label="Filter campaign status" value={status} onChange={(event) => setStatus(event.target.value)} className="rounded-lg border p-2 bg-white">
          <option value="all">All statuses</option><option value="draft">Draft</option><option value="simulated">Simulated</option>
        </select>
      </div>
      {compared.length > 0 && <div className="overflow-x-auto mb-6 bg-white border rounded-lg p-4">
        <h2 className="text-lg font-semibold mb-2">Campaign comparison</h2>
        <table className="w-full text-left"><thead><tr>{["Campaign", "Status", "Recipients", "Opens", "Clicks", "Open rate", "Click rate"].map((title) => <th className="p-2" key={title}>{title}</th>)}</tr></thead>
          <tbody>{campaigns.filter((campaign) => compared.includes(campaign.id)).map((campaign) => { const metrics = campaignMetrics(campaign); return <tr key={campaign.id}><td className="p-2">{campaign.email.title}</td><td>{campaign.status}</td><td>{metrics.recipients}</td><td>{metrics.opens}</td><td>{metrics.clicks}</td><td>{metrics.openRate}%</td><td>{metrics.clickRate}%</td></tr>; })}</tbody>
        </table>
      </div>}
      <div className="flex flex-col xl:flex-row gap-6 flex-1 min-w-0">
        <div className="flex flex-col flex-1 min-w-0">
          <div className="space-y-4 flex-1">
            {sortedCampaigns.length === 0 ? (
              <div className="bg-white rounded-lg p-8 text-center shadow-sm border">
                <Mail className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-600">
                  No campaigns yet. Create your first newsletter to get started!
                </p>
              </div>
            ) : (
              sortedCampaigns.map((campaign) => (
                <CampaignCard
                  key={campaign.id}
                  campaign={campaign}
                  groups={groups}
                  compared={compared.includes(campaign.id)}
                  onCompare={() => setCompared((current) => current.includes(campaign.id) ? current.filter((id) => id !== campaign.id) : [...current, campaign.id])}
                />
              ))
            )}
          </div>
        </div>
        <div className="w-full xl:w-80 shrink-0">
          <TopLeads campaigns={campaigns} />
        </div>
      </div>
    </div>
  );
};

export default CampaignsPage;
