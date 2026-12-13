import { LetterTemplate } from "@/components/common/LetterTemplate";
import type { ThemeConfigs } from "../../logic/types";
import { Pill } from "@/components/common/Pill";
import { useNewsLetterBuilder } from "../../hooks/useNewsLetterBuilder";
import { NewsLetterBuilderForm } from "./NewsLetterBuilderForm";
import { useGroupsStore } from "@/zustand";
import { SendIcon, ArrowLeft } from "lucide-react";
import { ClipLoader } from "react-spinners";
import { Link } from "react-router-dom";

type Props = {
  selectedTheme: ThemeConfigs;
  onBackToThemeSelection: () => void;
};

export const NewsLetterBuilder = ({
  selectedTheme,
  onBackToThemeSelection,
}: Props) => {
  const { groups } = useGroupsStore();
  const {
    title,
    content,
    actionUrl,
    actionLabel,
    isSending,
    resetForm,
    setForm,
    disabled,
    sendNewsLetter,
    setColorIndex,
    selectedColorIndex,
    selectedGroups,
    setGroups,
  } = useNewsLetterBuilder();

  const mainColor = selectedTheme.colors[selectedColorIndex];
  const secondaryColor = selectedTheme.secondaryColors[selectedColorIndex];
  const textColor = selectedTheme.textColors[selectedColorIndex];

  const gradient = `linear-gradient(90deg, ${mainColor}, ${secondaryColor})`;

  return (
    <div className="w-full flex flex-col gap-4">
      <button
        onClick={onBackToThemeSelection}
        className="flex items-center gap-2 text-slate-600 hover:text-slate-800 transition-colors mb-2 cursor-pointer w-fit"
      >
        <ArrowLeft size={16} />
        <span>Back to Theme Selection</span>
      </button>
      <header className="flex items-center justify-between w-full">
        <div className="flex items-center gap-4">
          <h1 className="text-2xl font-bold">Newsletter Builder</h1>
          <Pill label={selectedTheme.title} color={selectedTheme.mainColor} />
        </div>
        <button
          className="rounded-lg text-slate-700 px-4 py-2 flex items-center gap-2 cursor-pointer disabled:opacity-50 disabled:cursor-default"
          style={{ background: gradient }}
          onClick={() => sendNewsLetter(selectedTheme)}
          disabled={disabled}
        >
          {isSending ? (
            <>
              <ClipLoader size={16} color={textColor} />
              <span style={{ color: textColor }}>Sending...</span>
            </>
          ) : (
            <>
              <span style={{ color: textColor }}>Send</span>
              <SendIcon className="w-4 h-4" style={{ color: textColor }} />
            </>
          )}
        </button>
      </header>
      <p className="text-sm text-slate-600">
        Local simulation: Send saves this campaign in your browser. No emails are delivered.
      </p>
      <div className="w-full h-fit flex gap-4">
        <div className="w-1/2 h-180 bg-white border border-slate-200 rounded-2xl p-4">
          {groups.length ? (
            <NewsLetterBuilderForm
              title={title}
              content={content}
              actionLabel={actionLabel}
              actionUrl={actionUrl}
              selectedTheme={selectedTheme}
              setForm={setForm}
              setColorIndex={setColorIndex}
              selectedColorIndex={selectedColorIndex}
              resetForm={resetForm}
              isSending={isSending}
              selectedGroups={selectedGroups}
              setSelectedGroups={setGroups}
              availableGroups={groups}
            />
          ) : (
            <div className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-6 text-center">
              <p className="text-slate-600 mb-3">
                No groups available. Create a group to send newsletters to your
                recipients.
              </p>
              <Link
                to="/recipients"
                className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 transition-colors"
              >
                <svg
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 4v16m8-8H4"
                  />
                </svg>
                Create Group
              </Link>
            </div>
          )}
        </div>
        <div className="w-1/2 h-180 bg-white border border-slate-200 rounded-2xl p-4">
          <p className="text-lg font-semibold mb-4">Live Preview</p>
          <div className="w-full h-[90%] bg-white border border-slate-200 rounded-2xl p-4">
            <LetterTemplate
              mainColor={mainColor}
              secondaryColor={secondaryColor}
              textColor={textColor}
              title={title}
              content={content}
              actionUrl={actionUrl}
              actionLabel={actionLabel}
              theme={selectedTheme.theme}
            />
          </div>
        </div>
      </div>
    </div>
  );
};
