import prisma from "../config/database.js";

export const calculateCourseProgress = async (
  userId,
  courseId,
  db = prisma,
) => {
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

export const syncEnrollmentStatus = async (userId, courseId, db = prisma) => {
  const progress = await calculateCourseProgress(userId, courseId, db);

  await db.enrollment.updateMany({
    where: {
      userId,
      courseId,
      status: {
        in: ["ACTIVE", "COMPLETED"],
      },
    },
    data: {
      status: progress.isCompleted ? "COMPLETED" : "ACTIVE",
    },
  });

  return progress;
};

export const syncCourseEnrollmentStatuses = async (courseId, db = prisma) => {
  const enrollments = await db.enrollment.findMany({
    where: {
      courseId,
      status: {
        in: ["ACTIVE", "COMPLETED"],
      },
    },
    select: {
      userId: true,
    },
  });

  for (const enrollment of enrollments) {
    await syncEnrollmentStatus(enrollment.userId, courseId, db);
  }
};
