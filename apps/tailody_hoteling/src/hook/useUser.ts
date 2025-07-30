import { useQuery } from "@tanstack/react-query";
import { getMyInfo } from "@repo/api";
import { useUserStore } from "@/stores/userStore.ts";
import { useEffect } from "react";
import { useNavigate } from "react-router";

// React Query로 user 데이터를 가져오는 훅
export const useUserQuery = () => {
  return useQuery({
    queryKey: ["user", "me"],
    queryFn: async () => {
      const response = await getMyInfo();
      return response.data;
    },
    staleTime: 5 * 60 * 1000, // 5분간 fresh 상태 유지
    gcTime: 10 * 60 * 1000, // 10분간 캐시 유지 (구 cacheTime)
  });
};

// 기본 user 데이터와 상태를 가져오는 훅 (React Query + Zustand)
export const useUser = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("refreshToken");
    navigate("/login");
  };

  const { data: user, isLoading, error, refetch, isError } = useUserQuery();

  const {
    user: storeUser,
    isAuthenticated,
    setUser,
    clearUser,
    updateUser,
    login,
    logout,
  } = useUserStore();

  // React Query 데이터를 Zustand Store에 동기화
  useEffect(() => {
    if (user) {
      setUser(user);
    }
  }, [user, setUser]);

  // 에러 발생 시 로그아웃 처리
  useEffect(() => {
    if (isError) {
      clearUser();
      handleLogout();
    }
  }, [isError, clearUser]);

  // 토큰이 없는 경우 인증되지 않은 상태로 설정
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token && storeUser) {
      clearUser();
    }
  }, [storeUser, clearUser]);

  return {
    user: storeUser, // Store의 데이터를 사용
    isAuthenticated,
    isLoading,
    error,
    refetch,
    setUser,
    clearUser,
    updateUser,
    login,
    logout: () => {
      logout();
      navigate("/manager/login");
    },
  };
};

// 인증이 필요한 컴포넌트에서 사용하는 훅
export const useAuthenticatedUser = () => {
  const { user, isAuthenticated, isLoading } = useUser();
  const navigate = useNavigate();

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      navigate("/manager/login");
    }
  }, [isAuthenticated, isLoading, navigate]);

  return {
    user,
    isAuthenticated,
    isLoading,
  };
};

// 로그인 상태 확인만 하는 훅 (리다이렉트 없음)
export const useAuth = () => {
  const { isAuthenticated, isLoading, user } = useUser();

  return {
    isAuthenticated,
    isLoading,
    user,
  };
};
