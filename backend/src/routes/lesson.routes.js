import { Router } from "express";

import * as lessonController from "../controllers/lesson.controller.js";

import { authenticate } from "../middleware/auth.middleware.js";
import { authorize } from "../middleware/role.middleware.js";
import { validate } from "../middleware/validate.middleware.js";

import { requireCourseAccess } from "../middleware/enrollment.middleware.js";

import {
  createLessonSchema,
  updateLessonSchema,
} from "../validators/lesson.validator.js";

const router = Router({
  mergeParams: true,
});

router.use(authenticate);

router.get("/", requireCourseAccess, lessonController.getLessons);

router.get("/:lessonId", requireCourseAccess, lessonController.getLessonById);

router.post(
  "/",
  authorize("ADMIN"),
  validate(createLessonSchema),
  lessonController.createLesson,
);

router.patch(
  "/:lessonId",
  authorize("ADMIN"),
  validate(updateLessonSchema),
  lessonController.updateLesson,
);

router.delete("/:lessonId", authorize("ADMIN"), lessonController.deleteLesson);

export default router;
