import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useQuery, useMutation } from "@tanstack/react-query";
import axios from "axios";
import { useAuth } from "../../context/AuthContext";
import { useSnackbar } from "../../context/SnackbarContext";

const SERVER_URL = import.meta.env.VITE_SERVER_URL;

const BookingForm = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { userInfo } = useAuth();
    const { showSnackbar } = useSnackbar();

    const [formData, setFormData] = useState({
        numberOfTravelers: 1,
        travelDate: "",
        specialRequests: "",
    });
    const [error, setError] = useState("");

    const { data: destination } = useQuery({
        queryKey: ["destination", id],
        queryFn: async () => {
            const res = await axios.get(`${SERVER_URL}/api/destinations/${id}`);
            return res.data.data;
        },
    });

    const createBookingMutation = useMutation({
        mutationFn: async (bookingData) => {
            const token = localStorage.getItem("token");
            const res = await axios.post(`${SERVER_URL}/api/bookings`, bookingData, {
                headers: { Authorization: `Bearer ${token}` },
            });
            return res.data;
        },
        onSuccess: () => {
            showSnackbar("Booking created successfully! Redirecting...", "success");
            setTimeout(() => {
                navigate("/my-bookings");
            }, 500);
        },
        onError: (err) => {
            const errorMessage = err.response?.data?.message || "Booking failed";
            setError(errorMessage);
            showSnackbar(errorMessage, "error");
        },
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setError("");

        if (!formData.travelDate) {
            const errorMsg = "Please select a travel date";
            setError(errorMsg);
            showSnackbar(errorMsg, "error");
            return;
        }

        const totalPrice = destination?.price * formData.numberOfTravelers;

        createBookingMutation.mutate({
            destinationId: id,
            numberOfTravelers: Number(formData.numberOfTravelers),
            travelDate: formData.travelDate,
            specialRequests: formData.specialRequests,
            bookedPrice: totalPrice,
        });
    };

    if (!destination) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-lightCream">
                <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-warmBrown"></div>
            </div>
        );
    }

    const totalPrice = destination.price * formData.numberOfTravelers;

    return (
        <div className="min-h-screen bg-lightCream py-12 px-4">
            <div className="max-w-4xl mx-auto">
                <h1 className="luxury-heading text-4xl text-darkBrown mb-8 text-center">
                    Complete Your Booking
                </h1>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Booking Form */}
                    <div className="lg:col-span-2 bg-white border border-warmBrown/20 p-8">
                        {error && (
                            <div className="mb-6 p-4 bg-cream border border-warmBrown/30 text-darkBrown">
                                {error}
                            </div>
                        )}

                        <form onSubmit={handleSubmit} className="space-y-6">
                            {/* Traveler Info */}
                            <div>
                                <h2 className="luxury-heading text-xl text-darkBrown mb-4">Traveler Information</h2>
                                <div className="bg-cream border border-warmBrown/20 p-4">
                                    <p className="elegant-text text-darkBrown"><strong>Name:</strong> {userInfo?.user?.name}</p>
                                    <p className="elegant-text text-darkBrown"><strong>Email:</strong> {userInfo?.user?.email}</p>
                                </div>
                            </div>

                            {/* Number of Travelers */}
                            <div>
                                <label className="block elegant-text text-sm font-medium text-darkBrown mb-2">
                                    Number of Travelers *
                                </label>
                                <input
                                    type="number"
                                    name="numberOfTravelers"
                                    value={formData.numberOfTravelers}
                                    onChange={handleChange}
                                    min="1"
                                    max={destination.maxGroupSize}
                                    required
                                    className="w-full px-4 py-3 border border-warmBrown/30 bg-cream/30 font-body text-darkBrown focus:outline-none focus:border-warmBrown refined-transition"
                                />
                                <p className="elegant-text text-sm text-darkBrown/60 mt-1">
                                    Maximum {destination.maxGroupSize} travelers allowed
                                </p>
                            </div>

                            {/* Travel Date */}
                            <div>
                                <label className="block elegant-text text-sm font-medium text-darkBrown mb-2">
                                    Preferred Travel Date *
                                </label>
                                <input
                                    type="date"
                                    name="travelDate"
                                    value={formData.travelDate}
                                    onChange={handleChange}
                                    min={new Date().toISOString().split('T')[0]}
                                    required
                                    className="w-full px-4 py-3 border border-warmBrown/30 bg-cream/30 font-body text-darkBrown focus:outline-none focus:border-warmBrown refined-transition"
                                />
                            </div>

                            {/* Special Requests */}
                            <div>
                                <label className="block elegant-text text-sm font-medium text-darkBrown mb-2">
                                    Special Requests (Optional)
                                </label>
                                <textarea
                                    name="specialRequests"
                                    value={formData.specialRequests}
                                    onChange={handleChange}
                                    rows="4"
                                    className="w-full px-4 py-3 border border-warmBrown/30 bg-cream/30 font-body text-darkBrown focus:outline-none focus:border-warmBrown refined-transition"
                                    placeholder="Any dietary requirements, accessibility needs, or special requests..."
                                />
                            </div>

                            <button
                                type="submit"
                                disabled={createBookingMutation.isPending}
                                className="w-full border-2 border-warmBrown text-warmBrown py-4 font-body text-sm tracking-widest uppercase refined-transition hover:bg-warmBrown hover:text-cream disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                {createBookingMutation.isPending ? "Processing..." : "Confirm Booking"}
                            </button>
                        </form>
                    </div>

                    {/* Booking Summary */}
                    <div className="lg:col-span-1">
                        <div className="bg-white border border-warmBrown/20 p-6 sticky top-24">
                            <h2 className="luxury-heading text-xl text-darkBrown mb-4">Booking Summary</h2>

                            <div className="space-y-3 mb-6 pb-6 border-b border-warmBrown/20">
                                <div className="flex items-start space-x-3">
                                    {destination.thumbnail && (
                                        <img
                                            src={
                                                destination.thumbnail.startsWith('http')
                                                    ? destination.thumbnail
                                                    : `${SERVER_URL}/${destination.thumbnail}`
                                            }
                                            alt={destination.name}
                                            className="w-20 h-20 object-cover"
                                        />
                                    )}
                                    <div>
                                        <h3 className="font-heading font-semibold text-darkBrown">{destination.name}</h3>
                                        <p className="elegant-text text-sm text-darkBrown/70">{destination.location}</p>
                                    </div>
                                </div>
                            </div>

                            <div className="space-y-3 mb-6 pb-6 border-b border-warmBrown/20">
                                <div className="flex justify-between text-darkBrown/70">
                                    <span className="elegant-text">Price per person</span>
                                    <span className="font-body">₹{destination.price?.toLocaleString()}</span>
                                </div>
                                <div className="flex justify-between text-darkBrown/70">
                                    <span className="elegant-text">Number of travelers</span>
                                    <span className="font-body">× {formData.numberOfTravelers}</span>
                                </div>
                                <div className="flex justify-between text-darkBrown/70">
                                    <span className="elegant-text">Duration</span>
                                    <span className="font-body">{destination.duration}</span>
                                </div>
                            </div>

                            <div className="flex justify-between items-center luxury-heading text-xl text-darkBrown mb-4">
                                <span>Total Amount</span>
                                <span className="text-warmBrown">₹{totalPrice.toLocaleString()}</span>
                            </div>

                            <div className="bg-cream border border-warmBrown/20 p-4">
                                <p className="elegant-text text-sm text-darkBrown">
                                    <strong>Note:</strong> Your booking will be confirmed after review by our team. An agent will be assigned to assist you.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default BookingForm;
