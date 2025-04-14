import "./App.css";
import "@repo/ui/dist/index.css";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import MainLayout from "@/components/layout/MainLayout.tsx";
import UserManagePage from "@/pages/userManage/page.tsx";
import React from "react";

function App() {
  return (
    <Router>
      <MainLayout>
        <Routes>
          <Route path="/user-manage" element={<UserManagePage />} />
        </Routes>
      </MainLayout>
    </Router>
  );
}

export default App;
