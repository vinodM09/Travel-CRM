import React, { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import axios from "axios";
import { Plus, Trash2, Mail, Phone, Award, Briefcase, CheckCircle } from "lucide-react";
import { useSnackbar } from "../../context/SnackbarContext";

const SERVER_URL = import.meta.env.VITE_SERVER_URL;

const ManageAgents = () => {
    const queryClient = useQueryClient();
    const { showSnackbar } = useSnackbar();
    const token = localStorage.getItem("token");
    const headers = {
        headers: { Authorization: `Bearer ${token}` },
    };

    const [showForm, setShowForm] = useState(false);
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        phone: "",
        experience: "",
    });

    const { data: agents, isLoading } = useQuery({
        queryKey: ["admin-agents"],
        queryFn: async () => {
            const res = await axios.get(`${SERVER_URL}/api/agents`, headers);
            return res.data.data;
        },
    });

    const createMutation = useMutation({
        mutationFn: async (data) => {
            await axios.post(`${SERVER_URL}/api/agents`, data, headers);
        },
        onSuccess: () => {
            queryClient.invalidateQueries(["admin-agents"]);
            showSnackbar("Agent created successfully!", "success");
            setShowForm(false);
            setFormData({ name: "", email: "", phone: "", experience: "" });
        },
        onError: (err) => {
            const errorMessage = err.response?.data?.message || "Failed to create agent";
            showSnackbar(errorMessage, "error");
        },
    });

    const deleteMutation = useMutation({
        mutationFn: async (id) => {
            await axios.delete(`${SERVER_URL}/api/agents/${id}`, headers);
        },
        onSuccess: () => {
            queryClient.invalidateQueries(["admin-agents"]);
            showSnackbar("Agent deleted successfully!", "success");
        },
        onError: (err) => {
            const errorMessage = err.response?.data?.message || "Failed to delete agent";
            showSnackbar(errorMessage, "error");
        },
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        createMutation.mutate({
            ...formData,
            experience: Number(formData.experience),
        });
    };

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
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
            {/* Header */}
            <div className="max-w-7xl mx-auto px-4 py-8">
                <div className="flex justify-between items-center mb-8 mt-24">
                    <div>
                        <h1 className="luxury-heading text-4xl text-darkBrown mb-2">Manage Travel Agents</h1>
                        <p className="elegant-text text-darkBrown/70">Add and manage your team of expert agents</p>
                    </div>
                    <button
                        onClick={() => setShowForm(!showForm)}
                        className="flex items-center space-x-2 border-2 border-warmBrown text-warmBrown px-6 py-3 font-body text-sm tracking-wide refined-transition hover:bg-warmBrown hover:text-cream"
                    >
                        {showForm ? <span>Cancel</span> : <><Plus className="w-4 h-4" /> <span>Add Agent</span></>}
                    </button>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 py-12">
                {showForm && (
                    <div className="bg-white border border-warmBrown/20 p-10 mb-12">
                        <h2 className="luxury-heading text-3xl text-darkBrown mb-8">Add New Travel Agent</h2>
                        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <input
                                type="text"
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                placeholder="Agent Name *"
                                required
                                className="px-4 py-3 border border-warmBrown/30 bg-cream/30 font-body text-darkBrown placeholder-darkBrown/50 focus:outline-none focus:border-warmBrown refined-transition"
                            />
                            <input
                                type="email"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                placeholder="Email *"
                                required
                                className="px-4 py-3 border border-warmBrown/30 bg-cream/30 font-body text-darkBrown placeholder-darkBrown/50 focus:outline-none focus:border-warmBrown refined-transition"
                            />
                            <input
                                type="tel"
                                name="phone"
                                value={formData.phone}
                                onChange={handleChange}
                                placeholder="Phone *"
                                required
                                className="px-4 py-3 border border-warmBrown/30 bg-cream/30 font-body text-darkBrown placeholder-darkBrown/50 focus:outline-none focus:border-warmBrown refined-transition"
                            />
                            <input
                                type="number"
                                name="experience"
                                value={formData.experience}
                                onChange={handleChange}
                                placeholder="Experience (years)"
                                className="px-4 py-3 border border-warmBrown/30 bg-cream/30 font-body text-darkBrown placeholder-darkBrown/50 focus:outline-none focus:border-warmBrown refined-transition"
                            />
                            <button
                                type="submit"
                                disabled={createMutation.isPending}
                                className="md:col-span-2 bg-warmBrown text-cream py-3 font-body text-sm tracking-widest uppercase refined-transition hover:bg-darkBrown disabled:opacity-50"
                            >
                                {createMutation.isPending ? "Creating..." : "Create Agent"}
                            </button>
                        </form>
                    </div>
                )}

                <div className="bg-white border border-warmBrown/20 overflow-hidden">
                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead className="bg-cream/50 border-b border-warmBrown/20">
                                <tr>
                                    <th className="px-6 py-4 text-left font-heading text-sm text-darkBrown tracking-wide">Name</th>
                                    <th className="px-6 py-4 text-left font-heading text-sm text-darkBrown tracking-wide">Email</th>
                                    <th className="px-6 py-4 text-left font-heading text-sm text-darkBrown tracking-wide">Phone</th>
                                    <th className="px-6 py-4 text-left font-heading text-sm text-darkBrown tracking-wide">Experience</th>
                                    <th className="px-6 py-4 text-left font-heading text-sm text-darkBrown tracking-wide">Active Bookings</th>
                                    <th className="px-6 py-4 text-left font-heading text-sm text-darkBrown tracking-wide">Status</th>
                                    <th className="px-6 py-4 text-left font-heading text-sm text-darkBrown tracking-wide">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-warmBrown/10">
                                {agents?.map((agent) => (
                                    <tr key={agent._id} className="hover:bg-cream/30 refined-transition">
                                        <td className="px-6 py-4 font-body text-darkBrown">{agent.name}</td>
                                        <td className="px-6 py-4 elegant-text text-sm text-darkBrown/70 flex items-center">
                                            <Mail className="w-4 h-4 mr-2 text-warmBrown" />
                                            {agent.email}
                                        </td>
                                        <td className="px-6 py-4 elegant-text text-sm text-darkBrown/70">
                                            <div className="flex items-center">
                                                <Phone className="w-4 h-4 mr-2 text-warmBrown" />
                                                {agent.phone}
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 elegant-text text-sm text-darkBrown/70">
                                            <div className="flex items-center">
                                                <Award className="w-4 h-4 mr-2 text-warmBrown" />
                                                {agent.experience || 0} years
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 elegant-text text-sm text-darkBrown/70">
                                            <div className="flex items-center">
                                                <Briefcase className="w-4 h-4 mr-2 text-warmBrown" />
                                                {agent.activeBookings?.length || 0}
                                            </div>
                                        </td>
                                        <td className="px-6 py-4">
                                            <span className={`inline-flex items-center px-3 py-1 text-xs font-body tracking-wide ${agent.status === "active" ? "bg-green-50 text-green-700 border border-green-200" : "bg-gray-50 text-gray-700 border border-gray-200"
                                                }`}>
                                                {agent.status === "active" && <CheckCircle className="w-3 h-3 mr-1" />}
                                                {agent.status}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4">
                                            <button
                                                onClick={() => {
                                                    if (confirm(`Delete agent ${agent.name}?`)) {
                                                        deleteMutation.mutate(agent._id);
                                                    }
                                                }}
                                                className="flex items-center space-x-1 text-red-600 hover:text-red-800 font-body text-sm refined-transition"
                                            >
                                                <Trash2 className="w-4 h-4" />
                                                <span>Delete</span>
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ManageAgents;
