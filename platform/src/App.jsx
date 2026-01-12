import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { AuthProvider } from "./context/AuthContext";
import { SnackbarProvider } from "./context/SnackbarContext";
import ProtectedRoute from "./security/ProtectedRoute";
import AdminRoute from "./security/AdminRoute";
import Header from "./components/Header";
import Footer from "./components/Footer";

// Auth Pages
import Auth from "./pages/auth/Auth";


// User Pages
import Home from "./pages/user/Home";
import Destinations from "./pages/user/Destinations";
import DestinationDetail from "./pages/user/DestinationDetail";
import BookingForm from "./pages/user/BookingForm";
import MyBookings from "./pages/user/MyBookings";
import PaymentPage from "./pages/user/PaymentPage";

// Admin Pages
import AdminDashboard from "./pages/admin/AdminDashboard";
import ManageBookings from "./pages/admin/ManageBookings";
import ManageDestinations from "./pages/admin/ManageDestinations";
import ManageAgents from "./pages/admin/ManageAgents";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      retry: 1,
    },
  },
});

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <SnackbarProvider>
        <AuthProvider>
          <Router>
            <div className="flex flex-col min-h-screen">
              <Header />
              <main className="flex-grow">
                <Routes>
                  {/* Public Routes */}
                  <Route path="/" element={<Home />} />
                  <Route path="/auth" element={<Auth />} />
                  <Route path="/login" element={<Auth />} />
                  <Route path="/register" element={<Auth />} />
                  <Route path="/destinations" element={<Destinations />} />
                  <Route path="/destinations/:id" element={<DestinationDetail />} />

                  {/* Protected User Routes */}
                  <Route
                    path="/book/:id"
                    element={
                      <ProtectedRoute>
                        <BookingForm />
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    path="/my-bookings"
                    element={
                      <ProtectedRoute>
                        <MyBookings />
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    path="/payment/:bookingId"
                    element={
                      <ProtectedRoute>
                        <PaymentPage />
                      </ProtectedRoute>
                    }
                  />

                  {/* Admin Routes */}
                  <Route
                    path="/admin"
                    element={
                      <AdminRoute>
                        <AdminDashboard />
                      </AdminRoute>
                    }
                  />
                  <Route
                    path="/admin/bookings"
                    element={
                      <AdminRoute>
                        <ManageBookings />
                      </AdminRoute>
                    }
                  />
                  <Route
                    path="/admin/destinations"
                    element={
                      <AdminRoute>
                        <ManageDestinations />
                      </AdminRoute>
                    }
                  />
                  <Route
                    path="/admin/agents"
                    element={
                      <AdminRoute>
                        <ManageAgents />
                      </AdminRoute>
                    }
                  />
                </Routes>
              </main>
              <Footer />
            </div>
          </Router>
        </AuthProvider>
      </SnackbarProvider>
    </QueryClientProvider>
  );
}

export default App;
