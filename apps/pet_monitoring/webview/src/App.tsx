import "./App.css";
import "@repo/ui/dist/index.css";
import MainLayout from "@/components/layout/MainLayout.tsx";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import LoginPage from "@/pages/(auth)/login/page.tsx";
import SignUpPage from "@/pages/(auth)/signup/page.tsx";
import FindPasswordPage from "@/pages/(auth)/find-password/page.tsx";
import FindEmailPage from "@/pages/(auth)/find-email/page.tsx";
import PetManage from "@/pages/(user)/pet-manage/page.tsx";
import SignUpComplete from "@/pages/(auth)/signup_complete/page.tsx";
import HomePage from "@/pages/(user)/home/page.tsx";
import MyPage from "@/pages/(auth)/mypage/page.tsx";
import HouseManage from "@/pages/(user)/house-manage/page.tsx";
import PetDetail from "@/pages/(user)/pet-manage/detail/page.tsx";
import HouseDetail from "@/pages/(user)/house-manage/detail/page.tsx";
import NotificationSettingsPage from "@/pages/(auth)/mypage/notifiSettings/page.tsx";
import UserSettingPage from "@/pages/(auth)/mypage/userSettings/page.tsx";
import DeleteAccount from "@/pages/(auth)/mypage/userSettings/DeleteAcount.tsx";
import ResetPasswordPage from "@/pages/(auth)/find-password/ResetPassword.tsx";
import ConfirmPasswordPage from "@/pages/(auth)/mypage/userSettings/ConfirmPassword.tsx";
import EnvChartPage from "@/pages/(user)/env-chart/page.tsx";
import AlertListPage from "@/pages/(user)/alert/page.tsx";
import ReportListPage from "@/pages/(user)/report/page.tsx";

function App() {
  return (
    <Router>
      <MainLayout>
        <Routes>
          <Route path="/home" element={<HomePage />} />
          <Route path="/mypage" element={<MyPage />} />
          <Route path="/mypage/users-setting" element={<UserSettingPage />} />
          <Route
            path="/mypage/user-setting/delete-account"
            element={<DeleteAccount />}
          />
          <Route
            path="/mypage/user-setting/confirm-password"
            element={<ConfirmPasswordPage />}
          />
          <Route
            path="/mypage/notifi-setting"
            element={<NotificationSettingsPage />}
          />

          <Route path="/login" element={<LoginPage />} />
          <Route path="/signup" element={<SignUpPage />} />
          <Route path="/signup_complete" element={<SignUpComplete />} />
          <Route path="/find-password" element={<FindPasswordPage />} />
          <Route
            path="/find-password/password-reset"
            element={<ResetPasswordPage />}
          />
          <Route path="/find-email" element={<FindEmailPage />} />
          <Route path="/pets-manage" element={<PetManage />} />
          <Route path={"/pets-manage/detailModal"} element={<PetDetail />} />
          <Route path="/houses-manage" element={<HouseManage />} />
          <Route path="/houses-manage/detail" element={<HouseDetail />} />
          <Route path="/env-chart" element={<EnvChartPage />} />
          <Route path="/alert" element={<AlertListPage />} />
          <Route path="/report" element={<ReportListPage />} />
        </Routes>
      </MainLayout>
    </Router>
  );
}

export default App;
