import { create } from 'zustand'

export interface HeaderData {
  title?: string | React.ReactNode
  subTitle?: string
  isLogo?: boolean
  showBack?: boolean
  handleBack?: () => void
  rightButton?: React.ReactNode
}

const initialState: HeaderData = {
  isLogo: undefined,
  showBack: undefined,
  title: undefined,
  subTitle: undefined,
}

interface HeaderState {
  headerData: HeaderData
  setHeader: (newData?: HeaderData) => void
}

export const useHeaderStore = create<HeaderState>((set) => ({
  headerData: initialState,
  setHeader: (newData) =>
    set({
      headerData: newData ? { ...initialState, ...newData } : initialState,
    }),
}))
