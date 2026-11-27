import axiosClient from "./axiosClient";

export const chatApi = {
  // Get messages (optional courseId)
  getMessages: async (courseId = null) => {
    const params = courseId ? { courseId } : {};
    const response = await axiosClient.get("/chat/messages", { params });
    return response.data;
  },

  // Send message
  sendMessage: async ({ courseId = null, message }) => {
    const response = await axiosClient.post("/chat/messages", {
      courseId,
      message,
    });
    return response.data;
  },
};
