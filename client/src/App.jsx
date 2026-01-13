import './App.css'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import Admin from './pages/admin/Admin'
import Dashboard from "./pages/admin/Dashboard";
import Bookings from "./pages/admin/Bookings";
import Destinations from "./pages/admin/Destinations";
import Customers from "./pages/admin/Customers";
import Agents from "./pages/admin/Agents";
import Revenue from "./pages/admin/Revenue";
import Settings from "./pages/admin/Settings";
import Auth from './pages/Auth';
import ForgotPassword from './pages/ForgotPassword';
import PrivateRoute from './security/ProtectedRoute';
import PublicRoute from './security/PublicRoute';
import Analytics from './pages/admin/Analytics';
import UserDetails from './pages/admin/UserDetails';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/crm" replace />} />

        <Route path="crm">
          {/* Public routes */}
          <Route element={<PublicRoute />}>
            <Route index element={<Auth />} />
            <Route path="register" element={<Auth />} />
            <Route path="forgot-password" element={<ForgotPassword />} />
          </Route>

          {/* Protected Admin Routes */}
          <Route element={<PrivateRoute />}>
            <Route path="admin" element={<Admin />}>
              <Route path="dashboard" element={<Dashboard />} />
              <Route path="bookings" element={<Bookings />} />
              <Route path="destinations" element={<Destinations />} />
              <Route path="customers" element={<Customers />} />
              <Route path="agents" element={<Agents />} />
              <Route path="revenue" element={<Revenue />} />
              <Route path="settings" element={<Settings />} />
              <Route path="analytics" element={<Analytics />} />
              <Route path="user-details" element={<UserDetails />} />
            </Route>
          </Route>
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
