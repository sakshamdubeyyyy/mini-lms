import { api } from "./axios.js";

export const getCourses = async (params = {}) => {
  const response = await api.get("/courses", {
    params,
  });

  return response.data.data;
};

export const getAdminCourses = async (params = {}) => {
  const response = await api.get("/courses/admin", {
    params,
  });

  return response.data.data;
};

export const getCourseById = async (id) => {
  const response = await api.get(`/courses/${id}`);

  return response.data.data;
};

export const getAdminCourseById = async (id) => {
  const response = await api.get(`/courses/admin/${id}`);

  return response.data.data;
};

export const createCourse = async (data) => {
  const response = await api.post("/courses", data);

  return response.data.data;
};

export const updateCourse = async (id, data) => {
  const response = await api.patch(`/courses/${id}`, data);

  return response.data.data;
};

export const publishCourse = async (id) => {
  const response = await api.patch(`/courses/${id}/publish`);

  return response.data.data;
};

export const unpublishCourse = async (id) => {
  const response = await api.patch(`/courses/${id}/unpublish`);

  return response.data.data;
};

export const archiveCourse = async (id) => {
  const response = await api.delete(`/courses/${id}`);

  return response.data.data;
};

export const restoreCourse = async (id) => {
  const response = await api.patch(`/courses/${id}/restore`);

  return response.data.data;
};

export const getCategories = async () => {
  const response = await api.get("/courses/categories");

  return response.data.data;
};

export const getCourseStats = async () => {
  const response = await api.get("/courses/admin/stats");

  return response.data.data;
};
