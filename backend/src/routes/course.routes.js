import { Router } from "express";

import * as courseController from "../controllers/course.controller.js";

import { authenticate } from "../middleware/auth.middleware.js";

import { authorize } from "../middleware/role.middleware.js";

const router = Router();

router.use(authenticate);

const adminOnly = authorize("ADMIN");

// Admin routes
router.get("/admin/stats", adminOnly, courseController.getCourseStats);

router.get("/admin", adminOnly, courseController.getAdminCourses);

router.get("/admin/:id", adminOnly, courseController.getAdminCourseById);

// Course catalog
router.get("/categories", courseController.getCategories);

router.get("/", courseController.getCourses);

router.get("/:id", courseController.getCourseById);

// Course management
router.post("/", adminOnly, courseController.createCourse);

router.patch("/:id", adminOnly, courseController.updateCourse);

router.patch("/:id/publish", adminOnly, courseController.publishCourse);

router.patch("/:id/unpublish", adminOnly, courseController.unpublishCourse);

router.patch("/:id/restore", adminOnly, courseController.restoreCourse);

router.delete("/:id", adminOnly, courseController.archiveCourse);

export default router;
