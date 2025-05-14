import "./App.css";
import "@repo/ui/dist/index.css";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import LoginPage from "@/pages/login/page";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/login" element={<LoginPage />} />
      </Routes>
    </Router>
  );
}

export default App;
