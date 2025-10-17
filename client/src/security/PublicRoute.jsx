import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const PublicRoute = () => {
  const { userInfo } = useAuth();

  // If user is logged in, redirect to dashboard
  return userInfo ? <Navigate to="/admin/dashboard" replace /> : <Outlet />;
};

export default PublicRoute;