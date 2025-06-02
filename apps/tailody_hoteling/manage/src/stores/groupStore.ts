import { create } from "zustand";
import { devtools } from "zustand/middleware";
import { MEMBER_ROLE_ENUM } from "@repo/api/@types/group.ts";
import { getGroups } from "@repo/api";

export type Group = {
  id: number;
  name: string;
  description: string;
  memberRole: MEMBER_ROLE_ENUM;
  createdAt: string;
  updatedAt: string;
};

interface GroupsState {
  // State
  groups: Group[];
  selectedGroup: Group | null;
  isLoading: boolean;
  error: string | null;
  lastFetchTime: number | null;

  // Actions
  fetchGroups: () => Promise<void>;
  refetchGroups: () => Promise<void>;
  setSelectedGroup: (group: Group | null) => void;
  setGroups: (groups: Group[]) => void; // 추가된 액션

  // Selectors
  getGroupById: (id: number) => Group | undefined;
  getGroupsByRole: (role: MEMBER_ROLE_ENUM) => Group[];
}

export const useGroupsStore = create<GroupsState>()(
  devtools(
    (set, get) => ({
      // Initial state
      groups: [],
      selectedGroup: null,
      isLoading: false,
      error: null,
      lastFetchTime: null,

      // Actions
      fetchGroups: async () => {
        set({ isLoading: true, error: null });

        try {
          const response = await getGroups();
          set({
            groups: response.data,
            isLoading: false,
            lastFetchTime: Date.now(),
          });
        } catch (error) {
          set({
            error:
              error instanceof Error ? error.message : "Failed to fetch groups",
            isLoading: false,
          });
        }
      },

      refetchGroups: async () => {
        set({ isLoading: true, error: null });

        try {
          const response = await getGroups();
          set({
            groups: response.data,
            isLoading: false,
            lastFetchTime: Date.now(),
          });
        } catch (error) {
          set({
            error:
              error instanceof Error
                ? error.message
                : "Failed to refetch groups",
            isLoading: false,
          });
        }
      },

      setSelectedGroup: (group) => {
        set({ selectedGroup: group });
      },

      // React Query 데이터를 Store에 설정하는 액션
      setGroups: (groups) => {
        set({
          groups,
          lastFetchTime: Date.now(),
        });
      },

      // Selectors
      getGroupById: (id) => {
        return get().groups.find((group) => group.id === id);
      },

      getGroupsByRole: (role) => {
        return get().groups.filter((group) => group.memberRole === role);
      },
    }),
    {
      name: "groups-store", // devtools에서 표시될 이름
    },
  ),
);
