import "@repo/ui/dist/index.css";
import "react-calendar-timeline/dist/style.css";
import "./App.css";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  setAxiosInstance,
  setupWebManageInterceptors,
} from "@/api/tailody_hoteling_interceptors.ts";
import { getApiClient, setProjectInterceptors } from "@repo/api";
import InitPage from "@/pages/init/page.tsx";
import ManagerLoginPage from "@/pages/(manager)/(auth)/login/page.tsx";
import CustomerLoginPage from "@/pages/(customer)/auth/login/page.tsx";
import ManagerHouseManagePage from "@/pages/(manager)/(user)/houseManage/page.tsx";
import CustomerHomePage from "@/pages/(customer)/user/home/page.tsx";
import CustomerUsageInfoPage from "@/pages/(customer)/user/usage-info/page.tsx";
import CustomerPetDetailPage from "@/pages/(customer)/user/pet-manage/detail/page.tsx";
import CustomerPetManagePage from "@/pages/(customer)/user/pet-manage-mig/page.tsx";
import CustomerAlertListPage from "@/pages/(customer)/user/alert/page.tsx";
import ManagerDashboardPage from "@/pages/(manager)/(user)/dashboard/page.tsx";
import ManagerUserManagePage from "@/pages/(manager)/(user)/userManage/page.tsx";
import ManagerContainer from "@/pages/(manager)/ManagerContainer.tsx";
import CustomerContainer from "@/pages/(customer)/CustomerContainer.tsx";
import ManagerRequestManagePage from "@/pages/(manager)/(user)/requestManage/page.tsx";
import ManagerBranchInfoManagePage from "@/pages/(manager)/(user)/branchInfoManage/page.tsx";
import CustomerForUsePage from "@/pages/(customer)/user/for-use/page.tsx";
import CustomerForUseDetailPage from "@/pages/(customer)/user/for-use/components/ForUseDetail.tsx";
import CustomerForUseCompletePage from "@/pages/(customer)/user/for-use/components/ForUseComplete.tsx";
import ManagerChatManagePage from "@/pages/(manager)/(user)/chatManage/page.tsx";
import CustomerChatPage from "@/pages/(customer)/user/chat/page.tsx";
import ChatDetail from "@/pages/(customer)/user/chat/components/ChatDetail.tsx";
import CustomerSignUpPage from "@/pages/(customer)/auth/signup/page.tsx";
import CustomerFindPassword from "@/pages/(customer)/auth/login/FindPassword.tsx";
import { ConnectionProvider } from "@/context/ConnectionContext.tsx";
import CustomerSignupPetRegister from "@/pages/(customer)/auth/signup/pet-register/page.tsx";
import CustomerSignUpComplete from "@/pages/(customer)/auth/signup/SignupComplete.tsx";
import ManagerPetManagePage from "@/pages/(manager)/(user)/petManage/page.tsx";
import ManagerScheduleManagePage from "@/pages/(manager)/(user)/scheduleManage";
import CustomerMyPage from "@/pages/(customer)/user/mypage/page.tsx";
import UsageHistoryPage from "@/pages/(customer)/user/usage-history/page.tsx";
import ScheduleManagePage from "@/pages/(customer)/user/schedule-manage/page.tsx";
import CustomerReservationPage from "@/pages/(customer)/user/reservation/page.tsx";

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
      <Router basename="/">
        <Routes>
          {/* 루트 경로 */}
          <Route path="/" element={<InitPage />} />

          {/* Customer 라우트들 */}
          <Route path="/customer/login" element={<CustomerLoginPage />} />

          <Route
            path={"/customer/auth/*"}
            element={
              <CustomerContainer>
                <Routes>
                  <Route
                    path="find-password"
                    element={<CustomerFindPassword />}
                  />
                  <Route path="signup" element={<CustomerSignUpPage />} />
                  <Route
                    path="signup-petRegister"
                    element={<CustomerSignupPetRegister />}
                  />
                  <Route
                    path="signup-complete"
                    element={<CustomerSignUpComplete />}
                  />
                </Routes>
              </CustomerContainer>
            }
          />

          <Route
            path="/customer/*"
            element={
              <ConnectionProvider>
                <CustomerContainer>
                  <Routes>
                    <Route path="home" element={<CustomerHomePage />} />
                    <Route path="alert" element={<CustomerAlertListPage />} />
                    <Route
                      path="pet-manage"
                      element={<CustomerPetManagePage />}
                    />
                    <Route
                      path="pet-manage/detail"
                      element={<CustomerPetDetailPage />}
                    />
                    <Route
                      path="usage-info"
                      element={<CustomerUsageInfoPage />}
                    />

                    <Route path="for-use" element={<CustomerForUsePage />} />
                    <Route
                      path="for-use/detail"
                      element={<CustomerForUseDetailPage />}
                    />

                    <Route
                      path="for-use/complete"
                      element={<CustomerForUseCompletePage />}
                    />

                    {/*마이페이지*/}
                    <Route path="mypage" element={<CustomerMyPage />} />

                    {/*이용내역*/}
                    <Route
                      path="usage-history"
                      element={<UsageHistoryPage />}
                    />

                    {/*예약관리*/}
                    <Route
                      path="schedule-manage"
                      element={<ScheduleManagePage />}
                    />

                    {/*예약프로세스*/}
                    <Route
                      path="reservation"
                      element={<CustomerReservationPage />}
                    />

                    <Route path="chat" element={<CustomerChatPage />} />

                    <Route path="chat/detail" element={<ChatDetail />} />

                    {/* 추가 고객 라우트들은 여기에 추가 */}
                  </Routes>
                </CustomerContainer>
              </ConnectionProvider>
            }
          />

          {/* Manager 라우트들 */}
          <Route path="/manager/login" element={<ManagerLoginPage />} />
          <Route
            path="/manager/*"
            element={
              <ConnectionProvider>
                <ManagerContainer>
                  <Routes>
                    <Route path="home" element={<ManagerDashboardPage />} />
                    <Route
                      path="schedule-manage"
                      element={<ManagerScheduleManagePage />}
                    />
                    <Route
                      path="house-manage"
                      element={<ManagerHouseManagePage />}
                    />
                    <Route
                      path="house-manage/detail"
                      element={<ManagerHouseManagePage />}
                    />
                    <Route
                      path="house-manage/detail/:tab"
                      element={<ManagerHouseManagePage />}
                    />
                    <Route
                      path="pet-manage"
                      element={<ManagerPetManagePage />}
                    />
                    <Route
                      path="pet-manage/detail"
                      element={<ManagerPetManagePage />}
                    />
                    <Route
                      path="pet-manage/detail/:tab"
                      element={<ManagerPetManagePage />}
                    />
                    <Route
                      path="user-manage"
                      element={<ManagerUserManagePage />}
                    />
                    <Route
                      path="/user-manage/detail"
                      element={<ManagerUserManagePage />}
                    />
                    <Route
                      path="/user-manage/detail/:tab"
                      element={<ManagerUserManagePage />}
                    />
                    <Route
                      path="request-manage"
                      element={<ManagerRequestManagePage />}
                    />
                    <Route
                      path="branchInfo-manage"
                      element={<ManagerBranchInfoManagePage />}
                    />
                    <Route
                      path="chat-manage"
                      element={<ManagerChatManagePage />}
                    />
                  </Routes>
                </ManagerContainer>
              </ConnectionProvider>
            }
          />
        </Routes>
      </Router>
    </QueryClientProvider>
  );
}

export default App;
