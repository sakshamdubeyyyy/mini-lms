import { api } from "./axios";

export const enrollInCourse = async (courseId) => {
  const response = await api.post(`/enrollments/${courseId}`);

  return response.data.data;
};

export const getMyEnrollments = async () => {
  const response = await api.get("/enrollments/me");

  return response.data.data;
};

export const getEnrollmentStatus = async (courseId) => {
  const response = await api.get(`/enrollments/${courseId}/status`);

  return response.data.data;
};
