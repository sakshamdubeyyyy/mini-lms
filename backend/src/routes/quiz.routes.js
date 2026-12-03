import { Router } from "express";
import * as controller from "../controllers/quiz.controller.js";
import { authenticate } from "../middleware/auth.middleware.js";
import { authorize } from "../middleware/role.middleware.js";

const router = Router();
router.use(authenticate);
const adminOnly = authorize("ADMIN");
const studentOnly = authorize("STUDENT");

// Admin quiz management

router.post("/admin/courses/:courseId", adminOnly, controller.createQuiz);

router.get(
  "/admin/courses/:courseId",
  adminOnly,
  controller.getAdminCourseQuizzes,
);

router.get("/admin/:quizId", adminOnly, controller.getAdminQuiz);

router.patch("/admin/:quizId", adminOnly, controller.updateQuiz);

router.delete("/admin/:quizId", adminOnly, controller.deleteQuiz);

// Admin question management

router.post("/admin/:quizId/questions", adminOnly, controller.addQuestion);

router.patch(
  "/admin/:quizId/questions/:questionId",
  adminOnly,
  controller.updateQuestion,
);

router.delete(
  "/admin/:quizId/questions/:questionId",
  adminOnly,
  controller.deleteQuestion,
);

// Student quiz access

router.get(
  "/courses/:courseId",
  studentOnly,
  controller.getStudentCourseQuizzes,
);

// Quiz attempt results

router.get("/attempts/:attemptId", studentOnly, controller.getAttemptResult);

router.get("/:quizId/attempts", studentOnly, controller.getQuizAttempts);

// Quiz submission

router.post("/:quizId/submit", studentOnly, controller.submitQuiz);

// Individual quiz access

router.get("/:quizId", studentOnly, controller.getStudentQuiz);

export default router;
