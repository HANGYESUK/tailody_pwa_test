import { useQuery } from "@tanstack/react-query";
import { getGroups } from "@repo/api";
import { useGroupsStore } from "@/stores/allGroupStore.ts";
import { useEffect } from "react";
import { useNavigate } from "react-router";

// React Query로 groups 데이터를 가져오는 훅
export const useGroupsQuery = () => {
  return useQuery({
    queryKey: ["getGroups"],
    queryFn: async () => {
      const response = await getGroups();
      return response.data;
    },
    staleTime: 5 * 60 * 1000, // 5분간 fresh 상태 유지
    gcTime: 10 * 60 * 1000, // 10분간 캐시 유지 (구 cacheTime)
  });
};

// 기본 groups 데이터와 상태를 가져오는 훅 (React Query + Zustand)
export const useAllGroups = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("refreshToken");
    // 로그아웃 시 선택된 그룹도 삭제
    localStorage.removeItem("selectedGroup");
  };

  const { data: groups, isLoading, error, refetch, isError } = useGroupsQuery();

  const {
    groups: storeGroups,
    selectedGroup,
    setSelectedGroup,
    getGroupsByRole,
    getGroupById,
    setGroups,
    initializeSelectedGroup, // 새로 추가된 함수
  } = useGroupsStore();

  // React Query 데이터를 Zustand Store에 동기화
  useEffect(() => {
    if (groups && groups.content.length > 0) {
      setGroups(groups.content);
    }
  }, [groups, setGroups]);

  // 그룹 데이터가 로드된 후 선택된 그룹 초기화
  useEffect(() => {
    if (groups && groups.content.length > 0) {
      initializeSelectedGroup();
    }
  }, [groups, initializeSelectedGroup]);

  useEffect(() => {
    if (isError) {
      handleLogout();
      navigate("/login");
    }
  }, [isError, navigate]);

  return {
    groups: storeGroups, // Store의 데이터를 사용
    selectedGroup,
    isLoading,
    error,
    refetch,
    setSelectedGroup,
    getGroupsByRole,
    getGroupById,
  };
};
