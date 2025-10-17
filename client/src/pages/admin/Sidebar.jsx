import React from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { toast } from "react-toastify";

const Sidebar = () => {
  const { userInfo, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await logout();
      toast.success("Logout successful! See you again.");
      navigate("/", { replace: true });
    } catch (err) {
      console.error("Logout failed", err);
      toast.error("Logout failed, please try again");
    }
  };

  const navItems = [
    { to: "/admin/dashboard", label: "Dashboard" },
    { to: "/admin/bookings", label: "Bookings" },
    { to: "/admin/destinations", label: "Destinations" },
    { to: "/admin/customers", label: "Customers" },
    { to: "/admin/agents", label: "Agents" },
    { to: "/admin/revenue", label: "Revenue" },
    { to: "/admin/settings", label: "Settings" },
  ];

  return (
    <aside className="w-60 bg-white border-r border-gray-200 min-h-screen h-full p-6 flex flex-col">
      {/* Brand */}
      <NavLink to="/admin/dashboard">
        <img src="/images/travel_crm.png" alt="logo" className="mb-5 w-[4rem]" />
      </NavLink>

      {/* Navigation */}
      <nav className="flex flex-col gap-5 text-gray-700 text-base font-medium">
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) =>
              `cursor-pointer transition-colors ${
                isActive
                  ? "text-yellow-600 font-semibold"
                  : "text-gray-700 hover:text-gray-500"
              }`
            }
          >
            {item.label}
          </NavLink>
        ))}
      </nav>

      {/* Footer */}
      <div className="mt-auto pt-12 text-xs text-gray-400">
        Logged in as: {userInfo?.user?.email || "Guest"}
      </div>

      <button
        onClick={handleLogout}
        className="underline hover:text-red-600 text-left mt-2"
      >
        Logout
      </button>
    </aside>
  );
};

export default Sidebar;