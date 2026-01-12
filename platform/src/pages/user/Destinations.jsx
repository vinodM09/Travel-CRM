import React, { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import DestinationCard from "../../components/DestinationCard";

const SERVER_URL = import.meta.env.VITE_SERVER_URL;

const Destinations = () => {
    const [filters, setFilters] = useState({
        search: "",
        difficulty: "",
        minPrice: "",
        maxPrice: "",
    });

    const { data, isLoading } = useQuery({
        queryKey: ["destinations", filters],
        queryFn: async () => {
            const params = new URLSearchParams();
            if (filters.search) params.append("search", filters.search);
            if (filters.difficulty) params.append("difficulty", filters.difficulty);
            if (filters.minPrice) params.append("minPrice", filters.minPrice);
            if (filters.maxPrice) params.append("maxPrice", filters.maxPrice);

            const res = await axios.get(`${SERVER_URL}/api/destinations?${params.toString()}`);
            return res.data;
        },
    });

    const handleFilterChange = (e) => {
        setFilters({ ...filters, [e.target.name]: e.target.value });
    };

    const clearFilters = () => {
        setFilters({
            search: "",
            difficulty: "",
            minPrice: "",
            maxPrice: "",
        });
    };

    return (
        <div className="min-h-screen bg-lightCream">
            <div className="max-w-7xl mx-auto px-4 py-8">
                <div className="mb-8 mt-24">
                    <h1 className="luxury-heading text-4xl text-darkBrown mb-2">Our Destinations</h1>
                    <p className="elegant-text text-darkBrown/70">Discover extraordinary journeys crafted for discerning travelers</p>
                </div>

                {/* Filters */}
                <div className="bg-white border border-warmBrown/20 p-8 mb-12">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        <input
                            type="text"
                            name="search"
                            value={filters.search}
                            onChange={handleFilterChange}
                            placeholder="Search destinations..."
                            className="px-4 py-3 border border-warmBrown/30 bg-cream/30 font-body text-darkBrown placeholder-darkBrown/50 focus:outline-none focus:border-warmBrown refined-transition"
                        />

                        <select
                            name="difficulty"
                            value={filters.difficulty}
                            onChange={handleFilterChange}
                            className="px-4 py-3 border border-warmBrown/30 bg-cream/30 font-body text-darkBrown focus:outline-none focus:border-warmBrown refined-transition"
                        >
                            <option value="">All Levels</option>
                            <option value="easy">Easy</option>
                            <option value="moderate">Moderate</option>
                            <option value="difficult">Difficult</option>
                        </select>

                        <input
                            type="number"
                            name="minPrice"
                            value={filters.minPrice}
                            onChange={handleFilterChange}
                            placeholder="Min Price"
                            className="px-4 py-3 border border-warmBrown/30 bg-cream/30 font-body text-darkBrown placeholder-darkBrown/50 focus:outline-none focus:border-warmBrown refined-transition"
                        />

                        <input
                            type="number"
                            name="maxPrice"
                            value={filters.maxPrice}
                            onChange={handleFilterChange}
                            placeholder="Max Price"
                            className="px-4 py-3 border border-warmBrown/30 bg-cream/30 font-body text-darkBrown placeholder-darkBrown/50 focus:outline-none focus:border-warmBrown refined-transition"
                        />
                    </div>

                    <button
                        onClick={clearFilters}
                        className="mt-6 text-warmBrown hover:text-darkBrown font-body text-sm tracking-wide refined-transition"
                    >
                        Clear all filters
                    </button>
                </div>

                {/* Results */}
                {isLoading ? (
                    <div className="flex justify-center py-20">
                        <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-warmBrown"></div>
                    </div>
                ) : data?.results === 0 ? (
                    <div className="text-center py-20">
                        <p className="elegant-text text-xl text-darkBrown/70">No destinations found. Please adjust your filters.</p>
                    </div>
                ) : (
                    <>
                        <p className="elegant-text text-darkBrown/70 mb-8">
                            Showing {data?.results || 0} {data?.results === 1 ? 'destination' : 'destinations'}
                        </p>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {data?.data?.map((destination) => (
                                <DestinationCard key={destination._id} destination={destination} />
                            ))}
                        </div>
                    </>
                )}
            </div>
        </div>
    );
};

export default Destinations;
