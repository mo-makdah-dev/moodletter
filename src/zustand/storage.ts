import { create } from "zustand";
import type { StateStorage } from "zustand/middleware";

export const useStorageHealth = create<{ issues: Record<string, string> }>(() => ({ issues: {} }));
const unreadable = new Set<string>();
const record = (value: unknown): value is Record<string, unknown> => typeof value === "object" && value !== null;
const strings = (...values: unknown[]) => values.every((value) => typeof value === "string");
const list = (value: unknown, check: (item: unknown) => boolean): boolean => Array.isArray(value) && value.every(check);
function validUser(value: unknown): boolean {
  return record(value) && strings(value.id, value.name, value.email);
}
function validGroup(value: unknown): boolean {
  return record(value) && strings(value.id, value.name, value.description) && list(value.users, validUser);
}
function validLink(value: unknown): boolean {
  return record(value) && strings(value.id, value.groupId, value.userId, value.userEmail) &&
    typeof value.opened === "boolean" && typeof value.ctaClicked === "boolean";
}
function validEvent(value: unknown): boolean {
  return record(value) && strings(value.id, value.linkId, value.createdAt) &&
    ["open", "click"].includes(String(value.type)) &&
    ["demo-seed", "local-preview", "legacy-simulation"].includes(String(value.source));
}
function validCampaign(value: unknown, version: number): boolean {
  if (!record(value) || !record(value.email) || !record(value.theme)) return false;
  const base = strings(value.id, value.createdAt, value.email.title, value.email.content,
    value.email.actionUrl, value.email.actionLabel, value.theme.mainColor,
    value.theme.secondaryColor, value.theme.textColor) &&
    ["celebration", "urgent", "informative", "other"].includes(String(value.chosenTheme)) && list(value.links, validLink);
  if (version === 0) return base;
  return base && strings(value.updatedAt) && ["draft", "simulated"].includes(String(value.status)) &&
    list(value.groupIds, (id) => strings(id)) && list(value.events, validEvent);
}
function issue(key: string, message: string | null) {
  useStorageHealth.setState((state) => {
    const issues = { ...state.issues };
    if (message) issues[key] = message;
    else delete issues[key];
    return { issues };
  });
}

// Keep failed/corrupt browser storage visible rather than silently claiming a save.
export const browserStorage: StateStorage = {
  getItem(key) {
    try {
      const value = localStorage.getItem(key);
      if (value) {
        const parsed = JSON.parse(value);
        if (!record(parsed) || !record(parsed.state)) throw new Error("Invalid stored envelope");
        const version = typeof parsed.version === "number" ? parsed.version : 0;
        const valid = key === "groups-storage"
          ? version === 0 && list(parsed.state.groups, validGroup)
          : [0, 1].includes(version) && list(parsed.state.campaigns, (campaign) => validCampaign(campaign, version));
        if (!valid) throw new Error("Invalid stored record");
      }
      return value;
    } catch {
      unreadable.add(key);
      issue(key, "Saved data could not be read. Its stored value was preserved; recover or clear it through browser storage tools before saving.");
      return null;
    }
  },
  setItem(key, value) {
    if (unreadable.has(key)) return;
    try {
      localStorage.setItem(key, value);
      issue(key, null);
    } catch {
      issue(key, "Browser storage is unavailable or full. Changes are in memory only and may be lost on refresh.");
    }
  },
  removeItem(key) { localStorage.removeItem(key); },
};
