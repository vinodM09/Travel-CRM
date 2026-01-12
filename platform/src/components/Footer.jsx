import React from "react";
import { Link } from "react-router-dom";

const Footer = () => {
    return (
        <footer className="bg-darkBrown text-cream border-t rounded-3xl">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                    {/* Brand */}
                    <div>
                        <h3 className="font-accent text-4xl text-tan mb-6 tracking-wide">
                            Roamly
                        </h3>
                        <p className="font-body text-cream/80 leading-relaxed text-sm">
                            Designed for the Way You Roam. Sophisticated travel experiences tailored for discerning explorers.
                        </p>
                        <p className="font-body text-cream/60 text-sm pt-4">
                            &copy; {new Date().getFullYear()} Roamly. All rights reserved.
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 className="font-heading text-lg text-cream mb-6 tracking-wide">Explore</h4>
                        <ul className="space-y-3">
                            <li>
                                <Link to="/destinations" className="font-body text-cream/80 hover:text-tan refined-transition text-sm">
                                    Destinations
                                </Link>
                            </li>
                            <li>
                                <Link to="/my-bookings" className="font-body text-cream/80 hover:text-tan refined-transition text-sm">
                                    My Bookings
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h4 className="font-heading text-lg text-cream mb-6 tracking-wide">Contact Us</h4>
                        <p className="font-body text-cream/80 text-sm leading-relaxed">Email: snvinod09@gmail.com</p>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
