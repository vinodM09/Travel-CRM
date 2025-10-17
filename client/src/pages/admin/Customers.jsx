import React from "react";

const customersData = [
  { id: 1, name: "Amit Desai", email: "amit@example.com", phone: "+91 9876543210", bookings: 3 },
  { id: 2, name: "Sarah Khan", email: "sarah@example.com", phone: "+91 9123456780", bookings: 2 },
  { id: 3, name: "John Dsouza", email: "john@example.com", phone: "+91 9988776655", bookings: 1 },
];

const Customers = () => (
  <div className="p-1 md:p-10 min-h-screen">
    <h1 className="text-2xl mt-20 md:mt-0 md:text-3xl text-center font-normal text-gray-800 md:text-start mb-8">
      Customers
    </h1>

    {/* Desktop Table */}
    <div className="hidden md:block">
      <table className="w-full bg-white rounded-xl shadow text-sm">
        <thead>
          <tr className="text-left text-slate-500">
            <th className="py-3 px-4">Name</th>
            <th className="py-3 px-4">Email</th>
            <th className="py-3 px-4">Phone</th>
            <th className="py-3 px-4">Bookings</th>
          </tr>
        </thead>
        <tbody>
          {customersData.map((customer) => (
            <tr key={customer.id} className="border-t">
              <td className="py-2 px-4">{customer.name}</td>
              <td className="py-2 px-4">{customer.email}</td>
              <td className="py-2 px-4">{customer.phone}</td>
              <td className="py-2 px-4">{customer.bookings}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>

    {/* Mobile Cards */}
    <div className="md:hidden space-y-4">
      {customersData.map((customer) => (
        <div
          key={customer.id}
          className="bg-white rounded-xl shadow p-4 flex flex-col space-y-2"
        >
          <div className="flex justify-between">
            <span className="font-semibold text-gray-700">Name:</span>
            <span>{customer.name}</span>
          </div>
          <div className="flex justify-between">
            <span className="font-semibold text-gray-700">Email:</span>
            <span>{customer.email}</span>
          </div>
          <div className="flex justify-between">
            <span className="font-semibold text-gray-700">Phone:</span>
            <span>{customer.phone}</span>
          </div>
          <div className="flex justify-between">
            <span className="font-semibold text-gray-700">Bookings:</span>
            <span>{customer.bookings}</span>
          </div>
        </div>
      ))}
    </div>
  </div>
);

export default Customers;