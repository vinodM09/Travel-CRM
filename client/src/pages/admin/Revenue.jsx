import React from "react";
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const monthlyRevenue = [
  { month: "Jan", revenue: 120000 },
  { month: "Feb", revenue: 95000 },
  { month: "Mar", revenue: 150000 },
  { month: "Apr", revenue: 175000 },
  { month: "May", revenue: 200000 },
  { month: "Jun", revenue: 183200 },
];

const yearlyRevenue = [
  { year: "2021", total: 850000 },
  { year: "2022", total: 1250000 },
  { year: "2023", total: 1650000 },
  { year: "2024", total: 1895000 },
  { year: "2025", total: 2010200 },
];

const recentPayments = [
  { id: 1, customer: "Amit Desai", amount: "₹28,000", date: "2025-08-20", method: "UPI" },
  { id: 2, customer: "Sarah Khan", amount: "₹15,500", date: "2025-08-18", method: "Card" },
];

const Revenue = () => (
  <div className="p-1 md:mt-0 md:p-10 bg-slate-50 min-h-screen">
    <h1 className="mt-20 text-2xl md:mt-0 md:text-3xl text-center font-normal text-gray-800 md:text-start mb-8">
      Revenue
    </h1>

    {/* Top Stats */}
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-6">
      <div className="bg-white rounded-xl shadow p-6 text-center sm:text-left">
        <div className="text-xs text-gray-400 mb-1">This Month</div>
        <div className="text-3xl font-bold text-green-700">₹1,83,200</div>
      </div>
      <div className="bg-white rounded-xl shadow p-6 text-center sm:text-left">
        <div className="text-xs text-gray-400 mb-1">This Year</div>
        <div className="text-3xl font-bold text-blue-700">₹20,10,200</div>
      </div>
    </div>

    {/* Recent Payments */}
    <div className="mt-6">
      <h3 className="text-lg font-semibold text-gray-800 mb-4 text-center md:text-left">
        Recent Payments
      </h3>

      {/* Desktop Table */}
      <div className="hidden md:block bg-white rounded-xl shadow p-4 mb-10">
        <table className="w-full text-sm">
          <thead>
            <tr className="text-left text-slate-500">
              <th className="pb-2">Customer</th>
              <th className="pb-2">Amount</th>
              <th className="pb-2">Date</th>
              <th className="pb-2">Method</th>
            </tr>
          </thead>
          <tbody>
            {recentPayments.map((payment) => (
              <tr key={payment.id}>
                <td className="py-1">{payment.customer}</td>
                <td className="py-1">{payment.amount}</td>
                <td className="py-1">{payment.date}</td>
                <td className="py-1">{payment.method}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile Cards */}
      <div className="md:hidden space-y-4">
        {recentPayments.map((payment) => (
          <div key={payment.id} className="bg-white rounded-xl shadow p-4 flex flex-col space-y-2">
            <div className="flex justify-between">
              <span className="font-semibold text-gray-700">Customer:</span>
              <span>{payment.customer}</span>
            </div>
            <div className="flex justify-between">
              <span className="font-semibold text-gray-700">Amount:</span>
              <span>{payment.amount}</span>
            </div>
            <div className="flex justify-between">
              <span className="font-semibold text-gray-700">Date:</span>
              <span>{payment.date}</span>
            </div>
            <div className="flex justify-between">
              <span className="font-semibold text-gray-700">Method:</span>
              <span>{payment.method}</span>
            </div>
          </div>
        ))}
      </div>
    </div>

    {/* Charts */}
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
      <div className="bg-white rounded-xl shadow p-6">
        <h3 className="font-semibold mb-4 text-gray-700 text-center lg:text-left">Monthly Revenue</h3>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={monthlyRevenue}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="revenue" fill="#34d399" radius={[6, 6, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
      <div className="bg-white rounded-xl shadow p-6">
        <h3 className="font-semibold mb-4 text-gray-700 text-center lg:text-left">Yearly Revenue Growth</h3>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={yearlyRevenue}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="year" />
            <YAxis />
            <Tooltip />
            <Line type="monotone" dataKey="total" stroke="#3b82f6" strokeWidth={3} dot={{ r: 5 }} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  </div>
);

export default Revenue;
