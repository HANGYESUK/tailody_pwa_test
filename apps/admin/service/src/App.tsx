import "./App.css";
import "@repo/ui/dist/index.css";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import HomePage from "./pages/Home.tsx";
import MainLayout from "./components/layout/MainLayout.tsx";
import { SidebarProvider } from "@repo/ui";
import SideNavbar from "./components/common/SideNavbar.tsx";

function App() {
  return (
    <Router>
      <SidebarProvider>
        <SideNavbar />
        <MainLayout>
          <Routes>
            <Route path="/" element={<HomePage />} />
          </Routes>
        </MainLayout>
      </SidebarProvider>
    </Router>
  );
}

export default App;
