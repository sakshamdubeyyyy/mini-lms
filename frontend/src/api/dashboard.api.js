import { api } from "./axios";

export const getStudentDashboard = async () => {
  const response = await api.get("/dashboard/student");

  return response.data.data;
};

export const getAdminDashboard = async () => {
  const response = await api.get("/dashboard/admin");

  return response.data.data;
};
