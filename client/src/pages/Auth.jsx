import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { useNavigate } from "react-router-dom";
import { Eye, EyeOff } from "lucide-react";
import axios from "axios";
import Alert from "@mui/material/Alert";
import { useAuth } from "../context/AuthContext";

const Auth = () => {
    const SERVER_URL = import.meta.env.VITE_SERVER_URL;
    const PUBLIC_USEREMAIL = import.meta.env.VITE_PUBLIC_USEREMAIL;
    const PUBLIC_USERPASS = import.meta.env.VITE_PUBLIC_USERPASS;
    const navigate = useNavigate();
    const { refetchUser } = useAuth();

    const [isLogin, setIsLogin] = useState(true);
    const [passwordVisible, setPasswordVisible] = useState(false);
    const [alert, setAlert] = useState({ type: "", message: "" });

    const [loginData, setLoginData] = useState({
        email: PUBLIC_USEREMAIL,
        password: PUBLIC_USERPASS,
    });

    const [registerData, setRegisterData] = useState({
        name: "",
        email: "",
        password: "",
        confirmPassword: "",
    });

    // Mobile background
    const mobileBackgroundStyle = `
    @media (max-width: 767px) {
      .auth-container {
        background-image: url(/images/roamly_crm_logo.png);
        background-size: cover;
        background-position: center;
        background-repeat: no-repeat;
      }
    }
  `;

    // Login mutation
    const loginMutation = useMutation({
        mutationFn: async (data) => {
            const res = await axios.post(`${SERVER_URL}/login`, data);
            return res.data;
        },
        onSuccess: async (data) => {
            localStorage.setItem("token", data.token);
            await refetchUser();
            setAlert({
                type: "success",
                message: `Welcome back, ${data.user?.name || "User"}!`,
            });
            setTimeout(() => {
                navigate("/crm/admin/dashboard", { replace: true });
            }, 100);
        },
        onError: (error) => {
            setAlert({
                type: "error",
                message: error.response?.data?.message || "Login failed",
            });
        },
    });

    // Register mutation
    const registerMutation = useMutation({
        mutationFn: async (data) => {
            const res = await axios.post(`${SERVER_URL}/signup`, data, {
                headers: { "Content-Type": "application/json" },
            });
            return res.data;
        },
        onSuccess: (data) => {
            localStorage.setItem("token", data.token);
            setAlert({
                type: "success",
                message: "Account created successfully!",
            });
            setAlert({
                type: "success",
                message: "Account created successfully!",
            });
            setTimeout(() => {
                navigate("/crm/admin", { replace: true });
                window.location.reload();
            }, 1500);
        },
        onError: (error) => {
            setAlert({
                type: "error",
                message: error.response?.data?.message || "Registration failed",
            });
        },
    });

    const handleLoginSubmit = (e) => {
        e.preventDefault();
        loginMutation.mutate(loginData);
    };

    const handleRegisterSubmit = (e) => {
        e.preventDefault();
        if (registerData.password.length < 8) return;
        if (registerData.password !== registerData.confirmPassword) {
            setAlert({ type: "error", message: "Passwords do not match" });
            return;
        }
        registerMutation.mutate(registerData);
    };

    const toggleAuthMode = () => {
        setIsLogin(!isLogin);
        setAlert({ type: "", message: "" });
    };

    return (
        <>
            <style>{mobileBackgroundStyle}</style>
            <div className="auth-container flex min-h-screen items-center justify-center p-4 bg-slate-50 md:bg-white">
                <div className="absolute inset-0 md:hidden"></div>

                <div className="relative bg-white rounded-xl shadow w-full max-w-4xl md:flex md:flex-row md:items-stretch overflow-hidden md:min-h-[500px]">

                    {/* Image Section (Left by default) */}
                    <div
                        className={`hidden md:flex md:w-1/2 md:flex-shrink-0 md:items-center md:justify-center transition-transform duration-700 ease-in-out transform ${isLogin ? 'md:translate-x-full' : 'md:translate-x-0'
                            }`}
                        style={{ zIndex: 10 }} // Keep image on top during swap if they overlap pixels
                    >
                        <div className="w-full h-full bg-slate-100 flex items-center justify-center">
                            <img
                                src="/images/roamly_crm_logo.png"
                                alt="Roamly CRM Logo"
                                className="w-full h-full object-cover"
                            />
                        </div>
                    </div>

                    {/* Form Section (Right by default) */}
                    <div
                        className={`flex-1 md:w-1/2 md:flex-shrink-0 p-6 flex flex-col justify-center transition-transform duration-700 ease-in-out transform ${isLogin ? 'md:-translate-x-full' : 'md:translate-x-0'
                            }`}
                    >
                        <div className="w-full max-w-sm mx-auto">
                            <h2 className="text-xl text-gray-800 mb-4 text-center transition-opacity duration-300">
                                {isLogin ? "Login" : "Create an Account"}
                            </h2>

                            {alert.message && (
                                <Alert
                                    severity={alert.type}
                                    className="mb-3"
                                    onClose={() => setAlert({ type: "", message: "" })}
                                >
                                    {alert.message}
                                </Alert>
                            )}

                            {/* Form Content Swapping */}
                            {isLogin ? (
                                <form onSubmit={handleLoginSubmit} className="space-y-3 animate-fadeIn">
                                    {/* Login Form Fields */}
                                    <div>
                                        <label className="block text-xs font-medium text-gray-600 mb-1">Email</label>
                                        <input
                                            type="email"
                                            name="email"
                                            value={loginData.email}
                                            onChange={(e) => setLoginData({ ...loginData, email: e.target.value })}
                                            className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-500 text-sm"
                                            placeholder="you@example.com"
                                            required
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-xs font-medium text-gray-600 mb-1">Password</label>
                                        <input
                                            type="password"
                                            name="password"
                                            value={loginData.password}
                                            onChange={(e) => setLoginData({ ...loginData, password: e.target.value })}
                                            className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-500 text-sm"
                                            placeholder="••••••••"
                                            required
                                        />
                                        {loginData.password.length > 0 && loginData.password.length < 8 && (
                                            <p className="text-red-500 text-xs mt-1">Password must be at least 8 characters</p>
                                        )}
                                    </div>
                                    <button
                                        type="submit"
                                        className="w-full bg-yellow-600 text-white py-2 rounded-lg hover:bg-yellow-700 transition text-sm font-medium mt-2"
                                        disabled={loginMutation.isPending}
                                    >
                                        {loginMutation.isPending ? "Logging in..." : "Login"}
                                    </button>
                                    <div className="text-center text-xs mt-3">
                                        <span className="text-gray-600">Don't have an account? </span>
                                        <button type="button" onClick={toggleAuthMode} className="text-yellow-600 hover:underline font-medium">Register</button>
                                    </div>
                                </form>
                            ) : (
                                <form onSubmit={handleRegisterSubmit} className="space-y-3 animate-fadeIn">
                                    {/* Register Form Fields */}
                                    <div>
                                        <label className="block text-xs font-medium text-gray-600 mb-1">Full Name</label>
                                        <input
                                            type="text"
                                            name="name"
                                            value={registerData.name}
                                            onChange={(e) => setRegisterData({ ...registerData, name: e.target.value })}
                                            className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-500 text-sm"
                                            placeholder="John Doe"
                                            required
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-xs font-medium text-gray-600 mb-1">Email</label>
                                        <input
                                            type="email"
                                            name="email"
                                            value={registerData.email}
                                            onChange={(e) => setRegisterData({ ...registerData, email: e.target.value })}
                                            className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-500 text-sm"
                                            placeholder="you@example.com"
                                            required
                                        />
                                    </div>
                                    <div className="relative">
                                        <label className="block text-xs font-medium text-gray-600 mb-1">Password</label>
                                        <input
                                            type={passwordVisible ? "text" : "password"}
                                            name="password"
                                            value={registerData.password}
                                            onChange={(e) => setRegisterData({ ...registerData, password: e.target.value })}
                                            className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-500 text-sm"
                                            placeholder="Enter your password"
                                            required
                                        />
                                        <button
                                            type="button"
                                            onClick={() => setPasswordVisible(!passwordVisible)}
                                            className="absolute right-3 top-8 text-gray-400"
                                        >
                                            {passwordVisible ? <EyeOff size={16} /> : <Eye size={16} />}
                                        </button>
                                        {registerData.password.length > 0 && registerData.password.length < 8 && (
                                            <p className="text-red-500 text-xs mt-1">Password must be at least 8 characters</p>
                                        )}
                                    </div>
                                    <div>
                                        <label className="block text-xs font-medium text-gray-600 mb-1">Confirm Password</label>
                                        <input
                                            type="password"
                                            name="confirmPassword"
                                            value={registerData.confirmPassword}
                                            onChange={(e) => setRegisterData({ ...registerData, confirmPassword: e.target.value })}
                                            className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-500 text-sm"
                                            placeholder="••••••••"
                                            required
                                        />
                                    </div>
                                    <button
                                        type="submit"
                                        className="w-full bg-yellow-600 text-white py-2 rounded-lg hover:bg-yellow-700 transition text-sm font-medium mt-2"
                                        disabled={registerMutation.isPending}
                                    >
                                        {registerMutation.isPending ? "Registering..." : "Register"}
                                    </button>
                                    <div className="text-center text-xs mt-3">
                                        <span className="text-gray-600">Already have an account? </span>
                                        <button type="button" onClick={toggleAuthMode} className="text-yellow-600 hover:underline font-medium">Login</button>
                                    </div>
                                </form>
                            )}
                        </div>
                    </div>
                </div>
            </div>

            <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fadeIn { animation: fadeIn 0.3s ease-in-out; }
      `}</style>
        </>
    );
};

export default Auth;
