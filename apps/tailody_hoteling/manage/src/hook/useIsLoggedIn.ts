import { useState, useEffect } from "react";

export function useIsLoggedIn() {
  const [isLoggedIn, setIsLoggedIn] = useState<boolean | null>(null); // null: 로딩 상태

  useEffect(() => {
    console.log("useIsLoggedIn");
    const token = localStorage.getItem("token");
    console.log("isToken", !!token);
    setIsLoggedIn(!!token);
  }, []);

  return isLoggedIn;
}
