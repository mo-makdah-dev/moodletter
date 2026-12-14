import { LetterTemplate } from "@/components/common/LetterTemplate";
import type { ThemeConfigs } from "../../logic/types";
import { Pill } from "@/components/common/Pill";
import { useNewsLetterBuilder } from "../../hooks/useNewsLetterBuilder";
import { NewsLetterBuilderForm } from "./NewsLetterBuilderForm";
import { useGroupsStore } from "@/zustand";
import { SendIcon, ArrowLeft } from "lucide-react";
import { ClipLoader } from "react-spinners";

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
    saveDraft, editingSimulated, error,
  } = useNewsLetterBuilder(selectedTheme);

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
      <header className="flex flex-wrap gap-4 items-center justify-between w-full">
        <div className="flex items-center gap-4">
          <h1 className="text-2xl font-bold">Newsletter Builder</h1>
          <Pill label={selectedTheme.title} color={selectedTheme.mainColor} />
        </div>
        <div className="flex gap-3">
        <button className="rounded-lg border px-4 py-2" onClick={saveDraft} disabled={!title.trim()}>
          {editingSimulated ? "Save Changes" : "Save Draft"}
        </button>
        {!editingSimulated && <button
          className="rounded-lg text-slate-700 px-4 py-2 flex items-center gap-2 cursor-pointer disabled:opacity-50 disabled:cursor-default"
          style={{ background: gradient }}
          onClick={sendNewsLetter}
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
        </button>}
        </div>
      </header>
      <p className="text-sm text-slate-600">
        Local simulation: Send saves this campaign in your browser. No emails are delivered.
      </p>
      {editingSimulated && <p>Editing simulated content preserves its original audience and engagement. Duplicate it to send a new version.</p>}
      {error && <p role="alert" className="text-red-700">{error}</p>}
      <div className="w-full grid grid-cols-1 xl:grid-cols-2 gap-4">
        <div className="min-w-0 bg-white border border-slate-200 rounded-2xl p-4">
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
              isSending={isSending || editingSimulated}
              selectedGroups={selectedGroups}
              setSelectedGroups={setGroups}
              availableGroups={groups}
            />
          {!groups.length && <p className="mt-4 text-sm">Save a draft now; create recipient groups on the Recipients page before simulating delivery.</p>}
        </div>
        <div className="min-w-0 bg-white border border-slate-200 rounded-2xl p-4">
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
