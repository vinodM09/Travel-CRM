import React from "react";
import { useQuery } from "@tanstack/react-query";
import { Link } from "react-router-dom";
import axios from "axios";

const SERVER_URL = import.meta.env.VITE_SERVER_URL;

const MyBookings = () => {
    const { data: bookings, isLoading } = useQuery({
        queryKey: ["my-bookings"],
        queryFn: async () => {
            const token = localStorage.getItem("token");
            const res = await axios.get(`${SERVER_URL}/api/bookings/my-bookings`, {
                headers: { Authorization: `Bearer ${token}` },
            });
            return res.data.data;
        },
    });

    const getStatusColor = (status) => {
        switch (status) {
            case "confirmed":
                return "bg-warmBrown/10 text-warmBrown border border-warmBrown/30";
            case "pending":
                return "bg-tan/10 text-darkBrown border border-tan/30";
            case "cancelled":
                return "bg-darkBrown/10 text-darkBrown border border-darkBrown/30";
            case "completed":
                return "bg-cream text-darkBrown border border-warmBrown/20";
            default:
                return "bg-cream text-darkBrown border border-warmBrown/20";
        }
    };

    const getPaymentColor = (status) => {
        switch (status) {
            case "completed":
                return "bg-warmBrown/10 text-warmBrown border border-warmBrown/30";
            case "partial":
                return "bg-tan/10 text-darkBrown border border-tan/30";
            case "pending":
                return "bg-cream text-darkBrown border border-warmBrown/20";
            default:
                return "bg-cream text-darkBrown border border-warmBrown/20";
        }
    };

    if (isLoading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-lightCream">
                <div className="animate-spin h-16 w-16 border-t-2 border-b-2 border-warmBrown"></div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-lightCream py-9 px-4">
            <div className="max-w-7xl mx-auto px-4">
                <div className="mb-8 mt-24">
                    <h1 className="luxury-heading text-4xl text-darkBrown mb-2">My Bookings</h1>
                    <p className="elegant-text text-darkBrown/70">View and manage all your travel bookings</p>
                </div>

                {!bookings || bookings.length === 0 ? (
                    <div className="bg-white border border-warmBrown/20 p-12 text-center">
                        <h2 className="luxury-heading text-2xl text-darkBrown mb-4">No Bookings Yet</h2>
                        <p className="elegant-text text-darkBrown/70 mb-6">Start your journey by booking an amazing destination</p>
                        <Link
                            to="/destinations"
                            className="inline-block border-2 border-warmBrown text-warmBrown px-8 py-3 font-body text-sm tracking-widest uppercase refined-transition hover:bg-warmBrown hover:text-cream"
                        >
                            Browse Destinations
                        </Link>
                    </div>
                ) : (
                    <div className="space-y-6">
                        {bookings.map((booking) => (
                            <div key={booking._id} className="bg-white border border-warmBrown/20 p-6 hover:border-warmBrown/40 refined-transition">
                                <div className="flex flex-col md:flex-row md:items-center md:justify-between">
                                    {/* Booking Info */}
                                    <div className="flex-1 mb-4 md:mb-0">
                                        <div className="flex items-start space-x-4">
                                            {booking.destinationId?.thumbnail && (
                                                <img
                                                    src={`${SERVER_URL}/${booking.destinationId.thumbnail}`}
                                                    alt={booking.destinationId?.name}
                                                    className="w-24 h-24 object-cover border border-warmBrown/20"
                                                />
                                            )}
                                            <div className="flex-1">
                                                <h3 className="font-heading text-xl text-darkBrown mb-1">
                                                    {booking.destinationId?.name || "Destination"}
                                                </h3>
                                                <p className="elegant-text text-darkBrown/70 text-sm mb-2">
                                                    {booking.destinationId?.location}
                                                </p>
                                                <div className="flex flex-wrap gap-2 mb-2">
                                                    <span className={`px-3 py-1 text-xs font-body ${getStatusColor(booking.status)}`}>
                                                        {booking.status.charAt(0).toUpperCase() + booking.status.slice(1)}
                                                    </span>
                                                    <span className={`px-3 py-1 text-xs font-body ${getPaymentColor(booking.paymentStatus)}`}>
                                                        Payment: {booking.paymentStatus.charAt(0).toUpperCase() + booking.paymentStatus.slice(1)}
                                                    </span>
                                                </div>
                                                <div className="text-sm elegant-text text-darkBrown/70 space-y-1">
                                                    <p>Travelers: {booking.numberOfTravelers}</p>
                                                    {booking.travelDate && (
                                                        <p>Travel Date: {new Date(booking.travelDate).toLocaleDateString()}</p>
                                                    )}
                                                    {booking.assignedAgent && (
                                                        <p>Agent: {booking.assignedAgent.name}</p>
                                                    )}
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Price & Actions */}
                                    <div className="flex flex-col items-end space-y-3">
                                        <div className="text-right">
                                            <p className="elegant-text text-darkBrown/70 text-sm">Total Amount</p>
                                            <p className="luxury-heading text-2xl text-warmBrown">
                                                ₹{booking.bookedPrice?.toLocaleString()}
                                            </p>
                                        </div>

                                        {booking.paymentStatus === "pending" && (
                                            <Link
                                                to={`/payment/${booking._id}`}
                                                className="border-2 border-warmBrown text-warmBrown px-6 py-2 font-body text-sm tracking-widest uppercase refined-transition hover:bg-warmBrown hover:text-cream"
                                            >
                                                Pay Now
                                            </Link>
                                        )}

                                        {booking.specialRequests && (
                                            <details className="text-sm elegant-text text-darkBrown/70">
                                                <summary className="cursor-pointer hover:text-warmBrown refined-transition">Special Requests</summary>
                                                <p className="mt-2 p-2 bg-cream border border-warmBrown/20">{booking.specialRequests}</p>
                                            </details>
                                        )}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default MyBookings;
