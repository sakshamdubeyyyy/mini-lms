import { Router } from "express";

import {
  getProgress,
  completeLesson,
} from "../controllers/progress.controller.js";

import { authenticate } from "../middleware/auth.middleware.js";
import { authorize } from "../middleware/role.middleware.js";
import { requireCourseAccess } from "../middleware/enrollment.middleware.js";

const router = Router();

router.use(authenticate);
router.use(authorize("STUDENT"));

router.get("/:courseId", requireCourseAccess, getProgress);

router.post(
  "/:courseId/lessons/:lessonId/complete",
  requireCourseAccess,
  completeLesson,
);

export default router;
