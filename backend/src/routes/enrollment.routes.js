import { Router } from "express";

import {
  enroll,
  getMyEnrollments,
  getEnrollmentStatus,
} from "../controllers/enrollment.controller.js";

import { authenticate } from "../middleware/auth.middleware.js";
import { authorize } from "../middleware/role.middleware.js";

const router = Router();

router.use(authenticate);
router.use(authorize("STUDENT"));

router.get("/me", getMyEnrollments);

router.get("/:courseId/status", getEnrollmentStatus);

router.post("/:courseId", enroll);

export default router;
