import React from "react";
import DashboardCards from "./DashboardCards";
import RecentBookings from "./RecentBookings";
import WalkthroughBox from "./WalkthroughBox";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  Legend,
} from "recharts";

const Dashboard = () => {
  // Dummy data for charts
  const revenueData = [
    { month: "Jan", revenue: 4000 },
    { month: "Feb", revenue: 3000 },
    { month: "Mar", revenue: 5000 },
    { month: "Apr", revenue: 7000 },
    { month: "May", revenue: 6000 },
  ];

  const bookingsData = [
    { destination: "Jaipur", bookings: 120 },
    { destination: "Goa", bookings: 200 },
    { destination: "Manali", bookings: 150 },
    { destination: "Kerala", bookings: 180 },
  ];

  const usersData = [
    { name: "Active", value: 65 },
    { name: "Inactive", value: 35 },
  ];

  const COLORS = ["#6366F1", "#F87171"];

  return (
    <div className="p-1 md:p-10">
      <h1 className="text-2xl mt-20 text-center  md:mt-0 md:text-3xl font-normal text-gray-800 md:text-start mb-4">
      Welcome to Travel CRM dashboard
    </h1>
      <DashboardCards />

      {/* Charts Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        {/* Revenue Line Chart */}
        <div className="bg-white p-4 rounded-2xl shadow w-full">
          <h2 className="text-lg font-semibold mb-2">Revenue Trend</h2>
          <ResponsiveContainer width="100%" height={250}>
            <LineChart data={revenueData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="revenue" stroke="#6366F1" strokeWidth={3} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Bookings Bar Chart */}
        <div className="bg-white p-4 rounded-2xl shadow w-full">
          <h2 className="text-lg font-semibold mb-2">Bookings by Destination</h2>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={bookingsData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="destination" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="bookings" fill="#10B981" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Bookings + Walkthrough */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
        <div className="md:col-span-2">
          <RecentBookings />
        </div>
        {/* User Pie Chart */}
        <div className="bg-white p-4 rounded-2xl shadow w-full md:col-span-2">
          <h2 className="text-lg font-semibold mb-2">User Distribution</h2>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={usersData}
                cx="50%"
                cy="50%"
                labelLine={false}
                outerRadius={100}
                fill="#8884d8"
                dataKey="value"
                label
              >
                {usersData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Legend verticalAlign="bottom" height={36} />
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
        <div>
          <WalkthroughBox />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;