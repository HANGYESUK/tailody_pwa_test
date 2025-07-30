import { create } from "zustand";

export interface HeaderStore {
  title?: string | React.ReactNode;
  subTitle?: string;
  isLogo?: boolean;
  showBack?: boolean;
  onBack?: () => void;
  rightButton?: React.ReactNode;
  fixed?: boolean;
}

const initialState: HeaderStore = {
  isLogo: undefined,
  showBack: undefined,
  title: undefined,
  subTitle: undefined,
  fixed: true,
};

interface HeaderState {
  headerData: HeaderStore;
  isHeaderShow: boolean;
  setHeader: (newData?: HeaderStore) => void;
  updateHeaderShow: (show: boolean) => void;
}

export const useHeaderStore = create<HeaderState>((set) => ({
  headerData: initialState,
  isHeaderShow: true, // 기본값은 헤더 표시
  setHeader: (newData) =>
    set({
      headerData: newData ? { ...initialState, ...newData } : initialState,
    }),
  updateHeaderShow: (show) =>
    set({
      isHeaderShow: show,
    }),
}));
