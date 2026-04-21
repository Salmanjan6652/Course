import api from "./axiosInstance";

// Login
export const loginTeacher = (data) => {
  return api.post("/teacher/login", data);
};

// Register
export const registerTeacher = (data) => {
  return api.post("/teacher/register", data);
};

// Logout
export const logoutTeacher = () => {
  return api.post("/teacher/logout");
};