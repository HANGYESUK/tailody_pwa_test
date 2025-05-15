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
import { getConfigStatus } from "@repo/api/apiConfig.ts";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      retry: false,
      staleTime: 5 * 60 * 1000, // 5분
    },
  },
});

function App() {
  useEffect(() => {
    // 컴포넌트 마운트 후에 인터셉터 설정

    // 인터셉터 설정
    setProjectInterceptors(() => setupWebManageInterceptors());

    // API 클라이언트 가져오기
    const apiClient = getApiClient();

    // axios 인스턴스 설정
    const axiosInstance = apiClient.getAxiosInstance();
    setAxiosInstance(axiosInstance);
  }, []);

  return (
    <QueryClientProvider client={queryClient}>
      <Router>
        <Routes>
          <Route path="/login" element={<LoginPage />} />
        </Routes>
      </Router>
    </QueryClientProvider>
  );
}

export default App;
