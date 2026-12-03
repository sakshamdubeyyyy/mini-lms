import prisma from "../config/database.js";
import { ApiError } from "../utils/api-error.js";
import {
  calculateCourseProgress,
  syncEnrollmentStatus,
} from "../utils/enrollment-status.js";

export const getCourseProgress = async (userId, courseId, db = prisma) => {
  return calculateCourseProgress(userId, courseId, db);
};

export const markLessonCompleted = async (userId, courseId, lessonId) => {
  return prisma.$transaction(async (tx) => {
    // 1. Validate lesson existence
    const lesson = await tx.lesson.findFirst({
      where: {
        id: lessonId,
        courseId,
      },
    });

    if (!lesson) {
      throw new ApiError(404, "Lesson not found");
    }

    // 2. Validate student enrollment
    const enrollment = await tx.enrollment.findUnique({
      where: {
        userId_courseId: {
          userId,
          courseId,
        },
      },
    });

    if (!enrollment || !["ACTIVE", "COMPLETED"].includes(enrollment.status)) {
      throw new ApiError(403, "You are not enrolled in this course");
    }

    // 3. Check existing lesson progress
    const existingProgress = await tx.lessonProgress.findUnique({
      where: {
        userId_lessonId: {
          userId,
          lessonId,
        },
      },
    });

    // 4. Mark lesson as completed
    if (!existingProgress?.completed) {
      await tx.lessonProgress.upsert({
        where: {
          userId_lessonId: {
            userId,
            lessonId,
          },
        },
        create: {
          userId,
          lessonId,
          completed: true,
          completedAt: new Date(),
        },
        update: {
          completed: true,
          completedAt: new Date(),
        },
      });
    }

    // 5. Calculate progress and synchronize enrollment
    const progress = await syncEnrollmentStatus(userId, courseId, tx);

    // 6. Return updated course progress
    return progress;
  });
};
