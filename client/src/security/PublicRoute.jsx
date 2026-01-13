import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const PublicRoute = () => {
  const { userInfo, isLoading } = useAuth();

  // Wait for auth check to complete before making routing decisions
  if (isLoading) {
    return (
      <div style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        height: '100vh'
      }}>
        Loading...
      </div>
    );
  }

  // If user is logged in, redirect to dashboard
  return userInfo ? <Navigate to="/crm/admin/dashboard" replace /> : <Outlet />;
};

export default PublicRoute;