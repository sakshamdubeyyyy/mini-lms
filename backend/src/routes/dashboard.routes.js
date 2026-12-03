import { Router } from "express";

import { authenticate } from "../middleware/auth.middleware.js";

import { authorize } from "../middleware/role.middleware.js";

import {
  getStudentDashboard,
  getAdminDashboard,
} from "../controllers/dashboard.controller.js";

const router = Router();

router.get("/student", authenticate, authorize("STUDENT"), getStudentDashboard);

router.get("/admin", authenticate, authorize("ADMIN"), getAdminDashboard);

export default router;
