import api from "./axiosInstance";

// Create Course
export const createCourse = (data) => {
  return api.post("/course/add", data);
};

// Get My Courses
export const getMyCourses = () => {
  return api.get("/course/my");
};

// Update Course
export const updateCourse = (id, data) => {
  return api.put(`/course/update/${id}`, data);
};

// Update Course Image
export const updateCourseImage = (id, file) => {
  const formData = new FormData();
  formData.append("courseImage", file);

  return api.put(`/course/update-image/${id}`, formData, {
    headers: { "Content-Type": "multipart/form-data" }
  });
};