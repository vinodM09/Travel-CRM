import React, { useState } from "react";
import { useSearchParams, useLocation } from "react-router-dom";
import axios from "axios";
import AuthCarousel from "../../components/AuthCarousel";
import { useSnackbar } from "../../context/SnackbarContext";

const SERVER_URL = import.meta.env.VITE_SERVER_URL;
const PUBLIC_USEREMAIL = import.meta.env.VITE_PUBLIC_USEREMAIL;
const PUBLIC_USERPASS = import.meta.env.VITE_PUBLIC_USERPASS;

const Auth = () => {
    const [searchParams, setSearchParams] = useSearchParams();
    const location = useLocation();
    const { showSnackbar } = useSnackbar();

    // Determine mode from URL params or path (default to login)
    const paramMode = searchParams.get("mode");
    const pathMode = location.pathname === "/register" ? "register" : "login";
    const mode = paramMode || pathMode;
    const isLogin = mode === "login";

    const [loginData, setLoginData] = useState({
        email: "usethistologin@gmail.com",
        password: "usethispass"
    });
    const [registerData, setRegisterData] = useState({
        name: "",
        email: "",
        password: "",
        confirmPassword: "",
    });
    const [error, setError] = useState("");
    const [isLoading, setIsLoading] = useState(false);

    const switchMode = (newMode) => {
        setSearchParams({ mode: newMode });
        setError("");
    };

    const handleLoginChange = (e) => {
        setLoginData({ ...loginData, [e.target.name]: e.target.value });
    };

    const handleRegisterChange = (e) => {
        setRegisterData({ ...registerData, [e.target.name]: e.target.value });
    };

    const handleLoginSubmit = async (e) => {
        e.preventDefault();
        setError("");
        setIsLoading(true);

        try {
            const response = await axios.post(`${SERVER_URL}/login`, loginData);
            localStorage.setItem("token", response.data.token);
            showSnackbar("Login successful! Welcome back.", "success");
            setTimeout(() => {
                window.location.href = "/";
            }, 500);
        } catch (err) {
            const errorMessage = err.response?.data?.message || "Login failed";
            setError(errorMessage);
            showSnackbar(errorMessage, "error");
        } finally {
            setIsLoading(false);
        }
    };

    const handleRegisterSubmit = async (e) => {
        e.preventDefault();
        setError("");

        if (registerData.password !== registerData.confirmPassword) {
            const errorMsg = "Passwords do not match";
            setError(errorMsg);
            showSnackbar(errorMsg, "error");
            return;
        }

        if (registerData.password.length < 8) {
            const errorMsg = "Password must be at least 8 characters";
            setError(errorMsg);
            showSnackbar(errorMsg, "error");
            return;
        }

        setIsLoading(true);

        try {
            const response = await axios.post(`${SERVER_URL}/signup`, {
                name: registerData.name,
                email: registerData.email,
                password: registerData.password,
            });
            localStorage.setItem("token", response.data.token);
            showSnackbar("Account created successfully! Welcome to Roamly.", "success");
            setTimeout(() => {
                window.location.href = "/";
            }, 500);
        } catch (err) {
            const errorMessage = err.response?.data?.message || "Registration failed";
            setError(errorMessage);
            showSnackbar(errorMessage, "error");
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-lightCream px-4 py-12 pt-32">
            <div className="max-w-7xl w-full bg-white shadow-2xl overflow-hidden">
                <div className="relative flex flex-col lg:flex-row h-[580px]">
                    <div className={`
                        w-full lg:w-1/2 p-6 lg:p-10 flex flex-col justify-center 
                        transition-all duration-700 ease-in-out z-10 bg-white
                        ${!isLogin ? 'lg:translate-x-full' : 'lg:translate-x-0'}
                    `}>
                        <div className="max-w-md mx-auto w-full">
                            <div className="text-center mb-6">
                                <h1 className="luxury-heading text-3xl text-darkBrown mb-2">
                                    {isLogin ? "Welcome Back" : "Join Roamly"}
                                </h1>
                                <p className="elegant-text text-darkBrown/70">
                                    {isLogin ? "Sign in to continue your journey" : "Begin your journey with us"}
                                </p>
                            </div>

                            {/* Demo Credentials Note */}
                            {isLogin && (
                                <div className="mb-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
                                    <div className="flex items-start">
                                        <div className="flex-shrink-0">
                                            <svg className="h-5 w-5 text-blue-400" viewBox="0 0 20 20" fill="currentColor">
                                                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                                            </svg>
                                        </div>
                                        <div className="ml-3">
                                            <h3 className="text-sm font-medium text-blue-800">Hey Explorer</h3>
                                            <div className="mt-2 text-xs text-blue-700">
                                                <p>Use the pre-filled credentials to access the admin dashboard and explore the project features.</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            )}

                            {error && (
                                <div className="mb-6 p-4 bg-red-50 border border-red-200 text-red-700 font-body text-sm">
                                    {error}
                                </div>
                            )}

                            <div className="relative">
                                {/* Login Form */}
                                <div className={`transition-all duration-500 ${isLogin ? 'opacity-100 translate-y-0 relative z-10' : 'opacity-0 translate-y-4 absolute inset-0 -z-10 pointer-events-none'}`}>
                                    <form onSubmit={handleLoginSubmit} className="space-y-4">
                                        <div>
                                            <label className="block font-body text-sm text-darkBrown mb-1.5 tracking-wide">
                                                Email Address
                                            </label>
                                            <input
                                                type="email"
                                                name="email"
                                                value={loginData.email}
                                                onChange={handleLoginChange}
                                                required
                                                className="w-full px-4 py-2.5 border border-warmBrown/30 bg-cream/30 font-body text-darkBrown focus:outline-none focus:border-warmBrown refined-transition"
                                                placeholder="you@example.com"
                                            />
                                        </div>

                                        <div>
                                            <label className="block font-body text-sm text-darkBrown mb-1.5 tracking-wide">
                                                Password
                                            </label>
                                            <input
                                                type="password"
                                                name="password"
                                                value={loginData.password}
                                                onChange={handleLoginChange}
                                                required
                                                className="w-full px-4 py-2.5 border border-warmBrown/30 bg-cream/30 font-body text-darkBrown focus:outline-none focus:border-warmBrown refined-transition"
                                                placeholder="••••••••"
                                            />
                                        </div>

                                        <button
                                            type="submit"
                                            disabled={isLoading}
                                            className="w-full bg-warmBrown text-cream py-3 font-body text-sm tracking-widest uppercase refined-transition hover:bg-darkBrown disabled:opacity-50 disabled:cursor-not-allowed shadow-md hover:shadow-lg"
                                        >
                                            {isLoading ? "Signing In..." : "Sign In"}
                                        </button>
                                    </form>

                                    <p className="mt-6 text-center font-body text-sm text-darkBrown/70">
                                        Don't have an account?{" "}
                                        <button
                                            onClick={() => switchMode("register")}
                                            className="text-warmBrown hover:text-darkBrown refined-transition font-medium underline-offset-4 hover:underline"
                                        >
                                            Create one
                                        </button>
                                    </p>
                                </div>

                                {/* Register Form */}
                                <div className={`transition-all duration-500 ${!isLogin ? 'opacity-100 translate-y-0 relative z-10' : 'opacity-0 translate-y-4 absolute inset-0 -z-10 pointer-events-none'}`}>
                                    <form onSubmit={handleRegisterSubmit} className="space-y-4">
                                        <div>
                                            <label className="block font-body text-sm text-darkBrown mb-1.5 tracking-wide">
                                                Full Name
                                            </label>
                                            <input
                                                type="text"
                                                name="name"
                                                value={registerData.name}
                                                onChange={handleRegisterChange}
                                                required
                                                className="w-full px-4 py-2.5 border border-warmBrown/30 bg-cream/30 font-body text-darkBrown focus:outline-none focus:border-warmBrown refined-transition"
                                                placeholder="John Doe"
                                            />
                                        </div>

                                        <div>
                                            <label className="block font-body text-sm text-darkBrown mb-1.5 tracking-wide">
                                                Email Address
                                            </label>
                                            <input
                                                type="email"
                                                name="email"
                                                value={registerData.email}
                                                onChange={handleRegisterChange}
                                                required
                                                className="w-full px-4 py-2.5 border border-warmBrown/30 bg-cream/30 font-body text-darkBrown focus:outline-none focus:border-warmBrown refined-transition"
                                                placeholder="you@example.com"
                                            />
                                        </div>

                                        <div>
                                            <label className="block font-body text-sm text-darkBrown mb-1.5 tracking-wide">
                                                Password
                                            </label>
                                            <input
                                                type="password"
                                                name="password"
                                                value={registerData.password}
                                                onChange={handleRegisterChange}
                                                required
                                                className="w-full px-4 py-2.5 border border-warmBrown/30 bg-cream/30 font-body text-darkBrown focus:outline-none focus:border-warmBrown refined-transition"
                                                placeholder="••••••••"
                                            />
                                        </div>

                                        <div>
                                            <label className="block font-body text-sm text-darkBrown mb-1.5 tracking-wide">
                                                Confirm Password
                                            </label>
                                            <input
                                                type="password"
                                                name="confirmPassword"
                                                value={registerData.confirmPassword}
                                                onChange={handleRegisterChange}
                                                required
                                                className="w-full px-4 py-2.5 border border-warmBrown/30 bg-cream/30 font-body text-darkBrown focus:outline-none focus:border-warmBrown refined-transition"
                                                placeholder="••••••••"
                                            />
                                        </div>

                                        <button
                                            type="submit"
                                            disabled={isLoading}
                                            className="w-full bg-warmBrown text-cream py-3 font-body text-sm tracking-widest uppercase refined-transition hover:bg-darkBrown disabled:opacity-50 disabled:cursor-not-allowed shadow-md hover:shadow-lg"
                                        >
                                            {isLoading ? "Creating Account..." : "Create Account"}
                                        </button>
                                    </form>

                                    <p className="mt-6 text-center font-body text-sm text-darkBrown/70">
                                        Already have an account?{" "}
                                        <button
                                            onClick={() => switchMode("login")}
                                            className="text-warmBrown hover:text-darkBrown refined-transition font-medium underline-offset-4 hover:underline"
                                        >
                                            Sign in
                                        </button>
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className={`
                        hidden lg:block w-1/2 absolute top-0 bottom-0 right-0 overflow-hidden
                        transition-all duration-700 ease-in-out z-0
                        ${!isLogin ? 'translate-x-[-100%]' : 'translate-x-0'}
                    `}>
                        <div className="h-full w-full">
                            <AuthCarousel />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Auth;
