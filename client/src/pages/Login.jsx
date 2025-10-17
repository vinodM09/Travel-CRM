import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";
import Alert from "@mui/material/Alert";

const Login = () => {
  const SERVER_URL = import.meta.env.VITE_SERVER_URL;
  const PUBLIC_USEREMAIL = import.meta.env.VITE_PUBLIC_USEREMAIL;
  const PUBLIC_USERPASS = import.meta.env.VITE_PUBLIC_USERPASS;
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: PUBLIC_USEREMAIL,
    password: PUBLIC_USERPASS,
  });

  const [alert, setAlert] = useState({ type: "", message: "" });

  const mutation = useMutation({
    mutationFn: async (data) => {
      setAlert({
        type: "info",
        message: "Server is waking up (Render cold start). This may take a few seconds...",
      });

      const res = await axios.post(`${SERVER_URL}/login`, data);
      return res.data;
    },
    onSuccess: (data) => {
      localStorage.setItem("token", data.token);
      setAlert({
        type: "success",
        message: `Welcome back, ${data.user?.name || "User"}!`,
      });

      // Navigate after short delay so user can see alert
      setTimeout(() => {
        navigate("/admin/dashboard", { replace: true });
        window.location.reload();
      }, 1200);
    },
    onError: (error) => {
      console.log(error)
      setAlert({
        type: "error",
        message: error.response?.data?.message || "Something went wrong",
      });
    },
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    mutation.mutate(formData);
  };

  return (
    <div className="flex flex-col min-h-screen items-center justify-center bg-slate-50 p-4">
      <img src="/images/travel_crm.png" alt="tg" className="w-[9rem] mb-5" />
      <div className="bg-white rounded-xl shadow p-8 w-full max-w-md">
        <h2 className="text-2xl text-gray-800 mb-6 text-center">Login</h2>

        {/* Alert */}
        {alert.message && (
          <Alert
            severity={alert.type}
            className="mb-4"
            onClose={() => setAlert({ type: "", message: "" })}
          >
            {alert.message}
          </Alert>
        )}

        <form className="space-y-4" onSubmit={handleSubmit}>
          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">Email</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={(e) =>
                setFormData({ ...formData, [e.target.name]: e.target.value })
              }
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-500"
              placeholder="you@example.com"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">Password</label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={(e) =>
                setFormData({ ...formData, [e.target.name]: e.target.value })
              }
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-500"
              placeholder="••••••••"
              required
            />
            {formData.password.length > 0 && formData.password.length < 8 && (
              <p className="text-red-500 text-xs mt-1">
                Password must be at least 8 characters
              </p>
            )}
          </div>

          <div className="flex justify-between text-sm">
            <Link to="/forgot-password" className="text-yellow-600 hover:underline">
              Forgot password?
            </Link>
            <Link to="/register">
              <span>New user?</span>{" "}
              <span className="text-yellow-600 hover:underline">Register</span>
            </Link>
          </div>

          <button
            type="submit"
            className="w-full bg-yellow-600 text-white py-2 rounded-lg hover:bg-yellow-700 transition"
            disabled={mutation.isPending}
          >
            {mutation.isPending ? "Logging in..." : "Login"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;