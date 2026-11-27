import axiosClient from "./axiosClient";

export const adminApi = {
  // Get admin statistics
  getDashboardStats: async () => {
    const response = await axiosClient.get("/admin/dashboard");
    return response.data;
  },

  // Get users (with optional role/search filters)
  getAllUsers: async (params = {}) => {
    const response = await axiosClient.get("/admin/users", { params });
    return response.data;
  },

  // Get single user by id
  getUserById: async (id) => {
    const response = await axiosClient.get(`/admin/users/${id}`);
    return response.data;
  },

  // Update user role
  updateUserRole: async (id, role) => {
    const response = await axiosClient.patch(`/admin/users/${id}/role`, { role });
    return response.data;
  },

  // Update user active status
  updateUserStatus: async (id, isActive) => {
    const response = await axiosClient.patch(`/users/${id}/status`, { isActive });
    return response.data;
  },

  // Delete user
  deleteUser: async (id) => {
    const response = await axiosClient.delete(`/admin/users/${id}`);
    return response.data;
  },

  // Get all courses overview for admin
  getAllCoursesAdmin: async (params = {}) => {
    const response = await axiosClient.get("/admin/courses", { params });
    return response.data;
  },

  // Get all enrollments report
  getAllEnrollmentsAdmin: async (params = {}) => {
    const response = await axiosClient.get("/admin/enrollments", { params });
    return response.data;
  },

  // Get quiz performance report
  getQuizReports: async () => {
    const response = await axiosClient.get("/admin/quiz-reports");
    return response.data;
  },
};
