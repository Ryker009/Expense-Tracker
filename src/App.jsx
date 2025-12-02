import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import LandingPage from "./pages/LandingPage";
import ExpenseTracker from "./pages/ExpenseTracker";

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/tracker" element={<ExpenseTracker />} />
      </Routes>
    </Router>
  );
}