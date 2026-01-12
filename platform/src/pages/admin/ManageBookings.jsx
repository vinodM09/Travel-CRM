// ```javascript
import React, { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import axios from "axios";
import { User, MapPin, Users as UsersIcon, DollarSign, Calendar, UserCheck } from "lucide-react";
import { useSnackbar } from "../../context/SnackbarContext";

const SERVER_URL = import.meta.env.VITE_SERVER_URL;

const ManageBookings = () => {
    const queryClient = useQueryClient();
    const { showSnackbar } = useSnackbar();
    const token = localStorage.getItem("token");
    const headers = {
        headers: { Authorization: `Bearer ${token}` },
    };

    const [selectedBooking, setSelectedBooking] = useState(null);
    const [showAssignModal, setShowAssignModal] = useState(false);

    const { data: bookings, isLoading } = useQuery({
        queryKey: ["admin-bookings"],
        queryFn: async () => {
            const res = await axios.get(`${SERVER_URL} /api/bookings`, headers);
            return res.data.data;
        },
    });

    const { data: agents } = useQuery({
        queryKey: ["available-agents"],
        queryFn: async () => {
            const res = await axios.get(`${SERVER_URL} /api/agents / available`, headers);
            return res.data.data;
        },
    });

    const updateStatusMutation = useMutation({
        mutationFn: async ({ id, status }) => {
            await axios.patch(`${SERVER_URL} /api/bookings / ${id}/status`, { status }, headers);
        },
        onSuccess: () => {
            queryClient.invalidateQueries(["admin-bookings"]);
            showSnackbar("Booking status updated successfully!", "success");
        },
        onError: (err) => {
            const errorMessage = err.response?.data?.message || "Failed to update booking status";
            showSnackbar(errorMessage, "error");
        },
    });

    const assignAgentMutation = useMutation({
        mutationFn: async ({ bookingId, agentId }) => {
            await axios.post(`${SERVER_URL}/api/agents/assign`, { bookingId, agentId }, headers);
        },
        onSuccess: () => {
            queryClient.invalidateQueries(["admin-bookings"]);
            showSnackbar("Agent assigned successfully!", "success");
            setShowAssignModal(false);
            setSelectedBooking(null);
        },
        onError: (err) => {
            const errorMessage = err.response?.data?.message || "Failed to assign agent";
            showSnackbar(errorMessage, "error");
        },
    });

    const handleAssignAgent = (agentId) => {
        if (selectedBooking) {
            assignAgentMutation.mutate({ bookingId: selectedBooking._id, agentId });
        }
    };

    const getStatusColor = (status) => {
        switch (status) {
            case "confirmed": return "bg-green-50 text-green-700 border-green-200";
            case "pending": return "bg-yellow-50 text-yellow-700 border-yellow-200";
            case "cancelled": return "bg-red-50 text-red-700 border-red-200";
            case "completed": return "bg-blue-50 text-blue-700 border-blue-200";
            default: return "bg-gray-50 text-gray-700 border-gray-200";
        }
    };

    if (isLoading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-lightCream">
                <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-warmBrown"></div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-lightCream">
            {/* Header */}
            <div className="max-w-7xl mx-auto px-4 py-8">
                <div className="mb-8 mt-24">
                    <h1 className="luxury-heading text-4xl text-darkBrown mb-2">Manage Bookings</h1>
                    <p className="elegant-text text-darkBrown/70">View and manage all customer bookings</p>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 py-12">
                <div className="bg-white border border-warmBrown/20 overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead className="bg-cream/50 border-b border-warmBrown/20">
                                <tr>
                                    <th className="px-6 py-4 text-left font-heading text-sm text-darkBrown tracking-wide">Customer</th>
                                    <th className="px-6 py-4 text-left font-heading text-sm text-darkBrown tracking-wide">Destination</th>
                                    <th className="px-6 py-4 text-left font-heading text-sm text-darkBrown tracking-wide">Travelers</th>
                                    <th className="px-6 py-4 text-left font-heading text-sm text-darkBrown tracking-wide">Amount</th>
                                    <th className="px-6 py-4 text-left font-heading text-sm text-darkBrown tracking-wide">Status</th>
                                    <th className="px-6 py-4 text-left font-heading text-sm text-darkBrown tracking-wide">Agent</th>
                                    <th className="px-6 py-4 text-left font-heading text-sm text-darkBrown tracking-wide">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-warmBrown/10">
                                {bookings?.map((booking) => (
                                    <tr key={booking._id} className="hover:bg-cream/30 refined-transition">
                                        <td className="px-6 py-4">
                                            <div className="flex items-center">
                                                <User className="w-4 h-4 mr-2 text-warmBrown" />
                                                <div>
                                                    <p className="font-body text-darkBrown">{booking.userId?.name}</p>
                                                    <p className="elegant-text text-xs text-darkBrown/60">{booking.userId?.email}</p>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="flex items-center">
                                                <MapPin className="w-4 h-4 mr-2 text-warmBrown" />
                                                <p className="font-body text-darkBrown">{booking.destinationId?.name || "N/A"}</p>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="flex items-center">
                                                <UsersIcon className="w-4 h-4 mr-2 text-warmBrown" />
                                                <p className="elegant-text text-sm text-darkBrown">{booking.numberOfTravelers}</p>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="flex items-center">
                                                <DollarSign className="w-4 h-4 mr-2 text-warmBrown" />
                                                <p className="font-body text-darkBrown">₹{booking.bookedPrice?.toLocaleString()}</p>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4">
                                            <select
                                                value={booking.status}
                                                onChange={(e) => updateStatusMutation.mutate({ id: booking._id, status: e.target.value })}
                                                className={`px-3 py-1 text-xs font-body tracking-wide border ${getStatusColor(booking.status)} focus:outline-none refined-transition`}
                                            >
                                                <option value="pending">Pending</option>
                                                <option value="confirmed">Confirmed</option>
                                                <option value="completed">Completed</option>
                                                <option value="cancelled">Cancelled</option>
                                            </select>
                                        </td>
                                        <td className="px-6 py-4">
                                            {booking.assignedAgent ? (
                                                <div className="flex items-center">
                                                    <UserCheck className="w-4 h-4 mr-2 text-warmBrown" />
                                                    <span className="elegant-text text-sm text-darkBrown">{booking.assignedAgent.name}</span>
                                                </div>
                                            ) : (
                                                <span className="elegant-text text-sm text-darkBrown/40">Not assigned</span>
                                            )}
                                        </td>
                                        <td className="px-6 py-4">
                                            <button
                                                onClick={() => {
                                                    setSelectedBooking(booking);
                                                    setShowAssignModal(true);
                                                }}
                                                className="text-warmBrown hover:text-darkBrown font-body text-sm refined-transition"
                                            >
                                                Assign Agent
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>

                {/* Assign Agent Modal */}
                {showAssignModal && (
                    <div className="fixed inset-0 bg-darkBrown/70 backdrop-blur-sm flex items-center justify-center z-50 p-4">
                        <div className="bg-white border-2 border-warmBrown/30 max-w-md w-full mx-4 p-8">
                            <h2 className="luxury-heading text-3xl text-darkBrown mb-4">Assign Travel Agent</h2>
                            <p className="elegant-text text-darkBrown/70 mb-8">
                                Select an agent for {selectedBooking?.userId?.name}'s booking
                            </p>

                            <div className="space-y-3 max-h-96 overflow-y-auto mb-8">
                                {agents?.map((agent) => (
                                    <button
                                        key={agent._id}
                                        onClick={() => handleAssignAgent(agent._id)}
                                        className="w-full p-4 border-2 border-warmBrown/20 refined-transition hover:border-warmBrown hover:bg-cream/30 text-left"
                                    >
                                        <p className="font-heading text-lg text-darkBrown">{agent.name}</p>
                                        <p className="elegant-text text-sm text-darkBrown/60">{agent.email}</p>
                                        <p className="elegant-text text-xs text-darkBrown/50 mt-2">
                                            Active Bookings: {agent.activeBookings?.length || 0}
                                        </p>
                                    </button>
                                ))}
                            </div>

                            <button
                                onClick={() => {
                                    setShowAssignModal(false);
                                    setSelectedBooking(null);
                                }}
                                className="w-full py-3 bg-cream border border-warmBrown/30 text-darkBrown font-body text-sm tracking-wide refined-transition hover:bg-warmBrown/10"
                            >
                                Cancel
                            </button>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default ManageBookings;
