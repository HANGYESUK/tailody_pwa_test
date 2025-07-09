import { useQuery } from "@tanstack/react-query";
import { getGroups } from "@repo/api";
import { useGroupsStore } from "@/stores/groupStore.ts";
import { useEffect } from "react";
import { useNavigate } from "react-router";

// React Query로 groups 데이터를 가져오는 훅
export const useGroupsQuery = () => {
  return useQuery({
    queryKey: ["groups"],
    queryFn: async () => {
      const response = await getGroups();
      return response.data;
    },
    staleTime: 5 * 60 * 1000, // 5분간 fresh 상태 유지
    gcTime: 10 * 60 * 1000, // 10분간 캐시 유지 (구 cacheTime)
  });
};

// 기본 groups 데이터와 상태를 가져오는 훅 (React Query + Zustand)
export const useGroups = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("refreshToken");
  };
  const {
    data: groups = [],
    isLoading,
    error,
    refetch,
    isError,
  } = useGroupsQuery();
  const {
    groups: storeGroups,
    selectedGroup,
    setSelectedGroup,
    getGroupsByRole,
    getGroupById,
    setGroups,
  } = useGroupsStore();

  // React Query 데이터를 Zustand Store에 동기화
  useEffect(() => {
    if (groups.length > 0) {
      setGroups(groups);
    }
  }, [groups, setGroups]);

  useEffect(() => {
    if (isError) {
      handleLogout();
      navigate("/login");
    }
  }, [groups, setGroups]);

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
