import * as authService from "../services/auth.service.js";

const cookieOptions = {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "strict",
  path: "/api/auth",
};

const setRefreshCookie = (res, session) => {
  res.cookie("refreshToken", session.refreshToken, {
    ...cookieOptions,
    expires: session.expiresAt,
  });
};

export const register = async (req, res) => {
  const user = await authService.register(req.body);

  res.status(201).json({
    success: true,
    message: "Registration successful",
    data: { user },
  });
};

export const login = async (req, res) => {
  const session = await authService.login(req.body);

  setRefreshCookie(res, session);

  res.status(200).json({
    success: true,
    message: "Login successful",
    data: {
      user: session.user,
      accessToken: session.accessToken,
    },
  });
};

export const refresh = async (req, res) => {
  const session = await authService.refresh(
    req.cookies.refreshToken
  );

  setRefreshCookie(res, session);

  res.status(200).json({
    success: true,
    data: {
      accessToken: session.accessToken,
    },
  });
};

export const logout = async (req, res) => {
  await authService.logout(req.cookies.refreshToken);

  res.clearCookie("refreshToken", cookieOptions);

  res.status(200).json({
    success: true,
    message: "Logout successful",
  });
};

export const me = async (req, res) => {
  const user = await authService.getCurrentUser(
    req.user.id
  );

  res.status(200).json({
    success: true,
    data: { user },
  });
};