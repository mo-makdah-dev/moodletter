import { useCampaignsStore, useGroupsStore } from "@/zustand";
import { syntheticDataset } from "@/data/synthetic";

export function DemoDataButton() {
  const load = () => {
    const populated = useCampaignsStore.getState().campaigns.length || useGroupsStore.getState().groups.length;
    if (populated && !window.confirm("Replace this browser's campaigns and groups with the fictional demo dataset? This cannot be undone.")) return;
    const demo = syntheticDataset();
    useGroupsStore.setState({ groups: demo.groups });
    useCampaignsStore.setState({ campaigns: demo.campaigns });
  };
  return <button onClick={load} className="rounded-lg border border-orange-300 px-4 py-2 bg-white text-orange-800">Load synthetic demo</button>;
}
