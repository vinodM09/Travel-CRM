import React from "react";
import { Link } from "react-router-dom";

const bookingsData = [
  { id: 1, name: "Amit Desai", destination: "Jaipur", date: "2025-08-20", status: "Confirmed" },
  { id: 2, name: "Sarah Khan", destination: "Manali", date: "2025-08-18", status: "Pending" },
  { id: 3, name: "John Dsouza", destination: "Goa", date: "2025-08-17", status: "Cancelled" },
];

const Bookings = () => (
  <div className="p-1 md:p-10 min-h-screen">
    <h1 className="text-2xl mt-20 text-center md:mt-0 md:text-3xl font-normal text-gray-800 md:text-start mb-6">
      Bookings
    </h1>
    <div className="mb-2">
      <p className="text-gray-600 text-sm italic">
        *Click on username to see user details.
      </p>
    </div>

    {/* Desktop Table */}
    <div className="hidden md:block">
      <table className="w-full bg-white rounded-xl shadow text-sm">
        <thead>
          <tr className="text-left text-slate-500">
            <th className="py-3 px-4 font-normal">Customer</th>
            <th className="py-3 px-4 font-normal">Destination</th>
            <th className="py-3 px-4 font-normal">Date</th>
            <th className="py-3 px-4 font-normal border-l">Status</th>
          </tr>
        </thead>
        <tbody>
          {bookingsData.map((booking) => (
            <tr key={booking.id} className="border-t">
              <td className="py-2 px-4">
                <Link
                  to="/admin/user-details"
                  className="text-blue-600 hover:underline hover:text-indigo-600"
                >
                  {booking.name}
                </Link>
              </td>
              <td className="py-2 px-4">{booking.destination}</td>
              <td className="py-2 px-4">{booking.date}</td>
              <td
                className={`py-2 px-4 font-semibold border-l ${booking.status === "Confirmed"
                    ? "text-green-600"
                    : booking.status === "Pending"
                      ? "text-yellow-600"
                      : "text-red-600"
                  }`}
              >
                {booking.status}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>

    {/* Mobile Cards */}
    <div className="md:hidden space-y-4">
      {bookingsData.map((booking) => (
        <div
          key={booking.id}
          className="bg-white rounded-xl shadow p-4 flex flex-col space-y-2"
        >
          <div className="flex justify-between">
            <span className="font-semibold text-gray-700">Customer:</span>
            <Link
              to="/admin/user-details"
              className="text-blue-600 hover:underline hover:text-indigo-600"
            >
              {booking.name}
            </Link>
          </div>
          <div className="flex justify-between">
            <span className="font-semibold text-gray-700">Destination:</span>
            <span>{booking.destination}</span>
          </div>
          <div className="flex justify-between">
            <span className="font-semibold text-gray-700">Date:</span>
            <span>{booking.date}</span>
          </div>
          <div className="flex justify-between">
            <span className="font-semibold text-gray-700">Status:</span>
            <span
              className={`font-semibold ${booking.status === "Confirmed"
                  ? "text-green-600"
                  : booking.status === "Pending"
                    ? "text-yellow-600"
                    : "text-red-600"
                }`}
            >
              {booking.status}
            </span>
          </div>
        </div>
      ))}
    </div>
  </div>
);

export default Bookings;