// stores/useNavbarStore.ts
import { create } from "zustand";
import { devtools } from "zustand/middleware";

interface NavbarState {
  isBottomNavbarVisible: boolean;
  showBottomNavbar: () => void;
  hideBottomNavbar: () => void;
  toggleBottomNavbar: () => void;
}

export const useBottomNavStore = create<NavbarState>()(
  devtools(
    (set) => ({
      isBottomNavbarVisible: true, // 기본값: 보임

      showBottomNavbar: () =>
        set({ isBottomNavbarVisible: true }, false, "showBottomNav"),

      hideBottomNavbar: () =>
        set({ isBottomNavbarVisible: false }, false, "hideBottomNav"),

      toggleBottomNavbar: () =>
        set(
          (state) => ({ isBottomNavbarVisible: !state.isBottomNavbarVisible }),
          false,
          "toggleBottomNavbar",
        ),
    }),
    {
      name: "navbar-store", // DevTools에서 표시될 이름
    },
  ),
);
