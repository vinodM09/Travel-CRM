import React from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { toast } from "react-toastify";

const Sidebar = () => {
  const { userInfo, logout } = useAuth();
  const navigate = useNavigate();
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
    <aside className="w-16 md:w-60 bg-white border-r border-gray-200 min-h-screen h-full p-3 md:p-6 flex flex-col transition-all duration-300">
      {/* Brand */}
      <NavLink to="/crm/admin/dashboard">
        <img src="/images/roamly_crm_logo.png" alt="logo" className="mb-5 w-10 md:w-[4rem]" />
      </NavLink>

      {/* Navigation */}
      <nav className="flex flex-col gap-5 text-gray-700 text-base font-medium">
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) =>
              `cursor-pointer transition-colors ${isActive
                ? "text-yellow-600 font-semibold"
                : "text-gray-700 hover:text-gray-500"
              }`
            }
          >
            <span className="md:hidden">{item.label.charAt(0)}</span>
            <span className="hidden md:inline">{item.label}</span>
          </NavLink>
        ))}

        {/* Platform Toggle */}
        <hr className="my-2 border-gray-300" />
        <a
          href={ROAMLY_WEBSITE_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="group relative text-blue-600 hover:text-blue-800 font-semibold flex items-center justify-center md:justify-start gap-2 cursor-pointer transition-all duration-200 hover:scale-105 p-2 rounded-lg hover:bg-blue-50"
          title="Switch to Website View"
        >
          <img src="/images/internet-61.png" alt="switch" className="w-6 h-6 flex-shrink-0" />
          <span className="hidden md:inline-block px-2 py-0.5 text-xs font-semibold bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-full shadow-sm">
            Live
          </span>
        </a>
      </nav>

      {/* Footer */}
      <div className="mt-auto pt-12 text-xs text-gray-400 hidden md:block">
        Logged in as: {userInfo?.user?.email || "Guest"}
      </div>

      <button
        onClick={handleLogout}
        className="underline hover:text-red-600 text-left mt-2 text-xs md:text-sm"
        title="Logout"
      >
        <span className="md:hidden">Exit</span>
        <span className="hidden md:inline">Logout</span>
      </button>
    </aside>
  );
};

export default Sidebar;