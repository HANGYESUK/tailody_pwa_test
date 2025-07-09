import { create } from "zustand";

export interface HeaderData {
  title?: string | React.ReactNode;
  subTitle?: string;
  isLogo?: boolean;
  showBack?: boolean;
  handleBack?: () => void;
  rightButton?: React.ReactNode;
}

const initialState: HeaderData = {
  isLogo: undefined,
  showBack: undefined,
  title: undefined,
  subTitle: undefined,
};

interface HeaderState {
  headerData: HeaderData;
  isHeaderShow: boolean;
  setHeader: (newData?: HeaderData) => void;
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
