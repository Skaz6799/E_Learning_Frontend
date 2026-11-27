import axiosClient from "./axiosClient";

export const quizApi = {
  // Get all quizzes for a course (Course-level assessment)
  getQuizzesByCourse: async (courseId) => {
    const response = await axiosClient.get(`/quizzes/course/${courseId}`);
    return response.data;
  },

  // Create quiz for entire course (Instructor/Admin)
  createCourseQuiz: async (courseId, quizData) => {
    const response = await axiosClient.post(`/quizzes/course/${courseId}`, quizData);
    return response.data;
  },

  // Get quizzes for a lesson
  getQuizzesByLesson: async (lessonId) => {
    const response = await axiosClient.get(`/quizzes/lesson/${lessonId}`);
    return response.data;
  },

  // Get single quiz
  getQuizById: async (quizId) => {
    const response = await axiosClient.get(`/quizzes/${quizId}`);
    return response.data;
  },

  // Create quiz for lesson (Instructor/Admin)
  createQuiz: async (lessonId, quizData) => {
    const response = await axiosClient.post(`/quizzes/lesson/${lessonId}`, quizData);
    return response.data;
  },

  // Update quiz
  updateQuiz: async (quizId, quizData) => {
    const response = await axiosClient.patch(`/quizzes/${quizId}`, quizData);
    return response.data;
  },

  // Delete quiz
  deleteQuiz: async (quizId) => {
    const response = await axiosClient.delete(`/quizzes/${quizId}`);
    return response.data;
  },

  // Student: start quiz attempt
  startAttempt: async (quizId) => {
    const response = await axiosClient.post(`/quizzes/${quizId}/start`);
    return response.data;
  },

  // Student: submit quiz attempt answers
  submitAttempt: async (quizId, attemptId, answers) => {
    const response = await axiosClient.post(
      `/quizzes/${quizId}/attempts/${attemptId}/submit`,
      { answers }
    );
    return response.data;
  },

  // Student: get my attempts
  getMyAttempts: async (quizId) => {
    const response = await axiosClient.get(`/quizzes/${quizId}/attempts/my`);
    return response.data;
  },

  // Student: get attempt result
  getAttemptResult: async (quizId, attemptId) => {
    const response = await axiosClient.get(
      `/quizzes/${quizId}/attempts/${attemptId}/result`
    );
    return response.data;
  },
};
