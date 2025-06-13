import "./App.css";
import "@repo/ui/dist/index.css";
import {
  BrowserRouter as Router,
  Navigate,
  Route,
  Routes,
} from "react-router-dom";
import LoginPage from "@/pages/login/page";
import { getApiClient, setProjectInterceptors } from "@repo/api";
import {
  setAxiosInstance,
  setupWebManageInterceptors,
} from "@/api/tailody_manage_interceptors.ts";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import MainContainer from "@/components/layout/MainLayout.tsx";
import DashboardPage from "@/pages/dashboard/page.tsx";
import HouseManage from "@/pages/houseManage/page.tsx";
import { DefaultLayout } from "@repo/ui";
import UserManage from "@/pages/userManage/page.tsx";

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
  try {
    // 인터셉터 설정
    setProjectInterceptors(() => setupWebManageInterceptors());
    // API 클라이언트 가져오기
    const apiClient = getApiClient();
    // axios 인스턴스 설정
    const axiosInstance = apiClient.getAxiosInstance();
    setAxiosInstance(axiosInstance);
  } catch (error) {
    console.error("인터셉터 초기화 실패:", error);
  }
};

// 앱 시작 전에 인터셉터 초기화
initializeInterceptors();

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <DefaultLayout>
        <Router>
          <Routes>
            <Route path="/login" element={<LoginPage />} />
            <>
              <Route path="/" element={<Navigate to="/home" replace />} />
              <Route
                path="/*"
                element={
                  <MainContainer>
                    <Routes>
                      <Route path="/home" element={<DashboardPage />} />
                      <Route path="/house-manage" element={<HouseManage />} />
                      <Route
                        path="/house-manage/detail"
                        element={<HouseManage />}
                      />
                      <Route
                        path="/house-manage/detail/:tab"
                        element={<HouseManage />}
                      />
                      <Route path="/user-manage" element={<UserManage />} />
                      <Route
                        path="/user-manage/detail"
                        element={<UserManage />}
                      />
                      <Route
                        path="/user-manage/detail/:tab"
                        element={<UserManage />}
                      />
                      <Route
                        path="/notification-manage"
                        element={<div>알림 관리 페이지</div>}
                      />
                      {/* 잘못된 경로는 /home으로 리다이렉트 */}
                      <Route
                        path="*"
                        element={<Navigate to="/home" replace />}
                      />
                    </Routes>
                  </MainContainer>
                }
              />
            </>
          </Routes>
        </Router>
      </DefaultLayout>
    </QueryClientProvider>
  );
}

export default App;
