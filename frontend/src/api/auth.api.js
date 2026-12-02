import { api, publicApi } from "./axios";

export const registerUser = async (data) => {
  const response = await publicApi.post("/auth/register", data);

  return response.data;
};

export const loginUser = async (data) => {
  const response = await publicApi.post("/auth/login", data);

  return response.data.data;
};

export const getCurrentUser = async () => {
  const response = await api.get("/auth/me");

  return response.data.data.user;
};

export const logoutUser = async () => {
  const response = await publicApi.post("/auth/logout");

  return response.data;
};
