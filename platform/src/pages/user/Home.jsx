import React, { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import { Compass, Mountain, Palmtree } from "lucide-react";

const SERVER_URL = import.meta.env.VITE_SERVER_URL;

const Home = () => {
    const [activeSlide, setActiveSlide] = useState(0);
    const [isVisible, setIsVisible] = useState({});
    const observerRefs = useRef({});

    const { data: destinations, isLoading } = useQuery({
        queryKey: ["featured-destinations"],
        queryFn: async () => {
            const res = await axios.get(`${SERVER_URL}/api/destinations?status=active`, { withCredentials: true });
            return res.data.data.slice(0, 3);
        },
    });

    // Hero carousel images
    const heroImages = [
        {
            url: "/images/home_page1.avif",
            credit: "Recal Media"
        },
        {
            url: "/images/home_page2.avif",
            credit: "Cristina Gottardi"
        },
        {
            url: "/images/home_page3.avif",
            credit: "Samuel Ferrara"
        },
        {
            url: "/images/home_page4.avif",
            credit: "Liam Pozz"
        },
    ];

    // Auto-advance carousel
    useEffect(() => {
        const interval = setInterval(() => {
            setActiveSlide((prev) => (prev + 1) % heroImages.length);
        }, 5000);
        return () => clearInterval(interval);
    }, [heroImages.length]);

    // Intersection Observer for scroll animations
    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        setIsVisible((prev) => ({ ...prev, [entry.target.dataset.section]: true }));
                    }
                });
            },
            { threshold: 0.15 }
        );

        Object.values(observerRefs.current).forEach((ref) => {
            if (ref) observer.observe(ref);
        });

        return () => observer.disconnect();
    }, []);

    return (
        <div className="min-h-screen bg-lightCream">
            {/* Hero Section with Carousel */}
            <section className="relative h-screen flex items-center justify-center overflow-hidden">
                {heroImages.map((image, index) => (
                    <div
                        key={index}
                        className={`absolute inset-0 bg-cover bg-center transition-opacity duration-1000 ${index === activeSlide ? "opacity-100" : "opacity-0"
                            }`}
                        style={{ backgroundImage: `url('${image.url}')` }}
                    >
                        <div className="absolute inset-0 bg-gradient-to-b from-darkBrown/30 to-darkBrown/10"></div>

                        {/* Image Credit Badge */}
                        <div className="absolute bottom-8 left-8 z-30 hidden md:block">
                            <div>
                                <p className="text-xs text-white/90 font-body">
                                    image credit: <span className="opacity-75">{image.credit}</span>
                                </p>
                            </div>
                        </div>
                    </div>
                ))}

                <div className="relative z-10 max-w-5xl mx-auto text-center px-4">
                    <h1 className="luxury-heading text-6xl md:text-7xl lg:text-8xl text-white mb-8 drop-shadow-lg">
                        Crafted for
                        <br />
                        Discerning Traveler
                    </h1>
                    <p className="elegant-text text-xl md:text-2xl text-white/90 mb-12 max-w-2xl mx-auto drop-shadow">
                        Sophisticated travel experiences tailored for discerning explorers
                    </p>
                </div>

                {/* Carousel indicators */}
                <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex space-x-2 z-20">
                    {heroImages.map((_, index) => (
                        <button
                            key={index}
                            onClick={() => setActiveSlide(index)}
                            className={`w-2 h-2 rounded-full transition-all ${index === activeSlide ? "bg-white w-8" : "bg-white/50"
                                }`}
                        />
                    ))}
                </div>
            </section>

            {/* Tagline Section */}
            <section
                ref={(el) => (observerRefs.current.tagline = el)}
                data-section="tagline"
                className={`py-20 px-4 bg-white transition-all duration-1000 ${isVisible.tagline ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
                    }`}
            >
                <div className="max-w-4xl mx-auto text-center">
                    <h2 className="luxury-heading text-4xl md:text-5xl text-darkBrown mb-6">
                        An exclusive retreat of comfort
                        <br />
                        and sophistication
                    </h2>
                    <p className="elegant-text text-lg text-darkBrown/70 leading-relaxed max-w-3xl mx-auto">
                        Nestled in serene settings, our luxury travel experiences offer a perfect blend of elegance, comfort, and world-class hospitality. Designed for the discerning traveler, each destination is crafted with intimate interiors, modern amenities, and breathtaking views.
                    </p>
                </div>
            </section>

            {/* Animated Image Grid Section */}
            <section className="py-20 px-4 bg-cream">
                <div className="max-w-7xl mx-auto">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                        {/* Left: Text Content */}
                        <div
                            ref={(el) => (observerRefs.current.imageGrid = el)}
                            data-section="imageGrid"
                            className={`space-y-6 transition-all duration-1000 delay-200 ${isVisible.imageGrid ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-10"
                                }`}
                        >
                            <p className="font-accent text-tan text-lg tracking-widest uppercase">Reservations</p>
                            <h2 className="luxury-heading text-4xl md:text-5xl text-darkBrown">
                                Escape to breathtaking scenery, wildlife, and serenity
                            </h2>
                            <p className="elegant-text text-lg text-darkBrown/70 leading-relaxed">
                                Immerse yourself in nature's grandeur with our carefully curated destinations. From pristine mountain lakes to luxury infinity pools, every moment is designed to reconnect you with what matters.
                            </p>
                            <Link
                                to="/destinations"
                                className="inline-block border-2 border-warmBrown text-warmBrown px-8 py-3 font-body text-sm tracking-widest uppercase refined-transition hover:bg-warmBrown hover:text-cream"
                            >
                                Learn More
                            </Link>
                        </div>

                        {/* Right: Image Mosaic */}
                        <div className="grid grid-cols-2 gap-4">
                            {/* Large image - full width */}
                            <div
                                className={`col-span-2 h-64 overflow-hidden transition-all duration-700 ${isVisible.imageGrid ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
                                    }`}
                            >
                                <img
                                    src="https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800&q=80"
                                    alt="Luxury Pool"
                                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                                />
                            </div>

                            {/* Medium images - two columns */}
                            <div
                                className={`h-48 overflow-hidden transition-all duration-700 delay-200 ${isVisible.imageGrid ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
                                    }`}
                            >
                                <img
                                    src="https://images.unsplash.com/photo-1551632811-561732d1e306?w=400&q=80"
                                    alt="Mountain Hiking"
                                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                                />
                            </div>
                            <div
                                className={`h-48 overflow-hidden transition-all duration-700 delay-300 ${isVisible.imageGrid ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
                                    }`}
                            >
                                <img
                                    src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&q=80"
                                    alt="Mountain Lake"
                                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                                />
                            </div>

                            {/* Small images - two columns */}
                            <div
                                className={`h-40 overflow-hidden transition-all duration-700 delay-400 ${isVisible.imageGrid ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
                                    }`}
                            >
                                <img
                                    src="https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=400&q=80"
                                    alt="Forest Trail"
                                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                                />
                            </div>
                            <div
                                className={`h-40 overflow-hidden transition-all duration-700 delay-500 ${isVisible.imageGrid ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
                                    }`}
                            >
                                <img
                                    src="https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=400&q=80"
                                    alt="Luxury Lodge"
                                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Features Grid */}
            <section
                ref={(el) => (observerRefs.current.features = el)}
                data-section="features"
                className={`py-20 px-4 bg-white transition-all duration-1000 ${isVisible.features ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
                    }`}
            >
                <div className="max-w-7xl mx-auto">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                        <div className="text-center p-8">
                            <div className="flex justify-center mb-6">
                                <Compass className="w-16 h-16 text-tan" strokeWidth={1.5} />
                            </div>
                            <h3 className="font-heading text-2xl text-darkBrown mb-4">Curated Destinations</h3>
                            <p className="elegant-text text-darkBrown/70">
                                Handpicked travel experiences to the world's most exclusive locations
                            </p>
                        </div>
                        <div className="text-center p-8">
                            <div className="flex justify-center mb-6">
                                <Mountain className="w-16 h-16 text-tan" strokeWidth={1.5} />
                            </div>
                            <h3 className="font-heading text-2xl text-darkBrown mb-4">Expert Guidance</h3>
                            <p className="elegant-text text-darkBrown/70">
                                Dedicated travel agents to craft your perfect journey
                            </p>
                        </div>
                        <div className="text-center p-8">
                            <div className="flex justify-center mb-6">
                                <Palmtree className="w-16 h-16 text-tan" strokeWidth={1.5} />
                            </div>
                            <h3 className="font-heading text-2xl text-darkBrown mb-4">Bespoke Experiences</h3>
                            <p className="elegant-text text-darkBrown/70">
                                Personalized itineraries crafted for discerning travelers
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-24 px-4 bg-darkBrown text-cream">
                <div className="max-w-4xl mx-auto text-center">
                    <h2 className="luxury-heading text-5xl mb-8">Begin Your Journey</h2>
                    <p className="elegant-text text-xl text-cream/80 mb-12">
                        Discover unparalleled luxury and create memories that last a lifetime
                    </p>
                    <Link
                        to="/destinations"
                        className="inline-block border-2 border-warmBrown text-warmBrown px-8 py-3 font-body text-sm tracking-widest uppercase refined-transition hover:bg-warmBrown hover:text-cream"
                    >
                        Get Started
                    </Link>
                </div>
            </section>
        </div>
    );
};

export default Home;
