import { THEME_SETTINGS } from "../../logic/data";
import type { ThemeConfigs } from "../../logic/types";
import { ThemeCard } from "./ThemeCard";

type Props = {
  setSelectedTheme: (theme: ThemeConfigs) => void;
};

export const ThemePicker = ({ setSelectedTheme }: Props) => {
  return (
    <div className="flex flex-col gap-8 w-full items-center">
      <h1 className="text-3xl font-bold">Choose Your Mood</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 w-full">
        {THEME_SETTINGS.map((cfg) => (
          <ThemeCard key={cfg.theme} config={cfg} onSelect={setSelectedTheme} />
        ))}
      </div>
    </div>
  );
};
