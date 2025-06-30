import "@repo/ui/dist/index.css";
import "./App.css";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import LoginPage from "@/pages/(auth)/login/page";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  setAxiosInstance,
  setupWebManageInterceptors,
} from "@/api/tailody_user_interceptors.ts";
import { getApiClient, setProjectInterceptors } from "@repo/api";
import MainLayout from "@/components/layout/MainLayout.tsx";
import FindPassword from "@/pages/(auth)/login/FindPassword.tsx";
import SignUpPage from "@/pages/(auth)/signup/page.tsx";
import SignUpComplete from "@/pages/(auth)/signup/SignupComplete.tsx";
import Home from "@/pages/(user)/home/page.tsx";
import AlertListPage from "@/pages/(user)/alert/page.tsx";
import SignupPetRegister from "@/pages/(auth)/signup/pet-register/page.tsx";
import PetManage from "@/pages/(user)/pet-manage/page.tsx";
import PetDetail from "@/pages/(user)/pet-manage/detail/page.tsx";
import UsageInfo from "@/pages/(user)/usage-info/page.tsx";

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
      <MainLayout>
        <Router>
          <Routes>
            <Route path="/login" element={<LoginPage />} />
            <Route path="/home" element={<Home />} />
            <Route path="/alert" element={<AlertListPage />} />
            <Route path="/find-password" element={<FindPassword />} />
            <Route path="/signup" element={<SignUpPage />} />
            <Route path="/signup-complete" element={<SignUpComplete />} />
            <Route path="/signup-petRegister" element={<SignupPetRegister />} />
            <Route path="/pets-manage" element={<PetManage />} />
            <Route path={"/pets-manage/detail"} element={<PetDetail />} />
            <Route path={"/usage-info"} element={<UsageInfo />} />
          </Routes>
        </Router>
      </MainLayout>
    </QueryClientProvider>
  );
}

export default App;
