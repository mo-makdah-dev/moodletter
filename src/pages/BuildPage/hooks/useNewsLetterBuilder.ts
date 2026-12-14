import { useState } from "react";
import { useCampaignsStore, useGroupsStore } from "@/zustand";
import { useNavigate, useSearchParams } from "react-router-dom";
import type { ThemeConfigs } from "../logic/types";
import type { Group } from "@/zustand";
import { validActionUrl } from "@/utils/validation";
import { useStorageHealth } from "@/zustand/storage";

export const useNewsLetterBuilder = (selectedTheme: ThemeConfigs) => {
  const [params] = useSearchParams();
  const { campaigns, saveCampaign } = useCampaignsStore();
  const { groups } = useGroupsStore();
  const original = campaigns.find((campaign) => campaign.id === params.get("campaign"));
  const navigate = useNavigate();
  const [title, setTitle] = useState(original?.email.title ?? "");
  const [content, setContent] = useState(original?.email.content ?? "");
  const [actionUrl, setActionUrl] = useState(original?.email.actionUrl ?? "");
  const [actionLabel, setActionLabel] = useState(original?.email.actionLabel ?? "");
  const [selectedColorIndex, setSelectedColorIndex] = useState(() => Math.max(0, selectedTheme.colors.findIndex((color) => color === original?.theme.mainColor)));
  const [selectedGroupIds, setSelectedGroupIds] = useState(original?.groupIds ?? []);
  const [error, setError] = useState("");
  const [savedId, setSavedId] = useState(original?.id);
  const selectedGroups = groups.filter((group) => selectedGroupIds.includes(group.id));
  const editingSimulated = original?.status === "simulated";
  const missingCampaign = params.has("campaign") && !original;
  const resetForm = () => {
    setTitle(""); setContent(""); setActionUrl(""); setActionLabel("");
    setSelectedColorIndex(0); setSelectedGroupIds([]); setError("");
  };
  const setForm = (item: "title" | "content" | "actionUrl" | "actionLabel", value: string) => {
    ({ title: setTitle, content: setContent, actionUrl: setActionUrl, actionLabel: setActionLabel })[item](value);
  };
  const save = (simulate: boolean) => {
    setError("");
    if (missingCampaign) { setError("This campaign was removed. Start a new newsletter."); return; }
    try {
      const id = saveCampaign({ id: savedId, chosenTheme: selectedTheme.theme,
        email: { title: title.trim(), content, actionUrl: actionUrl.trim(), actionLabel: actionLabel.trim() },
        theme: { mainColor: selectedTheme.colors[selectedColorIndex], secondaryColor: selectedTheme.secondaryColors[selectedColorIndex], textColor: selectedTheme.textColors[selectedColorIndex] },
        groups: selectedGroups }, simulate);
      setSavedId(id);
      if (useStorageHealth.getState().issues["campaigns-storage"]) { setError("Campaign is in memory only. Resolve the storage warning before leaving this page."); return; }
      navigate("/campaigns");
    } catch (cause) { setError(cause instanceof Error ? cause.message : "Could not save this campaign."); }
  };
  return {
    title, content, actionUrl, actionLabel, selectedColorIndex, selectedGroups,
    resetForm, setForm, setColorIndex: setSelectedColorIndex,
    setGroups: (values: Group[]) => setSelectedGroupIds(values.map((group) => group.id)),
    sendNewsLetter: () => save(true), saveDraft: () => save(false),
    isSending: false, editingSimulated, error,
    disabled: missingCampaign || editingSimulated || !title.trim() || !content.trim() || !actionLabel.trim() || !validActionUrl(actionUrl) || !selectedGroups.some((group) => group.users.length),
  };
};
