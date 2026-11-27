import axiosClient from "./axiosClient";

export const authApi = {
  // Register a new user (student or instructor)
  register: async (userData) => {
    const response = await axiosClient.post("/auth/register", userData);
    return response.data;
  },

  // Login
  login: async (credentials) => {
    const response = await axiosClient.post("/auth/login", credentials);
    return response.data;
  },

  // Get current user profile
  getMe: async () => {
    const response = await axiosClient.get("/auth/me");
    return response.data;
  },

  // Change password
  changePassword: async (passwords) => {
    const response = await axiosClient.put("/auth/change-password", passwords);
    return response.data;
  },
};
