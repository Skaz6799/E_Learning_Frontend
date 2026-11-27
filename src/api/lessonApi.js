import axiosClient from "./axiosClient";

export const lessonApi = {
  // Get all lessons for a course
  getLessonsByCourse: async (courseId) => {
    const response = await axiosClient.get(`/lessons/course/${courseId}`);
    return response.data;
  },

  // Get student progress in course
  getCourseProgress: async (courseId) => {
    const response = await axiosClient.get(`/lessons/course/${courseId}/progress`);
    return response.data;
  },

  // Get single lesson details
  getLessonById: async (lessonId) => {
    const response = await axiosClient.get(`/lessons/${lessonId}`);
    return response.data;
  },

  // Create lesson (FormData for video and resources)
  createLesson: async (courseId, formData) => {
    const isFormData = formData instanceof FormData;
    const response = await axiosClient.post(`/lessons/course/${courseId}`, formData, {
      headers: isFormData ? { "Content-Type": "multipart/form-data" } : {},
    });
    return response.data;
  },

  // Update lesson
  updateLesson: async (lessonId, formData) => {
    const isFormData = formData instanceof FormData;
    const response = await axiosClient.patch(`/lessons/${lessonId}`, formData, {
      headers: isFormData ? { "Content-Type": "multipart/form-data" } : {},
    });
    return response.data;
  },

  // Delete lesson
  deleteLesson: async (lessonId) => {
    const response = await axiosClient.delete(`/lessons/${lessonId}`);
    return response.data;
  },

  // Mark lesson completed
  markLessonCompleted: async (lessonId) => {
    const response = await axiosClient.put(`/lessons/${lessonId}/complete`);
    return response.data;
  },
};
