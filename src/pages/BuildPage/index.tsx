import type { ThemeConfigs } from "@/pages/BuildPage/logic/types";
import { useState } from "react";
import { ThemePicker } from "./components/ThemePicker";
import { NewsLetterBuilder } from "./components/NewsLetterBuilder";
import { THEME_SETTINGS } from "./logic/data";
import { useCampaignsStore } from "@/zustand";
import { Link, useSearchParams } from "react-router-dom";

const BuildPage = () => {
  const [params] = useSearchParams();
  const campaignId = params.get("campaign");
  return <BuildPageContent key={campaignId ?? "new"} campaignId={campaignId} />;
};

// The editor and its palette belong to one route's campaign, including browser
// back/forward navigation between an existing campaign and a new composition.
const BuildPageContent = ({ campaignId }: { campaignId: string | null }) => {
  const campaign = useCampaignsStore((state) => state.campaigns.find((item) => item.id === campaignId));
  const [selectedTheme, setSelectedTheme] = useState<ThemeConfigs | null>(() => THEME_SETTINGS.find((theme) => theme.theme === campaign?.chosenTheme) ?? null);

  const handleBackToThemeSelection = () => {
    setSelectedTheme(null);
  };

  if (campaignId && !campaign) return <div className="p-8 space-y-4"><h1 className="text-2xl font-bold">Campaign Not Found</h1><Link to="/" className="text-blue-700">Start a new campaign</Link></div>;

  return (
    <div className="flex w-full p-4 md:p-8">
      {selectedTheme ? (
        <NewsLetterBuilder
          selectedTheme={selectedTheme}
          onBackToThemeSelection={handleBackToThemeSelection}
        />
      ) : (
        <ThemePicker setSelectedTheme={setSelectedTheme} />
      )}
    </div>
  );
};

export default BuildPage;
