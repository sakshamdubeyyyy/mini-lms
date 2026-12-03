import { api } from "./axios";

export const getCourseProgress = async (courseId) => {
  const response = await api.get(`/progress/${courseId}`);

  return response.data.data;
};

export const completeLesson = async (courseId, lessonId) => {
  const response = await api.post(
    `/progress/${courseId}/lessons/${lessonId}/complete`,
  );

  return response.data.data;
};
