import React from "react";
import { Link } from "react-router-dom";
import ImageWithCredit from "./ImageWithCredit";

const SERVER_URL = import.meta.env.VITE_SERVER_URL;

const DestinationCard = ({ destination }) => {
    return (
        <Link
            to={`/destinations/${destination._id}`}
            className="group block bg-white overflow-hidden refined-transition elegant-hover"
        >
            {/* Image */}
            <div className="relative h-80 overflow-hidden">
                <ImageWithCredit
                    src={
                        destination.thumbnail
                            ? (destination.thumbnail.startsWith('http')
                                ? destination.thumbnail
                                : `${SERVER_URL}/${destination.thumbnail}`)
                            : "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800"
                    }
                    alt={destination.name}
                    credit={destination.imageCredit || ""}
                    className="w-full h-full object-cover refined-transition group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-darkBrown/60 via-transparent to-transparent"></div>

                {/* Overlays */}
                <div className="absolute top-6 left-6">
                    <span className="bg-cream/90 text-darkBrown px-4 py-2 font-body text-xs tracking-widest uppercase">
                        {destination.duration}
                    </span>
                </div>

                {destination.difficultyLevel && (
                    <div className="absolute top-6 right-6">
                        <span className="bg-warmBrown/90 text-cream px-4 py-2 font-body text-xs tracking-widest uppercase">
                            {destination.difficultyLevel}
                        </span>
                    </div>
                )}

                {/* Bottom Text Overlay */}
                <div className="absolute bottom-6 left-6 right-6">
                    <h3 className="luxury-heading text-3xl text-cream mb-2">
                        {destination.name}
                    </h3>
                    <p className="font-body text-cream/90 text-sm flex items-center">
                        {destination.location}
                    </p>
                </div>
            </div>

            {/* Content */}
            <div className="p-6 bg-white border-b-2 border-tan/20">
                <p className="elegant-text text-sm text-darkBrown/70 mb-4 line-clamp-2">
                    {destination.description}
                </p>

                <div className="flex justify-between items-center pt-4 border-t border-warmBrown/20">
                    <div className="elegant-text text-sm text-darkBrown/60">
                        Starting from
                    </div>
                    <div className="font-heading text-3xl text-warmBrown">
                        ₹{destination.price?.toLocaleString()}
                    </div>
                </div>

                {destination.rating > 0 && (
                    <div className="mt-4 flex items-center text-sm">
                        <span className="elegant-text text-darkBrown/70">
                            {destination.rating.toFixed(1)} · {destination.totalBookings} reviews
                        </span>
                    </div>
                )}
            </div>
        </Link>
    );
};

export default DestinationCard;
