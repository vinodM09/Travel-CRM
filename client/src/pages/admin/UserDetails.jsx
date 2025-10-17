import React from "react";

const userData = {
  name: "Amit Desai",
  email: "amit@example.com",
  mobile: "9876543210",
  status: "Active",
  registeredTrips: [
    { destination: "Jaipur", date: "2025-08-20", status: "Confirmed", amount: 50000 },
    { destination: "Goa", date: "2025-07-10", status: "Cancelled", amount: 0 },
    { destination: "Manali", date: "2025-06-15", status: "Confirmed", amount: 35000 },
  ],
  totalSpent: 85000,
  notes: "Prefers mountain destinations. VIP customer.",
};

const UserDetails = () => {
  return (
    <div className="p-1 md:p-10 mt-20 bg-slate-50 min-h-screen">
      <h2 className="text-2xl mb-6 text-gray-800 text-center md:text-start">User Details</h2>

      {/* Basic Info */}
      <div className="bg-white rounded-2xl shadow p-6 mb-8">
        <h3 className="text-xl font-semibold text-gray-800 mb-4">Basic Info</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <p><span className="font-medium">Name:</span> {userData.name}</p>
          <p><span className="font-medium">Email:</span> {userData.email}</p>
          <p><span className="font-medium">Mobile:</span> {userData.mobile}</p>
          <p>
            <span className="font-medium">Status:</span>{" "}
            <span className={`font-semibold ${userData.status === "Active" ? "text-green-600" : "text-red-600"}`}>
              {userData.status}
            </span>
          </p>
          <p><span className="font-medium">Total Spent:</span> ₹{userData.totalSpent.toLocaleString()}</p>
        </div>
      </div>

      {/* Registered Trips */}
      <div className="bg-white rounded-2xl shadow p-6 mb-8">
        <h3 className="text-xl font-semibold text-gray-800 mb-4">Registered Trips</h3>
        <table className="w-full text-sm text-gray-700">
          <thead>
            <tr className="bg-gray-100">
              <th className="py-2 px-4 text-left">Destination</th>
              <th className="py-2 px-4 text-left">Date</th>
              <th className="py-2 px-4 text-left">Status</th>
              <th className="py-2 px-4 text-left">Amount</th>
            </tr>
          </thead>
          <tbody>
            {userData.registeredTrips.map((trip, index) => (
              <tr key={index} className="border-t">
                <td className="py-2 px-4">{trip.destination}</td>
                <td className="py-2 px-4">{trip.date}</td>
                <td className={`py-2 px-4 font-semibold ${trip.status === "Confirmed" ? "text-green-600" : "text-red-600"}`}>
                  {trip.status}
                </td>
                <td className="py-2 px-4">₹{trip.amount.toLocaleString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Notes */}
      <div className="bg-white rounded-2xl shadow p-6">
        <h3 className="text-xl font-semibold text-gray-800 mb-2">Notes</h3>
        <p className="text-gray-700">{userData.notes || "No notes added."}</p>
      </div>
    </div>
  );
};

export default UserDetails;