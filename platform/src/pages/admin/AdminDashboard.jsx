import React from "react";
import { Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import { Package, Users, TrendingUp, MapPin, Calendar, DollarSign } from "lucide-react";

const SERVER_URL = import.meta.env.VITE_SERVER_URL;
const ROAMLY_CRM_URL = import.meta.env.VITE_ROAMLY_CRM_URL;

const AdminDashboard = () => {
    const token = localStorage.getItem("token");
    const headers = {
        headers: { Authorization: `Bearer ${token}` },
    };

    const { data: bookingStats } = useQuery({
        queryKey: ["booking-stats"],
        queryFn: async () => {
            const res = await axios.get(`${SERVER_URL}/api/bookings/admin/stats`, headers);
            return res.data.data;
        },
    });

    const { data: agents } = useQuery({
        queryKey: ["agents-count"],
        queryFn: async () => {
            const res = await axios.get(`${SERVER_URL}/api/agents`, headers);
            return res.data;
        },
    });

    const { data: destinations } = useQuery({
        queryKey: ["destinations-count"],
        queryFn: async () => {
            const res = await axios.get(`${SERVER_URL}/api/destinations`);
            return res.data;
        },
    });

    const totalBookings = bookingStats?.bookingStats?.reduce((acc, stat) => acc + stat.count, 0) || 0;
    const totalRevenue = bookingStats?.bookingStats?.reduce((acc, stat) => acc + (stat.totalRevenue || 0), 0) || 0;

    return (
        <div className="min-h-screen bg-lightCream">
            {/* Header */}
            <div className="max-w-7xl mx-auto px-4 py-8">
                <div className="mb-8 mt-24">
                    <h1 className="luxury-heading text-4xl text-darkBrown mb-2">Admin Dashboard</h1>
                    <p className="elegant-text text-darkBrown/70">Manage your luxury travel platform</p>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 py-12">
                {/* Stats Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
                    <div className="bg-white border border-warmBrown/20 p-8">
                        <div className="flex items-center justify-between mb-4">
                            <Calendar className="w-8 h-8 text-warmBrown" />
                        </div>
                        <h3 className="elegant-text text-sm text-darkBrown/60 mb-2 tracking-wide">Total Bookings</h3>
                        <p className="luxury-heading text-4xl text-darkBrown">{totalBookings}</p>
                    </div>

                    <div className="bg-white border border-warmBrown/20 p-8">
                        <div className="flex items-center justify-between mb-4">
                            <DollarSign className="w-8 h-8 text-tan" />
                        </div>
                        <h3 className="elegant-text text-sm text-darkBrown/60 mb-2 tracking-wide">Total Revenue</h3>
                        <p className="luxury-heading text-4xl text-darkBrown">
                            ₹{totalRevenue.toLocaleString()}
                        </p>
                    </div>

                    <div className="bg-white border border-warmBrown/20 p-8">
                        <div className="flex items-center justify-between mb-4">
                            <Users className="w-8 h-8 text-warmBrown" />
                        </div>
                        <h3 className="elegant-text text-sm text-darkBrown/60 mb-2 tracking-wide">Travel Agents</h3>
                        <p className="luxury-heading text-4xl text-darkBrown">{agents?.results || 0}</p>
                    </div>

                    <div className="bg-white border border-warmBrown/20 p-8">
                        <div className="flex items-center justify-between mb-4">
                            <MapPin className="w-8 h-8 text-tan" />
                        </div>
                        <h3 className="elegant-text text-sm text-darkBrown/60 mb-2 tracking-wide">Destinations</h3>
                        <p className="luxury-heading text-4xl text-darkBrown">{destinations?.results || 0}</p>
                    </div>
                </div>

                {/* Quick Actions */}
                <div className="bg-white border border-warmBrown/20 p-10 mb-12">
                    <h2 className="luxury-heading text-3xl text-darkBrown mb-8">Management</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        <Link
                            to="/admin/bookings"
                            className="group p-6 border-2 border-warmBrown/20 refined-transition hover:border-warmBrown hover:bg-cream/30"
                        >
                            <Calendar className="w-10 h-10 text-warmBrown mb-4 group-hover:text-darkBrown refined-transition" />
                            <p className="font-heading text-lg text-darkBrown">Manage Bookings</p>
                            <p className="elegant-text text-sm text-darkBrown/60 mt-2">View and manage all customer bookings</p>
                        </Link>

                        <Link
                            to="/admin/destinations"
                            className="group p-6 border-2 border-warmBrown/20 refined-transition hover:border-warmBrown hover:bg-cream/30"
                        >
                            <MapPin className="w-10 h-10 text-warmBrown mb-4 group-hover:text-darkBrown refined-transition" />
                            <p className="font-heading text-lg text-darkBrown">Manage Destinations</p>
                            <p className="elegant-text text-sm text-darkBrown/60 mt-2">Create and edit travel destinations</p>
                        </Link>

                        <Link
                            to="/admin/agents"
                            className="group p-6 border-2 border-warmBrown/20 refined-transition hover:border-warmBrown hover:bg-cream/30"
                        >
                            <Users className="w-10 h-10 text-warmBrown mb-4 group-hover:text-darkBrown refined-transition" />
                            <p className="font-heading text-lg text-darkBrown">Manage Agents</p>
                            <p className="elegant-text text-sm text-darkBrown/60 mt-2">Add and manage travel agents</p>
                        </Link>

                        <a
                            href={ROAMLY_CRM_URL}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group p-6 border-2 border-warmBrown/20 refined-transition hover:border-warmBrown hover:bg-cream/30"
                        >
                            <Package className="w-10 h-10 text-warmBrown mb-4 group-hover:text-darkBrown refined-transition" />
                            <p className="font-heading text-lg text-darkBrown">Switch to CRM</p>
                            <p className="elegant-text text-sm text-darkBrown/60 mt-2">Access full CRM dashboard</p>
                        </a>
                    </div>
                </div>

                {/* Booking Status Overview */}
                <div className="bg-white border border-warmBrown/20 p-10">
                    <h2 className="luxury-heading text-3xl text-darkBrown mb-8">Booking Overview</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {bookingStats?.bookingStats?.map((stat) => (
                            <div key={stat._id} className="p-6 bg-cream/30 border border-warmBrown/10">
                                <div className="flex justify-between items-start mb-3">
                                    <span className="font-heading text-sm text-darkBrown/70 capitalize tracking-wide">{stat._id}</span>
                                    <TrendingUp className="w-5 h-5 text-warmBrown" />
                                </div>
                                <p className="luxury-heading text-3xl text-darkBrown mb-2">{stat.count}</p>
                                <p className="elegant-text text-sm text-darkBrown/60">
                                    Revenue: ₹{(stat.totalRevenue || 0).toLocaleString()}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AdminDashboard;
