import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import TraderDashboard from "./pages/TraderDashboard.jsx";
import RiskDashboard from "./pages/RiskDashboard";
import PrivateRoute from "./auth/PrivateRoute";
import Signup from "./pages/Signup";
import Home from "./pages/Home";
function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/" element={<Home />} />
         
        <Route
          path="/trader"
          element={
            <PrivateRoute role="TRADER">
              <TraderDashboard />
            </PrivateRoute>
          }
        />
        
        <Route
          path="/risk"
          element={
            <PrivateRoute role="RISK_MANAGER">
              <RiskDashboard />
            </PrivateRoute>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default App;