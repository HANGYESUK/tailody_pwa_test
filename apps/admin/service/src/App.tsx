import "./App.css";
import "@repo/ui/dist/index.css";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import MainContainer from "@/MainContainer.tsx";
import UserManagePage from "@/pages/userManage/page.tsx";
import React from "react";
import HouseManagePage from "@/pages/houseManage/page.tsx";
import NotificationManagePage from "@/pages/notificationManage/page.tsx";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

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
  return (
    <QueryClientProvider client={queryClient}>
      <Router>
        <MainContainer>
          <Routes>
            <Route path="/user-manage" element={<UserManagePage />} />
            <Route path="/house-manage" element={<HouseManagePage />} />
            <Route
              path="/notification-manage"
              element={<NotificationManagePage />}
            />
          </Routes>
        </MainContainer>
      </Router>
    </QueryClientProvider>
  );
}

export default App;
