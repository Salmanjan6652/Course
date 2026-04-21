import api from "./axiosInstance";

// Create student
export const createStudent = (data) => {
  return api.post("/student/create", data);
};

// Get students by course
export const getStudentsByCourse = (courseId) => {
  return api.get(`/student/course/${courseId}`);
};

// Get single student
export const getStudent = (id) => {
  return api.get(`/student/${id}`);
};

// Update assessment marks
export const updateStudentAssessment = (studentId, data) => {
  return api.post(`/student/assessment/${studentId}`, data);
};

// Get result
export const getStudentResult = (studentId) => {
  return api.get(`/student/result/${studentId}`);
};