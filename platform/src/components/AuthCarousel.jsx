import React, { useState, useEffect } from "react";

const AuthCarousel = () => {
    const [activeSlide, setActiveSlide] = useState(0);

    // Curated luxury travel images
    const carouselImages = [
        {
            url: "https://images.unsplash.com/photo-1540541338287-41700207dee6?w=1200&q=80",
            credit: "image credit: Paolo Nicolello"
        },
        {
            url: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=1200&q=80",
            credit: "image credit: Anmol Seth"
        },
        {
            url: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=1200&q=80",
            credit: "image credit: Sasha Kaunas"
        },
        {
            url: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1200&q=80",
            credit: "image credit: Bilderboken"
        },
        {
            url: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=1200&q=80",
            credit: "image credit: Fernando Álvarez Rodríguez"
        },
    ];

    // Auto-advance carousel every 4 seconds
    useEffect(() => {
        const interval = setInterval(() => {
            setActiveSlide((prev) => (prev + 1) % carouselImages.length);
        }, 4000);
        return () => clearInterval(interval);
    }, [carouselImages.length]);

    return (
        <div className="relative w-full h-full overflow-hidden">
            {carouselImages.map((image, index) => (
                <div
                    key={index}
                    className={`absolute inset-0 bg-cover bg-center transition-opacity duration-1000 ${index === activeSlide ? "opacity-100" : "opacity-0"
                        }`}
                    style={{ backgroundImage: `url('${image.url}')` }}
                >
                    {/* Subtle overlay */}
                    <div className="absolute inset-0 bg-gradient-to-br from-darkBrown/20 to-warmBrown/10"></div>

                    {/* Image Credit Badge */}
                    <div className="absolute bottom-6 left-6 z-20">
                        <div>
                            <p className="text-[10px] text-white/80 font-body">
                                {image.credit}
                            </p>
                        </div>
                    </div>
                </div>
            ))}
        </div>
    );
};

export default AuthCarousel;
