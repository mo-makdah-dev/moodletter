import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import { v4 as uuidv4 } from "uuid";
import type { GroupsStore, Group } from "./types";
import { browserStorage } from "./storage";
import { recipientError } from "@/utils/validation";

export const useGroupsStore = create<GroupsStore>()(
  persist(
    (set) => ({
      // Initial state
      groups: [],

      // Actions
      addGroup: (groupData) => {
        if (!groupData.name.trim()) throw new Error("Enter a group name.");
        const newGroup: Group = {
          id: uuidv4(),
          ...groupData, name: groupData.name.trim(), description: groupData.description.trim(),
        };

        set((state) => ({
          groups: [...state.groups, newGroup],
        }));
      },

      updateGroup: (id, updates) => {
        if (updates.name !== undefined && !updates.name.trim()) throw new Error("Enter a group name.");
        set((state) => ({
          groups: state.groups.map((group) =>
            group.id === id ? { ...group, ...updates } : group
          ),
        }));
      },

      deleteGroup: (id) => {
        set((state) => ({
          groups: state.groups.filter((group) => group.id !== id),
        }));
      },

      addUserToGroup: (groupId, user) => {
        set((state) => ({
          groups: state.groups.map((group) =>
            group.id === groupId
              ? { ...group, users: [...group.users, checkedUser(group, user)] }
              : group
          ),
        }));
      },

      updateUserInGroup: (groupId, userId, updates) => {
        set((state) => ({ groups: state.groups.map((group) => group.id !== groupId ? group : {
          ...group, users: group.users.map((user) => user.id === userId ? checkedUser(group, { id: userId, ...updates }) : user),
        }) }));
      },

      removeUserFromGroup: (groupId, userId) => {
        set((state) => ({
          groups: state.groups.map((group) =>
            group.id === groupId
              ? {
                  ...group,
                  users: group.users.filter((user) => user.id !== userId),
                }
              : group
          ),
        }));
      },
    }),
    {
      name: "groups-storage", // unique name for localStorage key
      storage: createJSONStorage(() => browserStorage),
    }
  )
);

function checkedUser(group: Group, user: Group["users"][number]) {
  const error = recipientError(user.name, user.email);
  if (error) throw new Error(error);
  const email = user.email.trim().toLowerCase();
  if (group.users.some((item) => item.id !== user.id && item.email.toLowerCase() === email)) throw new Error("This recipient is already in the group.");
  return { ...user, name: user.name.trim(), email };
}
