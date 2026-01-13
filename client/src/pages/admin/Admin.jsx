import React, { useState } from "react";
import { Outlet, NavLink } from "react-router-dom";
import Sidebar from "./Sidebar";
import { useAuth } from "../../context/AuthContext";
import { toast } from "react-toastify";
import { Link } from "react-router-dom";
import Footer from "../../components/Footer";

const AdminLayout = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { userInfo, logout } = useAuth();
  const ROAMLY_WEBSITE_URL = import.meta.env.VITE_ROAMLY_WEBSITE_URL;

  const handleLogout = async () => {
    try {
      await logout();
      toast.success("Logout successful! See you again.");
      navigate("/crm", { replace: true });
    } catch (err) {
      console.error("Logout failed", err);
      toast.error("Logout failed, please try again");
    }
  };

  const navItems = [
    { to: "/crm/admin/dashboard", label: "Dashboard" },
    { to: "/crm/admin/bookings", label: "Bookings" },
    { to: "/crm/admin/destinations", label: "Destinations" },
    { to: "/crm/admin/customers", label: "Customers" },
    { to: "/crm/admin/agents", label: "Agents" },
    { to: "/crm/admin/revenue", label: "Revenue" },
    { to: "/crm/admin/settings", label: "Settings" },
  ];

  return (
    <div className="flex min-h-screen bg-slate-50">
      {/* Sidebar for desktop */}
      <div className="hidden md:block">
        <Sidebar />
      </div>

      {/* Mobile hamburger button */}
      {/* Mobile header with toggle */}
      <div className="md:hidden fixed top-0 left-0 w-full z-50 bg-white shadow flex items-center justify-between px-4 py-3 mb-10">
        <div className="text-lg font-semibold text-gray-800">
          <Link
            to={"/crm/admin/dashboard"}
          >
            <img src="/images/roamly_crm_text_l.png" alt="logo" className="h-9" />
          </Link>
        </div>

        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="p-2 rounded-md bg-gray-200 hover:bg-gray-300 focus:outline-none"
        >
          {mobileMenuOpen ? (
            <span className="text-2xl font-bold text-gray-800">&times;</span>
          ) : (
            <>
              <span className="block w-6 h-0.5 bg-gray-800 mb-1"></span>
              <span className="block w-6 h-0.5 bg-gray-800 mb-1"></span>
              <span className="block w-6 h-0.5 bg-gray-800"></span>
            </>
          )}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-40 bg-black bg-opacity-50 flex justify-center items-start">
          <div className="bg-white w-full p-6 pt-12 relative">
            {/* Close button */}
            <button
              onClick={() => setMobileMenuOpen(false)}
              className="absolute top-4 right-4 text-gray-700 font-bold text-2xl"
            >
              &times;
            </button>

            {/* Mobile menu options */}
            <nav className="flex flex-col items-center justify-center space-y-6 mt-12">
              {navItems.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  onClick={() => setMobileMenuOpen(false)} // close menu on click
                  className={({ isActive }) =>
                    `text-lg font-semibold ${isActive
                      ? "text-yellow-600"
                      : "text-gray-800 hover:text-blue-500"
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}

              {/* Switch to Website - Mobile */}
              <hr className="w-32 border-gray-300" />
              <a
                href={ROAMLY_WEBSITE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative text-blue-600 hover:text-blue-800 font-semibold flex items-center justify-center gap-2 cursor-pointer transition-all duration-200 hover:scale-105 p-3 rounded-lg hover:bg-blue-50"
                onClick={() => setMobileMenuOpen(false)}
              >
                <img src="/images/internet-61.png" alt="switch" className="w-6 h-6 flex-shrink-0" />
                <span className="px-2.5 py-1 text-xs font-semibold bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-full shadow-sm">
                  Live
                </span>
              </a>

              <p className="text-gray-400">Logged in as: {userInfo.user.email}</p>
              <button
                onClick={handleLogout}
                className="underline text-left mt-2"
              >
                Logout
              </button>
            </nav>
          </div>
        </div>
      )}
      {/* Main content */}
      <main className="flex-1 p-2 md:p-10 md:ml-0">
        <Outlet />
        <Footer className="fixed bottom-0 left-0 w-full block md:hidden" />
      </main>
    </div>
  );
};

export default AdminLayout;