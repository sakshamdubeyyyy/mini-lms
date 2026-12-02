import jwt from "jsonwebtoken";
import { randomUUID, createHash } from "node:crypto";

export const generateAccessToken = (user) => {
  return jwt.sign(
    {
      sub: user.id,
      role: user.role,
      type: "access",
    },
    process.env.JWT_ACCESS_SECRET,
    {
      expiresIn: process.env.JWT_ACCESS_EXPIRES_IN,
      algorithm: "HS256",
    }
  );
};

export const generateRefreshToken = (user) => {
  return jwt.sign(
    {
      sub: user.id,
      type: "refresh",
    },
    process.env.JWT_REFRESH_SECRET,
    {
      expiresIn: process.env.JWT_REFRESH_EXPIRES_IN,
      jwtid: randomUUID(),
      algorithm: "HS256",
    }
  );
};

export const verifyAccessToken = (token) => {
  return jwt.verify(
    token,
    process.env.JWT_ACCESS_SECRET,
    { algorithms: ["HS256"] }
  );
};

export const verifyRefreshToken = (token) => {
  return jwt.verify(
    token,
    process.env.JWT_REFRESH_SECRET,
    { algorithms: ["HS256"] }
  );
};

export const hashToken = (token) => {
  return createHash("sha256")
    .update(token)
    .digest("hex");
};