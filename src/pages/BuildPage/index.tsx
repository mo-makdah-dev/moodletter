import type { ThemeConfigs } from "@/pages/BuildPage/logic/types";
import { useState } from "react";
import { ThemePicker } from "./components/ThemePicker";
import { NewsLetterBuilder } from "./components/NewsLetterBuilder";
import { THEME_SETTINGS } from "./logic/data";
import { useCampaignsStore } from "@/zustand";
import { useSearchParams } from "react-router-dom";

const BuildPage = () => {
  const [params] = useSearchParams();
  const campaign = useCampaignsStore((state) => state.campaigns.find((item) => item.id === params.get("campaign")));
  const [selectedTheme, setSelectedTheme] = useState<ThemeConfigs | null>(() => THEME_SETTINGS.find((theme) => theme.theme === campaign?.chosenTheme) ?? null);

  const handleBackToThemeSelection = () => {
    setSelectedTheme(null);
  };

  return (
    <div className="flex w-full p-4 md:p-8">
      {selectedTheme ? (
        <NewsLetterBuilder
          key={params.get("campaign") ?? "new"}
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
