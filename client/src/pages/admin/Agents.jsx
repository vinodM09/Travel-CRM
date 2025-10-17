import React from "react";

const agentsData = [
  { id: 1, name: "Priya Mehta", email: "priya@travelcrm.com", region: "Delhi NCR", activeBookings: 6 },
  { id: 2, name: "Rakesh Singh", email: "rakesh@travelcrm.com", region: "Mumbai", activeBookings: 4 },
  { id: 3, name: "Farah Sultan", email: "farah@travelcrm.com", region: "Bangalore", activeBookings: 2 },
];

const Agents = () => (
  <div className="p-1 md:mt-0 md:p-10 min-h-screen">
    <h1 className="text-2xl mt-20 md:mt-0 md:text-3xl text-center font-normal text-gray-800 md:text-start mb-8">
      Agents
    </h1>

    {/* Desktop Table */}
    <div className="hidden md:block">
      <table className="w-full bg-white rounded-xl shadow text-sm">
        <thead>
          <tr className="text-left text-slate-500">
            <th className="py-3 px-4">Name</th>
            <th className="py-3 px-4">Email</th>
            <th className="py-3 px-4">Region</th>
            <th className="py-3 px-4">Active Bookings</th>
          </tr>
        </thead>
        <tbody>
          {agentsData.map((agent) => (
            <tr key={agent.id} className="border-t">
              <td className="py-2 px-4">{agent.name}</td>
              <td className="py-2 px-4">{agent.email}</td>
              <td className="py-2 px-4">{agent.region}</td>
              <td className="py-2 px-4">{agent.activeBookings}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>

    {/* Mobile Cards */}
    <div className="md:hidden space-y-4">
      {agentsData.map((agent) => (
        <div
          key={agent.id}
          className="bg-white rounded-xl shadow p-4 flex flex-col space-y-2"
        >
          <div className="flex justify-between">
            <span className="font-semibold text-gray-700">Name:</span>
            <span>{agent.name}</span>
          </div>
          <div className="flex justify-between">
            <span className="font-semibold text-gray-700">Email:</span>
            <span>{agent.email}</span>
          </div>
          <div className="flex justify-between">
            <span className="font-semibold text-gray-700">Region:</span>
            <span>{agent.region}</span>
          </div>
          <div className="flex justify-between">
            <span className="font-semibold text-gray-700">Active Bookings:</span>
            <span>{agent.activeBookings}</span>
          </div>
        </div>
      ))}
    </div>
  </div>
);

export default Agents;