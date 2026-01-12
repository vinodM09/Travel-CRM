import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useSnackbar } from "../context/SnackbarContext";
import { Menu, X } from "lucide-react";

const Header = () => {
    const { isLoggedIn, isAdmin, userInfo, logout } = useAuth();
    const { showSnackbar } = useSnackbar();
    const location = useLocation();
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);
    const ROAMLY_CRM_URL = import.meta.env.VITE_ROAMLY_CRM_URL;

    // Check if we're on the home page for transparent header
    const isHomePage = location.pathname === "/";
    const isLoginPage = location.pathname === "/login";
    const isRegisterPage = location.pathname === "/register";
    const isAuthPage = isLoginPage || isRegisterPage;
    const isTransparentPage = isHomePage || isAuthPage;

    const toggleMenu = () => setIsMenuOpen(!isMenuOpen);
    const closeMenu = () => setIsMenuOpen(false);

    // Scroll listener for header background change
    useEffect(() => {
        if (!isTransparentPage) return;

        const handleScroll = () => {
            // Hero section is 100vh
            const heroHalfHeight = window.innerHeight;
            setIsScrolled(window.scrollY > heroHalfHeight);
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, [isTransparentPage]);

    return (
        <>
            {/* Header */}
            <header
                className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${isTransparentPage && !isScrolled
                    ? "bg-none"
                    : "bg-cream/95 backdrop-blur-sm shadow-sm border-b border-warmBrown/20"
                    }`}
            >
                <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-center h-20">
                        {/* Logo */}
                        <Link to="/" className="flex items-center space-x-2 z-50">
                            <h1 className={`font-accent text-3xl tracking-wide transition-colors ${isHomePage && !isScrolled ? "text-white drop-shadow-lg" :
                                isAuthPage && !isScrolled ? "text-warmBrown" :
                                    "text-darkBrown"
                                }`}>
                                Roamly
                            </h1>
                        </Link>

                        {/* Hamburger Menu Button */}
                        <button
                            onClick={toggleMenu}
                            className={`p-2 rounded-lg transition-colors z-50 ${isHomePage && !isScrolled ? "text-white hover:bg-white/10" :
                                isAuthPage && !isScrolled ? "text-warmBrown hover:bg-warmBrown/10" :
                                    "text-darkBrown hover:bg-warmBrown/10"
                                }`}
                            aria-label="Toggle menu"
                        >
                            <Menu className="w-7 h-7" strokeWidth={1.5} />
                        </button>
                    </div>
                </nav>
            </header>

            {/* Overlay Backdrop */}
            <div
                className={`fixed inset-0 bg-black/50 backdrop-blur-sm z-40 transition-opacity duration-300 ${isMenuOpen ? "opacity-100" : "opacity-0 pointer-events-none"
                    }`}
                onClick={closeMenu}
            />

            {/* Sliding Menu Panel */}
            <div
                className={`fixed top-0 right-0 h-full w-full sm:w-96 bg-[#C4A57B] z-50 shadow-2xl transform transition-transform duration-500 ease-in-out ${isMenuOpen ? "translate-x-0" : "translate-x-full"
                    }`}
            >
                {/* Close Button - Aligned with hamburger position */}
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-end items-center h-20">
                        <button
                            onClick={closeMenu}
                            className="p-2 rounded-lg transition-colors text-white hover:bg-white/10"
                            aria-label="Close menu"
                        >
                            <X className="w-7 h-7" strokeWidth={1.5} />
                        </button>
                    </div>
                </div>

                {/* Menu Content */}
                <div className="flex flex-col h-full pt-24 overflow-y-auto">
                    <nav className="space-y-6 px-8 pb-6">
                        <Link
                            to="/"
                            onClick={closeMenu}
                            className="block text-cream hover:text-white font-body text-2xl tracking-wide refined-transition py-3 border-b border-cream/20"
                        >
                            Home
                        </Link>
                        <Link
                            to="/destinations"
                            onClick={closeMenu}
                            className="block text-cream hover:text-white font-body text-2xl tracking-wide refined-transition py-3 border-b border-cream/20"
                        >
                            Destinations
                        </Link>

                        {isLoggedIn && (
                            <Link
                                to="/my-bookings"
                                onClick={closeMenu}
                                className="block text-cream hover:text-white font-body text-2xl tracking-wide refined-transition py-3 border-b border-cream/20"
                            >
                                My Bookings
                            </Link>
                        )}

                        {isAdmin && (
                            <>
                                <Link
                                    to="/admin"
                                    onClick={closeMenu}
                                    className="block text-tan hover:text-white font-body font-medium text-2xl tracking-wide refined-transition py-3 border-b border-tan/40"
                                >
                                    Admin
                                </Link>
                                <a
                                    href={ROAMLY_CRM_URL}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    onClick={closeMenu}
                                    className="block text-tan hover:text-white font-body font-medium text-2xl tracking-wide refined-transition py-3 border-b border-tan/40"
                                >
                                    CRM
                                </a>
                            </>
                        )}
                    </nav>

                    {/* Auth Section */}
                    <div className="pb-8 space-y-4 px-8 border-cream/20 pt-16 mt-16">
                        {isLoggedIn ? (
                            <>
                                <p className="text-cream/80 font-body text-sm mb-4">
                                    Welcome, {userInfo?.user?.name}
                                </p>
                                <button
                                    onClick={() => {
                                        logout(showSnackbar);
                                        closeMenu();
                                    }}
                                    className="w-1/2 bg-cream/10 border border-cream/30 text-cream px-3 py-3 font-body text-sm tracking-wide refined-transition hover:bg-cream hover:text-darkBrown"
                                >
                                    Logout
                                </button>
                            </>
                        ) : (
                            <>
                                <Link
                                    to="/login"
                                    onClick={closeMenu}
                                    className="block text-center bg-cream/10 border border-cream/30 text-cream px-6 py-3 font-body text-sm tracking-wide refined-transition hover:bg-cream/20"
                                >
                                    Login
                                </Link>
                                <Link
                                    to="/register"
                                    onClick={closeMenu}
                                    className="block text-center bg-cream text-darkBrown px-6 py-3 font-body text-sm tracking-wide refined-transition hover:bg-white"
                                >
                                    Sign Up
                                </Link>
                            </>
                        )}
                    </div>
                </div>
            </div>
        </>
    );
};

export default Header;
