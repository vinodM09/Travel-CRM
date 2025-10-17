import React from "react";

const RecentBookings = () => (
  <div className="bg-white rounded-xl shadow p-6 mt-4">
    <div className="font-semibold mb-4 text-gray-700">Recent Bookings</div>
    <div className="overflow-x-auto">
      <table className="min-w-full border-spacing-y-2 border-separate text-sm">
        <thead>
          <tr className="text-left text-slate-500">
            <th className="pb-2">Customer</th>
            <th className="pb-2">Destination</th>
            <th className="pb-2">Date</th>
            <th className="pb-2">Status</th>
          </tr>
        </thead>
        <tbody>
          <tr className="bg-slate-50 hover:bg-slate-100">
            <td className="py-1 px-2 rounded-l-lg">Amit Desai</td>
            <td className="py-1 px-2">Jaipur, Rajasthan</td>
            <td className="py-1 px-2">2025-08-20</td>
            <td className="py-1 px-2 rounded-r-lg text-green-600">Confirmed</td>
          </tr>
          <tr className="bg-slate-50 hover:bg-slate-100">
            <td className="py-1 px-2 rounded-l-lg">Sarah Khan</td>
            <td className="py-1 px-2">Manali, Himachal</td>
            <td className="py-1 px-2">2025-08-18</td>
            <td className="py-1 px-2 rounded-r-lg text-yellow-600">Pending</td>
          </tr>
          <tr className="bg-slate-50 hover:bg-slate-100">
            <td className="py-1 px-2 rounded-l-lg">John Dsouza</td>
            <td className="py-1 px-2">Goa</td>
            <td className="py-1 px-2">2025-08-17</td>
            <td className="py-1 px-2 rounded-r-lg text-red-600">Cancelled</td>
          </tr>
          <tr className="bg-slate-50 hover:bg-slate-100">
            <td className="py-1 px-2 rounded-l-lg">Mallika Sharma</td>
            <td className="py-1 px-2">Andaman Islands</td>
            <td className="py-1 px-2">2025-08-14</td>
            <td className="py-1 px-2 rounded-r-lg text-green-600">Confirmed</td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
);

export default RecentBookings;