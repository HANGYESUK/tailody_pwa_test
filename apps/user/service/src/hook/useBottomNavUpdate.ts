import { useEffect } from "react";
import {
  BottomNavHideProps,
  useBottomNavHideStore,
} from "@/stores/bottomNavHide";

export default function useBottomNavUpdate(data: BottomNavHideProps) {
  const setBottomNav = useBottomNavHideStore((state) => state.setBottomNav);

  useEffect(() => {
    setBottomNav(data);
    return () => setBottomNav();
  }, [setBottomNav, data]);
}
