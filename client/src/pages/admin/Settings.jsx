import React, { useState, useEffect } from "react";
import { useAuth } from "../../context/AuthContext";
import Alert from "@mui/material/Alert";

const Settings = () => {
  const { userInfo } = useAuth();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [alert, setAlert] = useState({ type: "", message: "" });

  useEffect(() => {
    if (userInfo?.user) {
      setName(userInfo.user.name || "");
      setEmail(userInfo.user.email || "");
      setPassword(userInfo.user.password || "");
    }
  }, [userInfo]);

  const handleSubmit = (e) => {
    e.preventDefault();

    const isAdmin = userInfo?.user?.role === "admin";

    if (!isAdmin && password !== userInfo?.user?.password) {
      setAlert({
        type: "error",
        message: "You are not allowed to change the public username or password unless you are an admin.",
      });
      setPassword(userInfo?.user?.password || "");
      return;
    }

    setAlert({ type: "success", message: "Settings updated successfully!" });
  };

  return (
    <div className="p-1 md:mt-0 md:p-10 bg-slate-50 min-h-screen">
      <h1 className="text-2xl mt-20 md:mt-0 md:text-3xl text-center font-normal text-gray-800 md:text-start mb-8">
        Settings
      </h1>

      {alert.message && (
        <Alert
          severity={alert.type}
          className="max-w-lg mb-4"
          onClose={() => setAlert({ type: "", message: "" })}
        >
          {alert.message}
        </Alert>
      )}

      <form
        onSubmit={handleSubmit}
        className="bg-white rounded-xl shadow p-6 md:p-8 max-w-lg space-y-6"
      >
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Admin Name
          </label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Email
          </label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Password
          </label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-500"
          />
        </div>

        <button
          type="submit"
          className="w-full bg-yellow-600 text-white rounded px-4 py-2 hover:bg-yellow-700 transition"
        >
          Update
        </button>
      </form>
    </div>
  );
};

export default Settings;