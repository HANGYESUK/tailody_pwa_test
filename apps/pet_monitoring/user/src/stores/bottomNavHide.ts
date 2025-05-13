import { create } from "zustand";

export interface BottomNavHideProps {
  isShow: boolean;
}

const initialState: BottomNavHideProps = {
  isShow: true,
};

interface BottomNavHideState {
  bottomNavData: BottomNavHideProps;
  setBottomNav: (newData?: BottomNavHideProps) => void;
}

export const useBottomNavHideStore = create<BottomNavHideState>((set) => ({
  bottomNavData: initialState,
  setBottomNav: (newData) =>
    set({
      bottomNavData: newData ? { ...initialState, ...newData } : initialState,
    }),
}));
