import { api } from "./axios";

export const getLessons = async (courseId) => {
  const response = await api.get(`/courses/${courseId}/lessons`);

  return response.data.data;
};

export const getLessonById = async (courseId, lessonId) => {
  const response = await api.get(`/courses/${courseId}/lessons/${lessonId}`);

  return response.data.data;
};

export const createLesson = async (courseId, data) => {
  const response = await api.post(`/courses/${courseId}/lessons`, data);

  return response.data.data;
};

export const updateLesson = async (courseId, lessonId, data) => {
  const response = await api.patch(
    `/courses/${courseId}/lessons/${lessonId}`,
    data,
  );

  return response.data.data;
};

export const deleteLesson = async (courseId, lessonId) => {
  const response = await api.delete(`/courses/${courseId}/lessons/${lessonId}`);

  return response.data.data;
};
