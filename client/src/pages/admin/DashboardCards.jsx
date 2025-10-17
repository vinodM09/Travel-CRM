import React from "react";

const DashboardCards = () => (
  <div className="grid grid-cols-3 md:mt-0 gap-1 md:grid-cols-3 md:gap-6 mb-6">
    <div className="bg-white rounded-xl shadow p-6 flex flex-col">
      <span className="text-xs text-gray-400 mb-1">Total Users</span>
      <span className="text-2xl font-semibold">231</span>
    </div>
    <div className="bg-white rounded-xl shadow p-6 flex flex-col">
      <span className="text-xs text-gray-400 mb-1">Destinations</span>
      <span className="text-2xl font-semibold">48</span>
    </div>
    <div className="bg-white rounded-xl shadow p-6 flex flex-col">
      <span className="text-xs text-gray-400 mb-1">Travel Agents</span>
      <span className="text-2xl font-semibold">12</span>
    </div>
    <div className="bg-white rounded-xl shadow p-6 flex flex-col">
      <span className="text-xs text-gray-400 mb-1">Active Bookings</span>
      <span className="text-2xl font-semibold">27</span>
    </div>
    <div className="bg-white rounded-xl shadow p-6 flex flex-col">
      <span className="text-xs text-gray-400 mb-1">Pending Bookings</span>
      <span className="text-2xl font-semibold">8</span>
    </div>
    <div className="bg-white rounded-xl shadow p-6 flex flex-col">
      <span className="text-xs text-gray-400 mb-1">Monthly Revenue</span>
      <span className="text-2xl font-semibold">₹83,200</span>
    </div>
  </div>
);

export default DashboardCards;