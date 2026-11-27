import axiosClient from "./axiosClient";

export const enrollmentApi = {
  // Student: Enroll / Request course access
  enrollCourse: async (courseId) => {
    const response = await axiosClient.post(`/enrollments/${courseId}`);
    return response.data;
  },

  // Student: Get my enrolled courses
  getMyEnrollments: async () => {
    const response = await axiosClient.get("/enrollments/my-enrollments");
    return response.data;
  },

  // Student: Check enrollment status for course
  checkEnrollment: async (courseId) => {
    const response = await axiosClient.get(`/enrollments/check/${courseId}`);
    return response.data;
  },

  // Student: Get full dashboard data
  getStudentDashboard: async () => {
    const response = await axiosClient.get("/student/dashboard");
    return response.data;
  },
};
