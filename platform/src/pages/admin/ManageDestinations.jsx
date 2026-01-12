import React, { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import axios from "axios";
import { Plus, Trash2, MapPin, Clock, TrendingUp, Star } from "lucide-react";
import { useSnackbar } from "../../context/SnackbarContext";

const SERVER_URL = import.meta.env.VITE_SERVER_URL;

const ManageDestinations = () => {
    const queryClient = useQueryClient();
    const { showSnackbar } = useSnackbar();
    const token = localStorage.getItem("token");
    const headers = {
        headers: { Authorization: `Bearer ${token}` },
    };

    const [showForm, setShowForm] = useState(false);
    const [formData, setFormData] = useState({
        name: "",
        description: "",
        location: "",
        price: "",
        duration: "",
        difficultyLevel: "moderate",
    });
    const [thumbnailFile, setThumbnailFile] = useState(null);
    const [thumbnailPreview, setThumbnailPreview] = useState(null);

    const { data: destinations, isLoading } = useQuery({
        queryKey: ["admin-destinations"],
        queryFn: async () => {
            const res = await axios.get(`${SERVER_URL}/api/destinations`);
            return res.data.data;
        },
    });

    const createMutation = useMutation({
        mutationFn: async (data) => {
            const config = {
                headers: {
                    Authorization: `Bearer ${token}`,
                    'Content-Type': 'multipart/form-data'
                }
            };
            await axios.post(`${SERVER_URL}/api/destinations`, data, config);
        },
        onSuccess: () => {
            queryClient.invalidateQueries(["admin-destinations"]);
            showSnackbar("Destination created successfully!", "success");
            setShowForm(false);
            setFormData({
                name: "",
                description: "",
                location: "",
                price: "",
                duration: "",
                difficultyLevel: "moderate",
            });
            setThumbnailFile(null);
            setThumbnailPreview(null);
        },
        onError: (err) => {
            const errorMessage = err.response?.data?.message || "Failed to create destination";
            showSnackbar(errorMessage, "error");
        },
    });

    const deleteMutation = useMutation({
        mutationFn: async (id) => {
            await axios.delete(`${SERVER_URL}/api/destinations/${id}`, headers);
        },
        onSuccess: () => {
            queryClient.invalidateQueries(["admin-destinations"]);
            showSnackbar("Destination deleted successfully!", "success");
        },
        onError: (err) => {
            const errorMessage = err.response?.data?.message || "Failed to delete destination";
            showSnackbar(errorMessage, "error");
        },
    });

    const handleSubmit = (e) => {
        e.preventDefault();

        // Create FormData for file upload
        const submitData = new FormData();
        submitData.append('name', formData.name);
        submitData.append('description', formData.description);
        submitData.append('location', formData.location);
        submitData.append('price', Number(formData.price));
        submitData.append('duration', formData.duration);
        submitData.append('difficultyLevel', formData.difficultyLevel);

        // Append thumbnail if selected
        if (thumbnailFile) {
            submitData.append('thumbnail', thumbnailFile);
        }

        createMutation.mutate(submitData);
    };

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleThumbnailChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setThumbnailFile(file);

            // Create preview
            const reader = new FileReader();
            reader.onloadend = () => {
                setThumbnailPreview(reader.result);
            };
            reader.readAsDataURL(file);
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
            {/* Header */}
            <div className="max-w-7xl mx-auto px-4 py-8">
                <div className="flex justify-between items-center mb-8 mt-24">
                    <div>
                        <h1 className="luxury-heading text-4xl text-darkBrown mb-2">Manage Destinations</h1>
                        <p className="elegant-text text-darkBrown/70">Create and manage travel experiences</p>
                    </div>
                    <button
                        onClick={() => setShowForm(!showForm)}
                        className="flex items-center space-x-2 border-2 border-warmBrown text-warmBrown px-6 py-3 font-body text-sm tracking-wide refined-transition hover:bg-warmBrown hover:text-cream"
                    >
                        {showForm ? <span>Cancel</span> : <><Plus className="w-4 h-4" /> <span>Add Destination</span></>}
                    </button>
                </div>
            </div>

            <div className="max-w-7xl mx-auto px-4 py-12">
                {showForm && (
                    <div className="bg-white border border-warmBrown/20 p-10 mb-12">
                        <h2 className="luxury-heading text-3xl text-darkBrown mb-8">Add New Destination</h2>
                        <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <input
                                type="text"
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                placeholder="Destination Name *"
                                required
                                className="px-4 py-3 border border-warmBrown/30 bg-cream/30 font-body text-darkBrown placeholder-darkBrown/50 focus:outline-none focus:border-warmBrown refined-transition"
                            />
                            <input
                                type="text"
                                name="location"
                                value={formData.location}
                                onChange={handleChange}
                                placeholder="Location *"
                                required
                                className="px-4 py-3 border border-warmBrown/30 bg-cream/30 font-body text-darkBrown placeholder-darkBrown/50 focus:outline-none focus:border-warmBrown refined-transition"
                            />
                            <input
                                type="number"
                                name="price"
                                value={formData.price}
                                onChange={handleChange}
                                placeholder="Price *"
                                required
                                className="px-4 py-3 border border-warmBrown/30 bg-cream/30 font-body text-darkBrown placeholder-darkBrown/50 focus:outline-none focus:border-warmBrown refined-transition"
                            />
                            <input
                                type="text"
                                name="duration"
                                value={formData.duration}
                                onChange={handleChange}
                                placeholder="Duration (e.g., 5 Days 4 Nights) *"
                                required
                                className="px-4 py-3 border border-warmBrown/30 bg-cream/30 font-body text-darkBrown placeholder-darkBrown/50 focus:outline-none focus:border-warmBrown refined-transition"
                            />
                            <select
                                name="difficultyLevel"
                                value={formData.difficultyLevel}
                                onChange={handleChange}
                                className="px-4 py-3 border border-warmBrown/30 bg-cream/30 font-body text-darkBrown focus:outline-none focus:border-warmBrown refined-transition"
                            >
                                <option value="easy">Easy</option>
                                <option value="moderate">Moderate</option>
                                <option value="difficult">Difficult</option>
                            </select>
                            <textarea
                                name="description"
                                value={formData.description}
                                onChange={handleChange}
                                placeholder="Description *"
                                required
                                rows="3"
                                className="px-4 py-3 border border-warmBrown/30 bg-cream/30 font-body text-darkBrown placeholder-darkBrown/50 focus:outline-none focus:border-warmBrown refined-transition md:col-span-2"
                            />

                            {/* Image Upload */}
                            <div className="md:col-span-2">
                                <label className="block elegant-text text-sm text-darkBrown/70 mb-2">
                                    Destination Image (Optional)
                                </label>
                                <input
                                    type="file"
                                    accept="image/*"
                                    onChange={handleThumbnailChange}
                                    className="w-full px-4 py-3 border border-warmBrown/30 bg-cream/30 font-body text-darkBrown focus:outline-none focus:border-warmBrown refined-transition file:mr-4 file:py-2 file:px-4 file:border-0 file:text-sm file:font-body file:bg-warmBrown file:text-cream hover:file:bg-darkBrown file:cursor-pointer"
                                />
                                {thumbnailPreview && (
                                    <div className="mt-4">
                                        <img
                                            src={thumbnailPreview}
                                            alt="Preview"
                                            className="w-full h-64 object-cover border border-warmBrown/20"
                                        />
                                    </div>
                                )}
                            </div>

                            <button
                                type="submit"
                                disabled={createMutation.isPending}
                                className="md:col-span-2 bg-warmBrown text-cream py-3 font-body text-sm tracking-widest uppercase refined-transition hover:bg-darkBrown disabled:opacity-50"
                            >
                                {createMutation.isPending ? "Creating..." : "Create Destination"}
                            </button>
                        </form>
                    </div>
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {destinations?.map((destination) => (
                        <div key={destination._id} className="bg-white border border-warmBrown/20 overflow-hidden">
                            <div className="p-6">
                                <h3 className="luxury-heading text-2xl text-darkBrown mb-3">{destination.name}</h3>
                                <p className="elegant-text text-sm text-darkBrown/70 mb-4 line-clamp-2">{destination.description}</p>
                                <div className="space-y-2 mb-6">
                                    <p className="elegant-text text-sm text-darkBrown/80 flex items-center">
                                        <MapPin className="w-4 h-4 mr-2 text-warmBrown" /> {destination.location}
                                    </p>
                                    <p className="elegant-text text-sm text-darkBrown/80 flex items-center">
                                        <TrendingUp className="w-4 h-4 mr-2 text-warmBrown" /> ₹{destination.price?.toLocaleString()}
                                    </p>
                                    <p className="elegant-text text-sm text-darkBrown/80 flex items-center">
                                        <Clock className="w-4 h-4 mr-2 text-warmBrown" /> {destination.duration}
                                    </p>
                                    <p className="elegant-text text-sm text-darkBrown/80 flex items-center capitalize">
                                        <Star className="w-4 h-4 mr-2 text-warmBrown" /> {destination.difficultyLevel}
                                    </p>
                                </div>
                                <button
                                    onClick={() => {
                                        if (confirm(`Delete ${destination.name}?`)) {
                                            deleteMutation.mutate(destination._id);
                                        }
                                    }}
                                    className="w-full flex items-center justify-center space-x-2 bg-red-100 text-red-700 py-2.5 font-body text-sm tracking-wide refined-transition hover:bg-red-200 border border-red-200"
                                >
                                    <Trash2 className="w-4 h-4" />
                                    <span>Delete</span>
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default ManageDestinations;
