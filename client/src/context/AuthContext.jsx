import React, { createContext, useContext, useMemo } from "react";
import axios from "axios";
import { useQuery, useQueryClient } from "@tanstack/react-query";

const AuthContext = createContext(undefined);
const SERVER_URL = import.meta.env.VITE_SERVER_URL;

const fetchCurrentUser = async () => {
  const token = localStorage.getItem("token");
  if (!token) throw new Error("No token found");

  const res = await axios.get(`${SERVER_URL}/me`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  return res.data;
};

export const AuthProvider = ({ children }) => {
  const queryClient = useQueryClient();

  const {
    data: userInfo,
    isSuccess,
    refetch,
  } = useQuery({
    queryKey: ["user-info"],
    queryFn: fetchCurrentUser,
    retry: false,
  });

  const logout = () => {
    localStorage.removeItem("token"); // clear token
    queryClient.invalidateQueries({ queryKey: ["user-info"] });
    window.location.reload();
  };

  const contextValue = useMemo(
    () => ({
      userInfo: userInfo ?? null,
      isLoggedIn: isSuccess && !!userInfo,
      isAdmin: userInfo?.user?.role === "admin",
      refetchUser: refetch,
      logout,
    }),
    [userInfo, isSuccess, refetch]
  );

  return (
    <AuthContext.Provider value={contextValue}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used within an AuthProvider");
  return context;
};