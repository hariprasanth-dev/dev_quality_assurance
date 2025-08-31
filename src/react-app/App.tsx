import { BrowserRouter as Router, Routes, Route } from "react-router";
import HomePage from "@/react-app/pages/Home";
import TestingPage from "@/react-app/pages/Testing";
import CICDPage from "@/react-app/pages/CICD";
import DocsPage from "@/react-app/pages/Docs";

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/testing" element={<TestingPage />} />
        <Route path="/cicd" element={<CICDPage />} />
        <Route path="/docs" element={<DocsPage />} />
      </Routes>
    </Router>
  );
}
