import api from "./axiosInstance";

export const createAssessment = (data) => {
  return api.post("/assessment/create", data);
};

export const getAllAssessments = () => {
  return api.get("/assessment/all");
};

export const getByCourse = (courseId) => {
  return api.get(`/assessment/course/${courseId}`);
};

export const getByType = (type) => {
  return api.get(`/assessment/type/${type}`);
};

export const updateAssessment = (id, data) => {
  return api.put(`/assessment/${id}`, data);
};

export const deleteAssessment = (id) => {
  return api.delete(`/assessment/${id}`);
};