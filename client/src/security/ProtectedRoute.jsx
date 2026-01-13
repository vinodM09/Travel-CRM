import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const PrivateRoute = () => {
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

  return userInfo ? <Outlet /> : <Navigate to="/crm" replace />;
};

export default PrivateRoute;