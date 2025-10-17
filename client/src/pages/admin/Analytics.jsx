import React from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const tripInfo = {
  tripName: "Royal Rajasthan Tour",
  location: "Jaipur, Rajasthan",
  startDate: "2025-09-15",
  endDate: "2025-09-22",
  status: "Active",
  description:
    "Explore the historic palaces, forts, and vibrant markets of Jaipur with guided tours and cultural experiences.",
};

const tripStats = {
  registered: 120,
  revenue: 850000,
  assignedPeople: 12,
  packages: 6,
};

const revenueData = [
  { month: "Jan", revenue: 120000 },
  { month: "Feb", revenue: 95000 },
  { month: "Mar", revenue: 150000 },
  { month: "Apr", revenue: 175000 },
  { month: "May", revenue: 200000 },
];

const Analytics = () => {
  return (
    <div className="p-1 mt-20 md:mt-0 md:p-10 bg-slate-50 min-h-screen">
      <h2 className="text-2xl md:text-3xl mb-8 text-gray-800 text-center md:text-start font-normal">
        Analytics Overview
      </h2>

      {/* Trip Information Card */}
      <div className="bg-white rounded-2xl shadow p-6 mb-8 md:mb-10">
        <h3 className="text-xl font-semibold text-gray-800 mb-4">
          Trip Information
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 text-sm text-gray-700">
          <p>
            <span className="font-medium">Trip Name:</span> {tripInfo.tripName}
          </p>
          <p>
            <span className="font-medium">Location:</span> {tripInfo.location}
          </p>
          <p>
            <span className="font-medium">Dates:</span> {tripInfo.startDate} →{" "}
            {tripInfo.endDate}
          </p>
          <p>
            <span className="font-medium">Status:</span>{" "}
            <span
              className={`px-2 py-1 rounded-lg text-xs ${
                tripInfo.status === "Active"
                  ? "bg-green-100 text-green-700"
                  : "bg-gray-200 text-gray-600"
              }`}
            >
              {tripInfo.status}
            </span>
          </p>
        </div>
        <p className="mt-4 text-gray-600">{tripInfo.description}</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8 md:mb-10">
        <div className="bg-white rounded-2xl shadow p-6 hover:shadow-lg transition">
          <h3 className="text-gray-600 text-sm text-center sm:text-left">Total Registered</h3>
          <p className="text-2xl font-semibold text-gray-800 text-center sm:text-left">
            {tripStats.registered}
          </p>
        </div>
        <div className="bg-white rounded-2xl shadow p-6 hover:shadow-lg transition">
          <h3 className="text-gray-600 text-sm text-center sm:text-left">Revenue</h3>
          <p className="text-2xl font-semibold text-green-600 text-center sm:text-left">
            ₹{tripStats.revenue.toLocaleString()}
          </p>
        </div>
        <div className="bg-white rounded-2xl shadow p-6 hover:shadow-lg transition">
          <h3 className="text-gray-600 text-sm text-center sm:text-left">Assigned People</h3>
          <p className="text-2xl font-semibold text-gray-800 text-center sm:text-left">
            {tripStats.assignedPeople}
          </p>
        </div>
        <div className="bg-white rounded-2xl shadow p-6 hover:shadow-lg transition">
          <h3 className="text-gray-600 text-sm text-center sm:text-left">Total Packages</h3>
          <p className="text-2xl font-semibold text-gray-800 text-center sm:text-left">
            {tripStats.packages}
          </p>
        </div>
      </div>

      {/* Revenue Chart */}
      <div className="bg-white rounded-2xl shadow p-6">
        <h3 className="text-lg font-semibold text-gray-800 mb-4 text-center md:text-left">
          Monthly Revenue
        </h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={revenueData}>
            <XAxis dataKey="month" stroke="#888888" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="revenue" fill="#facc15" radius={[6, 6, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default Analytics;