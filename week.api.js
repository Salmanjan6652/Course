import api from "./axiosInstance";

// Get Weeks
export const getCourseWeeks = (courseId) => {
  return api.get(`/week/${courseId}`);
};

// Add Topics
export const addTopics = (courseId, weekNumber, topics) => {
  return api.post(`/week/${courseId}/${weekNumber}/topics`, { topics });
};

// Upload Notes PDF
export const uploadNotes = (courseId, weekNumber, file) => {
  const formData = new FormData();
  formData.append("notesPdf", file);

  return api.post(`/week/${courseId}/${weekNumber}/notes`, formData, {
    headers: { "Content-Type": "multipart/form-data" }
  });
};