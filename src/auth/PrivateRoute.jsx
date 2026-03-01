import { Navigate } from "react-router-dom";

const PrivateRoute = ({ children, role }) => {
  const token = localStorage.getItem("token");
  const userRole = localStorage.getItem("role");

  // 🔥 If no token → go to login
  if (!token) {
    return <Navigate to="/login" />;
  }

  // 🔥 If role required and not matching
  if (role && role !== userRole) {
    return <Navigate to="/login" />;
  }

  return children;
};

export default PrivateRoute;