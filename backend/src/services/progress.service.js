import prisma from "../config/database.js";
import { ApiError } from "../utils/api-error.js";

export const getCourseProgress = async (userId, courseId, db = prisma) => {
  const [totalLessons, completedLessons] = await Promise.all([
    db.lesson.count({
      where: {
        courseId,
      },
    }),

    db.lessonProgress.count({
      where: {
        userId,
        completed: true,
        lesson: {
          courseId,
        },
      },
    }),
  ]);

  const percentage =
    totalLessons === 0
      ? 0
      : Math.round((completedLessons / totalLessons) * 100);

  const isCompleted = totalLessons > 0 && completedLessons === totalLessons;

  return {
    courseId,
    totalLessons,
    completedLessons,
    remainingLessons: totalLessons - completedLessons,
    percentage,
    isCompleted,
  };
};

export const markLessonCompleted = async (userId, courseId, lessonId) => {
  return prisma.$transaction(async (tx) => {
    const lesson = await tx.lesson.findFirst({
      where: {
        id: lessonId,
        courseId,
      },
    });

    if (!lesson) {
      throw new ApiError(404, "Lesson not found");
    }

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

    const existingProgress = await tx.lessonProgress.findUnique({
      where: {
        userId_lessonId: {
          userId,
          lessonId,
        },
      },
    });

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

    const progress = await getCourseProgress(userId, courseId, tx);

    return progress;
  });
};
