import { Router } from "express";
import rateLimit from "express-rate-limit";

import * as authController
  from "../controllers/auth.controller.js";

import { authenticate }
  from "../middleware/auth.middleware.js";

import { authorize }
  from "../middleware/role.middleware.js";

import { validate }
  from "../middleware/validate.middleware.js";

import {
  registerSchema,
  loginSchema,
} from "../validators/auth.validator.js";

const router = Router();

const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 20,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    message: "Too many attempts. Try again later.",
  },
});

router.post(
  "/register",
  authLimiter,
  validate(registerSchema),
  authController.register
);

router.post(
  "/login",
  authLimiter,
  validate(loginSchema),
  authController.login
);

router.post("/refresh", authController.refresh);

router.post("/logout", authController.logout);

router.get(
  "/me",
  authenticate,
  authController.me
);

router.get(
  "/admin-check",
  authenticate,
  authorize("ADMIN"),
  (req, res) => {
    res.json({
      success: true,
      message: "Admin access granted",
    });
  }
);

export default router;