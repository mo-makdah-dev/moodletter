import type { LetterTheme } from "@/pages/BuildPage/logic/types";

// User types
export interface User {
  id: string;
  name: string;
  email: string;
}

// Group types
export interface Group {
  id: string;
  name: string;
  description: string;
  users: User[];
}

// User Link types
export interface UserLink {
  id: string;
  groupId: string;
  userId: string;
  userEmail: string;
  userName?: string;
  opened: boolean;
  ctaClicked: boolean;
}

// Campaign types
export interface EmailContent {
  title: string;
  content: string;
  actionUrl: string;
  actionLabel: string;
}

export interface EmailTheme {
  mainColor: string;
  secondaryColor: string;
  textColor: string;
}

export type CampaignStatus = "draft" | "simulated";
export interface EngagementEvent {
  id: string;
  linkId: string;
  type: "open" | "click";
  createdAt: string;
  source: "demo-seed" | "local-preview" | "legacy-simulation";
}

export interface Campaign {
  id: string;
  createdAt: string;
  chosenTheme: LetterTheme;
  email: EmailContent;
  theme: EmailTheme;
  links: UserLink[];
  status: CampaignStatus;
  updatedAt: string;
  groupIds: string[];
  events: EngagementEvent[];
}

export interface CampaignInput {
  id?: string;
  chosenTheme: LetterTheme;
  email: EmailContent;
  theme: EmailTheme;
  groups: Group[];
}

// Store state types
export interface GroupsState {
  groups: Group[];
}

export interface CampaignsState {
  campaigns: Campaign[];
}

export interface UsersState {
  users: User[];
  currentUser: User | null;
}

// Action types for stores
export interface GroupsActions {
  addGroup: (group: Omit<Group, "id">) => void;
  updateGroup: (id: string, updates: Partial<Omit<Group, "id">>) => void;
  deleteGroup: (id: string) => void;
  addUserToGroup: (groupId: string, user: User) => void;
  removeUserFromGroup: (groupId: string, userId: string) => void;
  updateUserInGroup: (groupId: string, userId: string, user: Omit<User, "id">) => void;
}

export interface CampaignsActions {
  saveCampaign: (input: CampaignInput, simulate: boolean) => string;
  deleteCampaign: (id: string) => void;
  duplicateCampaign: (id: string) => string;
  updateLinkOpened: (linkId: string) => void;
  updateLinkCtaClicked: (linkId: string) => void;
}

// Combined store types
export type GroupsStore = GroupsState & GroupsActions;
export type CampaignsStore = CampaignsState & CampaignsActions;
