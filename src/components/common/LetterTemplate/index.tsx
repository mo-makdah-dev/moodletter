import type { LetterTheme } from "@/pages/BuildPage/logic/types";
import { AlertTriangle, GaugeIcon, Globe, PartyPopper } from "lucide-react";
import React from "react";
import { resolveActionUrl } from "@/utils/validation";

export interface LetterTemplateProps {
  mainColor: string;
  secondaryColor: string;
  textColor: string;
  title: string;
  content: React.ReactNode;
  actionUrl: string;
  actionLabel: string;
  theme: LetterTheme;
  onCtaClicked?: () => void;
}

export const LetterTemplate: React.FC<LetterTemplateProps> = ({
  mainColor,
  secondaryColor,
  theme,
  title,
  content,
  actionUrl,
  actionLabel,
  textColor,
  onCtaClicked,
}) => {
  const titleText = title || "Your Newsletter Title";
  const contentText = content || "Your newsletter content will appear here...";
  const actionLabelText = actionLabel || "Call to Action Button";

  const actionUrlObject = resolveActionUrl(actionUrl);
  const isLocal = actionUrlObject?.origin === window.location.origin;
  const allowNavigation =
    actionUrlObject !== null &&
    ["http:", "https:"].includes(actionUrlObject.protocol) &&
    (isLocal || import.meta.env.VITE_ALLOW_EXTERNAL_LINKS === "true");

  const gradient = `linear-gradient(90deg, ${mainColor}, ${secondaryColor})`;

  // Helper function to convert theme to icon
  const getIconFromTheme = (theme: LetterTheme) => {
    if (theme === "celebration") return <PartyPopper color={textColor} />;
    if (theme === "urgent") return <AlertTriangle color={textColor} />;
    if (theme === "informative") return <Globe color={textColor} />;
    return <GaugeIcon color={textColor} />;
  };

  return (
    <div className="w-full h-full flex items-start justify-center bg-white">
      <div className="w-full min-w-0 flex flex-col gap-8 p-2 sm:p-4">
        <div
          className="rounded-t-2xl p-4 sm:p-8 flex items-center justify-center text-center"
          style={{ background: gradient }}
        >
          <div className="flex items-center gap-3 min-w-0">
            <div className="shrink-0" style={{ color: textColor }}>{getIconFromTheme(theme)}</div>
            <h1
              className="text-2xl sm:text-3xl font-bold bg-clip-text text-transparent min-w-0 break-words"
              style={{ backgroundImage: gradient, color: textColor }}
            >
              {titleText}
            </h1>
          </div>
        </div>

        <div className="text-gray-500 italic text-lg text-center px-2 whitespace-pre-wrap break-words">
          {contentText}
        </div>

        <div className="flex justify-center">
          <a
            href={allowNavigation ? actionUrlObject?.href : undefined}
            role="link"
            tabIndex={0}
            title={allowNavigation ? undefined : actionUrlObject ? "External navigation is disabled in this preview. Clicks are recorded locally." : "Enter a valid HTTP(S) or local action URL."}
            target="_blank"
            rel="noreferrer"
            className="max-w-full break-words text-center px-6 py-3 rounded-2xl text-lg font-semibold shadow-sm transition-transform duration-150 hover:scale-[1.02] active:scale-[0.98]"
            style={{ backgroundImage: gradient, color: textColor }}
            onClick={onCtaClicked}
            onKeyDown={(event) => {
              if (!allowNavigation && event.key === "Enter") onCtaClicked?.();
            }}
          >
            {actionLabelText}
          </a>
        </div>
      </div>
    </div>
  );
};
