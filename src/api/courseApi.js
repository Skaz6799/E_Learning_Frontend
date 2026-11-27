import axiosClient from "./axiosClient";

export const courseApi = {
  // Get all published courses (public)
  getAllCourses: async (params = {}) => {
    const response = await axiosClient.get("/courses", { params });
    return response.data;
  },

  // Get a single course by id (public)
  getCourseById: async (id) => {
    const response = await axiosClient.get(`/courses/${id}`);
    return response.data;
  },

  // Get courses managed by admin or instructor
  getManageCourses: async (params = {}) => {
    const response = await axiosClient.get("/courses/manage", { params });
    return response.data;
  },

  // Create course (FormData for thumbnail upload)
  createCourse: async (formData) => {
    const response = await axiosClient.post("/courses", formData, {
      headers: { "Content-Type": "multipart/form-data" },
    });
    return response.data;
  },

  // Update course
  updateCourse: async (id, formData) => {
    const isFormData = formData instanceof FormData;
    const response = await axiosClient.patch(`/courses/${id}`, formData, {
      headers: isFormData ? { "Content-Type": "multipart/form-data" } : {},
    });
    return response.data;
  },

  // Update course status (draft, published, archived)
  updateCourseStatus: async (id, status) => {
    const response = await axiosClient.patch(`/courses/${id}/status`, { status });
    return response.data;
  },

  // Delete course
  deleteCourse: async (id) => {
    const response = await axiosClient.delete(`/courses/${id}`);
    return response.data;
  },

  // Get active categories
  getCategories: async () => {
    const response = await axiosClient.get("/categories");
    return response.data;
  },

  // Create category (Admin)
  createCategory: async (categoryData) => {
    const response = await axiosClient.post("/categories", categoryData);
    return response.data;
  },
};
