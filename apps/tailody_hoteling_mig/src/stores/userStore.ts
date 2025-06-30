import { create } from "zustand";
import { devtools } from "zustand/middleware";
import { getMyInfo, GetMyInfoResponse } from "@repo/api";

export type User = GetMyInfoResponse;

interface UserState {
  // State
  user: User | null;
  isLoading: boolean;
  error: string | null;
  lastFetchTime: number | null;
  isAuthenticated: boolean;

  // Actions
  fetchUser: () => Promise<void>;
  refetchUser: () => Promise<void>;
  setUser: (user: User | null) => void;
  clearUser: () => void;
  updateUser: (updates: Partial<User>) => void;

  // Auth actions
  login: (user: User) => void;
  logout: () => void;
}

export const useUserStore = create<UserState>()(
  devtools(
    (set, get) => ({
      // Initial state
      user: null,
      isLoading: false,
      error: null,
      lastFetchTime: null,
      isAuthenticated: false,

      // Actions
      fetchUser: async () => {
        set({ isLoading: true, error: null });

        try {
          const response = await getMyInfo();
          set({
            user: response.data,
            isLoading: false,
            lastFetchTime: Date.now(),
            isAuthenticated: true,
          });
        } catch (error) {
          set({
            error:
              error instanceof Error
                ? error.message
                : "Failed to fetch user info",
            isLoading: false,
            isAuthenticated: false,
          });
        }
      },

      refetchUser: async () => {
        set({ isLoading: true, error: null });

        try {
          const response = await getMyInfo();
          set({
            user: response.data,
            isLoading: false,
            lastFetchTime: Date.now(),
            isAuthenticated: true,
          });
        } catch (error) {
          set({
            error:
              error instanceof Error
                ? error.message
                : "Failed to refetch user info",
            isLoading: false,
            isAuthenticated: false,
          });
        }
      },

      setUser: (user) => {
        set({
          user,
          lastFetchTime: Date.now(),
          isAuthenticated: !!user,
        });
      },

      clearUser: () => {
        set({
          user: null,
          error: null,
          lastFetchTime: null,
          isAuthenticated: false,
        });
      },

      updateUser: (updates) => {
        const currentUser = get().user;
        if (currentUser) {
          set({
            user: { ...currentUser, ...updates },
            lastFetchTime: Date.now(),
          });
        }
      },

      // Auth actions
      login: (user) => {
        set({
          user,
          isAuthenticated: true,
          error: null,
          lastFetchTime: Date.now(),
        });
      },

      logout: () => {
        set({
          user: null,
          isAuthenticated: false,
          error: null,
          lastFetchTime: null,
        });
        // Clear tokens from localStorage
        localStorage.removeItem("token");
        localStorage.removeItem("refreshToken");
      },
    }),
    {
      name: "user-store", // devtools에서 표시될 이름
    },
  ),
);
