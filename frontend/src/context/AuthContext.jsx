import { createContext, useState, useEffect } from "react";

import { loginUser, logoutUser, getCurrentUser } from "../api/auth.api";

import {
  setAccessToken,
  clearAccessToken,
  refreshAccessToken,
} from "../api/axios";

export const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;

    const initializeAuth = async () => {
      try {
        await refreshAccessToken();

        const currentUser = await getCurrentUser();

        if (active) {
          setUser(currentUser);
        }
      } catch {
        if (active) {
          clearAccessToken();
          setUser(null);
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    };

    const handleExpired = () => {
      clearAccessToken();
      setUser(null);
    };

    window.addEventListener("auth:expired", handleExpired);

    initializeAuth();

    return () => {
      active = false;

      window.removeEventListener("auth:expired", handleExpired);
    };
  }, []);

  const login = async (credentials) => {
    const data = await loginUser(credentials);

    setAccessToken(data.accessToken);
    setUser(data.user);

    return data.user;
  };

  const logout = async () => {
    await logoutUser();

    clearAccessToken();
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        login,
        logout,
        isAuthenticated: Boolean(user),
        isAdmin: user?.role === "ADMIN",
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
