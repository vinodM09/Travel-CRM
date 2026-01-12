import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import { useAuth } from "../../context/AuthContext";

const SERVER_URL = import.meta.env.VITE_SERVER_URL;

const DestinationDetail = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { isLoggedIn } = useAuth();

    const { data: destination, isLoading } = useQuery({
        queryKey: ["destination", id],
        queryFn: async () => {
            const res = await axios.get(`${SERVER_URL}/api/destinations/${id}`);
            console.log(res.data.data);
            return res.data.data;
        },
    });

    const handleBookNow = () => {
        if (!isLoggedIn) {
            navigate("/login");
            return;
        }
        navigate(`/book/${id}`);
    };

    if (isLoading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-lightCream">
                <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-warmBrown"></div>
            </div>
        );
    }

    if (!destination) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-lightCream">
                <p className="elegant-text text-xl text-darkBrown/70">Destination not found</p>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-lightCream">
            {/* Header Image */}
            <div className="relative h-96 bg-warmBrown">
                {destination.thumbnail && (
                    <img
                        src={
                            destination.thumbnail.startsWith('http')
                                ? destination.thumbnail
                                : `${SERVER_URL}/${destination.thumbnail}`
                        }
                        alt={destination.name}
                        className="w-full h-full object-cover opacity-90"
                    />
                )}
                <div className="absolute inset-0 bg-black bg-opacity-30 flex items-end">
                    <div className="max-w-7xl mx-auto px-4 pb-12 w-full">
                        <h1 className="luxury-heading text-5xl text-white mb-4">{destination.name}</h1>
                        <p className="elegant-text text-xl text-white">{destination.location}</p>
                    </div>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 py-12">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Main Content */}
                    <div className="lg:col-span-2 space-y-8">
                        {/* Description */}
                        <div className="bg-white border border-warmBrown/20 p-8">
                            <h2 className="luxury-heading text-2xl text-darkBrown mb-4">About This Destination</h2>
                            <p className="elegant-text text-darkBrown/70 leading-relaxed">{destination.description}</p>
                        </div>

                        {/* Highlights */}
                        {destination.highlights && destination.highlights.length > 0 && (
                            <div className="bg-white border border-warmBrown/20 p-8">
                                <h2 className="luxury-heading text-2xl text-darkBrown mb-4">Highlights</h2>
                                <ul className="space-y-2">
                                    {destination.highlights.map((highlight, index) => (
                                        <li key={index} className="flex items-start">
                                            <span className="text-warmBrown mr-2">✓</span>
                                            <span className="elegant-text text-darkBrown/70">{highlight}</span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        )}

                        {/* Included/Not Included */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            {destination.included && destination.included.length > 0 && (
                                <div className="bg-cream border border-warmBrown/20 p-6">
                                    <h3 className="font-heading text-lg text-warmBrown mb-3">✓ What's Included</h3>
                                    <ul className="space-y-2">
                                        {destination.included.map((item, index) => (
                                            <li key={index} className="elegant-text text-darkBrown text-sm">{item}</li>
                                        ))}
                                    </ul>
                                </div>
                            )}

                            {destination.notIncluded && destination.notIncluded.length > 0 && (
                                <div className="bg-cream border border-warmBrown/20 p-6">
                                    <h3 className="font-heading text-lg text-darkBrown/70 mb-3">✗ Not Included</h3>
                                    <ul className="space-y-2">
                                        {destination.notIncluded.map((item, index) => (
                                            <li key={index} className="elegant-text text-darkBrown/60 text-sm">{item}</li>
                                        ))}
                                    </ul>
                                </div>
                            )}
                        </div>

                        {/* Itinerary */}
                        {destination.itinerary && destination.itinerary.length > 0 && (
                            <div className="bg-white border border-warmBrown/20 p-8">
                                <h2 className="luxury-heading text-2xl text-darkBrown mb-6">Itinerary</h2>
                                <div className="space-y-4">
                                    {destination.itinerary.map((day, index) => (
                                        <div key={index} className="border-l-4 border-warmBrown pl-4">
                                            <h3 className="font-heading text-darkBrown">
                                                Day {day.day}: {day.title}
                                            </h3>
                                            <p className="elegant-text text-darkBrown/70 mt-1">{day.description}</p>
                                            {day.activities && day.activities.length > 0 && (
                                                <ul className="mt-2 space-y-1">
                                                    {day.activities.map((activity, actIndex) => (
                                                        <li key={actIndex} className="elegant-text text-sm text-darkBrown/60 ml-4">
                                                            • {activity}
                                                        </li>
                                                    ))}
                                                </ul>
                                            )}
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Sidebar */}
                    <div className="lg:col-span-1">
                        <div className="bg-white border border-warmBrown/20 p-8 sticky top-24">
                            <div className="text-center mb-6">
                                <p className="elegant-text text-darkBrown/70 mb-2">Starting from</p>
                                <p className="luxury-heading text-4xl text-warmBrown">₹{destination.price?.toLocaleString()}</p>
                                <p className="elegant-text text-darkBrown/60 text-sm">per person</p>
                            </div>

                            <div className="space-y-4 mb-6 border-t border-b border-warmBrown/20 py-4">
                                <div className="flex justify-between">
                                    <span className="elegant-text text-darkBrown/70">Duration</span>
                                    <span className="font-body font-semibold text-darkBrown">{destination.duration}</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="elegant-text text-darkBrown/70">Difficulty</span>
                                    <span className="font-body font-semibold text-darkBrown capitalize">{destination.difficultyLevel}</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="elegant-text text-darkBrown/70">Max Group Size</span>
                                    <span className="font-body font-semibold text-darkBrown">{destination.maxGroupSize} people</span>
                                </div>
                                {destination.bestTimeToVisit && (
                                    <div className="flex justify-between">
                                        <span className="elegant-text text-darkBrown/70">Best Time</span>
                                        <span className="font-body font-semibold text-darkBrown">{destination.bestTimeToVisit}</span>
                                    </div>
                                )}
                            </div>

                            <button
                                onClick={handleBookNow}
                                className="w-full border-2 border-warmBrown text-warmBrown py-4 font-body text-sm tracking-widest uppercase refined-transition hover:bg-warmBrown hover:text-cream"
                            >
                                Book Now
                            </button>

                            {destination.rating > 0 && (
                                <div className="mt-6 text-center">
                                    <div className="flex items-center justify-center mb-2">
                                        <span className="ml-2 luxury-heading text-xl text-darkBrown">{destination.rating.toFixed(1)}</span>
                                    </div>
                                    <p className="elegant-text text-darkBrown/60 text-sm">
                                        Based on {destination.totalBookings} bookings
                                    </p>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default DestinationDetail;
