import axiosClient from "./axiosClient";

export const reviewApi = {
  // Get reviews for a course
  getCourseReviews: async (courseId) => {
    const response = await axiosClient.get(`/reviews/course/${courseId}`);
    return response.data;
  },

  // Submit or update a review
  submitReview: async (courseId, { rating, comment }) => {
    const response = await axiosClient.post(`/reviews/course/${courseId}`, {
      rating,
      comment,
    });
    return response.data;
  },
};
