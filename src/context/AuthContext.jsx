import React, { createContext, useContext, useState, useEffect } from "react";
import { authApi } from "../api/authApi";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(localStorage.getItem("learnease_token") || null);
  const [loading, setLoading] = useState(true);

  // Initialize auth state from localStorage or fetch profile
  useEffect(() => {
    const initializeAuth = async () => {
      const storedToken = localStorage.getItem("learnease_token");
      const storedUser = localStorage.getItem("learnease_user");

      if (storedToken) {
        setToken(storedToken);
        if (storedUser) {
          try {
            setUser(JSON.parse(storedUser));
          } catch (e) {
            console.error("Failed to parse stored user", e);
          }
        }
        // Verify token with backend
        try {
          const data = await authApi.getMe();
          if (data && data.user) {
            setUser(data.user);
            localStorage.setItem("learnease_user", JSON.stringify(data.user));
          }
        } catch (err) {
          console.warn("Session expired or invalid, logging out");
          logout();
        }
      }
      setLoading(false);
    };

    initializeAuth();
  }, []);

  // Login handler
  const login = async (email, password, expectedRole = null) => {
    const data = await authApi.login({ email, password });
    if (data.success && data.token) {
      // Role normalization (Faculty in UI = instructor in backend)
      const backendRole = data.user.role;
      if (expectedRole) {
        const normalizedExpected =
          expectedRole.toLowerCase() === "faculty" ? "instructor" : expectedRole.toLowerCase();
        if (backendRole.toLowerCase() !== normalizedExpected) {
          throw new Error(
            `Access denied: This account has '${backendRole}' role, but you selected '${expectedRole}'.`
          );
        }
      }

      setToken(data.token);
      setUser(data.user);
      localStorage.setItem("learnease_token", data.token);
      localStorage.setItem("learnease_user", JSON.stringify(data.user));
      return data.user;
    } else {
      throw new Error(data.message || "Login failed");
    }
  };

  // Register handler
  const register = async (name, email, password, role = "student") => {
    // Map UI "faculty" to backend "instructor"
    const backendRole = role.toLowerCase() === "faculty" ? "instructor" : role.toLowerCase();
    const data = await authApi.register({
      name,
      email,
      password,
      role: backendRole,
    });
    if (data.success && data.token) {
      setToken(data.token);
      setUser(data.user);
      localStorage.setItem("learnease_token", data.token);
      localStorage.setItem("learnease_user", JSON.stringify(data.user));
      return data.user;
    } else {
      throw new Error(data.message || "Registration failed");
    }
  };

  // Logout handler
  const logout = () => {
    setToken(null);
    setUser(null);
    localStorage.removeItem("learnease_token");
    localStorage.removeItem("learnease_user");
  };

  // Update user in state
  const updateUser = (updatedFields) => {
    setUser((prev) => {
      const updated = { ...prev, ...updatedFields };
      localStorage.setItem("learnease_user", JSON.stringify(updated));
      return updated;
    });
  };

  const isAdmin = user?.role === "admin";
  const isFaculty = user?.role === "instructor";
  const isStudent = user?.role === "student";

  const value = {
    user,
    token,
    loading,
    isAdmin,
    isFaculty,
    isStudent,
    login,
    register,
    logout,
    updateUser,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};
