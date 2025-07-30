import { create } from "zustand";
import { devtools } from "zustand/middleware";
import { getGroups, getMyGroups, MEMBER_ROLE_ENUM } from "@repo/api";

export type Group = {
  id: number;
  name: string;
  description: string;
  contactPhone: string;
  location: string | null;
  petWeightLimitKg: number | null;
  nodeCount?: number | null;
  startTime: string;
  endTime: string;
  timezone: string;
  memberRole: MEMBER_ROLE_ENUM | null;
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
  setGroups: (groups: Group[]) => void;
  initializeSelectedGroup: () => void; // 초기화 함수 추가

  // Selectors
  getGroupById: (id: number) => Group | undefined;
  getGroupsByRole: (role: MEMBER_ROLE_ENUM) => Group[];
}

// localStorage 키 상수
const SELECTED_GROUP_KEY = "selectedGroup";

// localStorage 유틸리티 함수들
const saveSelectedGroupToStorage = (group: Group | null) => {
  try {
    if (group) {
      localStorage.setItem(SELECTED_GROUP_KEY, JSON.stringify(group));
    } else {
      localStorage.removeItem(SELECTED_GROUP_KEY);
    }
  } catch (error) {
    console.warn("Failed to save selected group to localStorage:", error);
  }
};

const loadSelectedGroupFromStorage = (): Group | null => {
  try {
    const stored = localStorage.getItem(SELECTED_GROUP_KEY);
    return stored ? JSON.parse(stored) : null;
  } catch (error) {
    console.warn("Failed to load selected group from localStorage:", error);
    return null;
  }
};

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
            groups: response.data?.content || [],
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
            groups: response.data?.content,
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
        // localStorage에 저장
        saveSelectedGroupToStorage(group);
      },

      // React Query 데이터를 Store에 설정하는 액션
      setGroups: (groups) => {
        set({
          groups,
          lastFetchTime: Date.now(),
        });
      },

      // 저장된 그룹을 복원하거나 첫 번째 그룹을 선택하는 초기화 함수
      initializeSelectedGroup: () => {
        const { groups, selectedGroup } = get();

        if (selectedGroup || groups.length === 0) {
          return; // 이미 선택된 그룹이 있거나 그룹이 없으면 아무것도 하지 않음
        }

        // localStorage에서 저장된 그룹 복원 시도
        const storedGroup = loadSelectedGroupFromStorage();

        if (storedGroup) {
          // 저장된 그룹이 현재 그룹 목록에 있는지 확인
          const foundGroup = groups.find(
            (group) => group.id === storedGroup.id,
          );
          if (foundGroup) {
            set({ selectedGroup: foundGroup });
            return;
          }
        }

        // 저장된 그룹이 없거나 유효하지 않으면 첫 번째 그룹 선택
        if (groups.length > 0) {
          const firstGroup = groups[0];
          set({ selectedGroup: firstGroup });
          saveSelectedGroupToStorage(firstGroup);
        }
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
