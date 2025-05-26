import "./App.css";
import "@repo/ui/dist/index.css";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import LoginPage from "@/pages/login/page";
import { getApiClient, setProjectInterceptors } from "@repo/api";
import {
  setAxiosInstance,
  setupWebManageInterceptors,
} from "@/api/tailody_manage_interceptors.ts";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useEffect } from "react";
import MainContainer from "@/components/layout/MainLayout.tsx";
import DashboardPage from "@/pages/dashboard/page.tsx";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      retry: false,
      staleTime: 5 * 60 * 1000, // 5분
    },
  },
});

// 인터셉터 초기화 함수를 전역으로 빼서 앱 시작 전에 호출
const initializeInterceptors = () => {
  // 인터셉터 설정
  setProjectInterceptors(() => setupWebManageInterceptors());
  // API 클라이언트 가져오기
  const apiClient = getApiClient();
  // axios 인스턴스 설정
  const axiosInstance = apiClient.getAxiosInstance();
  setAxiosInstance(axiosInstance);
};

// 앱 시작 전에 인터셉터 초기화
initializeInterceptors();

function App() {
  useEffect(() => {
    const isLogin = !!localStorage.getItem("token");

    if (!isLogin && location.pathname === "/") {
      window.location.replace("/login");
    }
  }, []);

  return (
    <QueryClientProvider client={queryClient}>
      <Router>
        <MainContainer>
          <Routes>
            <Route path="/login" element={<LoginPage />} />
            <Route path="/home" element={<DashboardPage />} />
          </Routes>
        </MainContainer>
      </Router>
    </QueryClientProvider>
  );
}

export default App;
