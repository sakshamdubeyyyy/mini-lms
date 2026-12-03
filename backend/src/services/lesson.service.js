import prisma from "../config/database.js";
import { ApiError } from "../utils/api-error.js";

import { syncCourseEnrollmentStatuses } from "../utils/enrollment-status.js";

const ensureCourseExists = async (courseId) => {
  const course = await prisma.course.findUnique({
    where: {
      id: courseId,
    },
  });

  if (!course) {
    throw new ApiError(404, "Course not found");
  }

  return course;
};

const ensureLessonExists = async (courseId, lessonId) => {
  const lesson = await prisma.lesson.findFirst({
    where: {
      id: lessonId,
      courseId,
    },
  });

  if (!lesson) {
    throw new ApiError(404, "Lesson not found");
  }

  return lesson;
};

const handleLessonError = (error) => {
  if (error.code === "P2002") {
    throw new ApiError(409, "A lesson already exists at this position");
  }

  if (error.code === "P2025") {
    throw new ApiError(404, "Lesson not found");
  }

  throw error;
};

// Create lesson
export const createLesson = async (courseId, data) => {
  await ensureCourseExists(courseId);

  try {
    return await prisma.$transaction(async (tx) => {
      const lesson = await tx.lesson.create({
        data: {
          title: data.title,
          description: data.description,
          content: data.content,
          videoUrl: data.videoUrl,
          orderIndex: data.orderIndex,
          courseId,
        },
      });

      // Recalculate enrollment statuses
      await syncCourseEnrollmentStatuses(courseId, tx);

      return lesson;
    });
  } catch (error) {
    handleLessonError(error);
  }
};

// Get all lessons
export const getLessons = async (courseId, userId) => {
  const lessons = await prisma.lesson.findMany({
    where: {
      courseId,
    },
    select: {
      id: true,
      title: true,
      description: true,
      orderIndex: true,
      createdAt: true,
      progress: {
        where: {
          userId,
          completed: true,
        },
        select: {
          completed: true,
          completedAt: true,
        },
      },
    },
    orderBy: {
      orderIndex: "asc",
    },
  });

  return lessons.map(({ progress, ...lesson }) => ({
    ...lesson,
    completed: progress.length > 0,
    completedAt: progress[0]?.completedAt ?? null,
  }));
};

// Get lesson by ID
export const getLessonById = async (courseId, lessonId, userId) => {
  const lesson = await ensureLessonExists(courseId, lessonId);

  const progress = await prisma.lessonProgress.findUnique({
    where: {
      userId_lessonId: {
        userId,
        lessonId,
      },
    },
  });

  return {
    ...lesson,
    completed: progress?.completed ?? false,
    completedAt: progress?.completedAt ?? null,
  };
};

// Update lesson
export const updateLesson = async (courseId, lessonId, data) => {
  await ensureLessonExists(courseId, lessonId);

  try {
    return await prisma.lesson.update({
      where: {
        id: lessonId,
        courseId,
      },
      data,
    });
  } catch (error) {
    handleLessonError(error);
  }
};

// Delete lesson
export const deleteLesson = async (courseId, lessonId) => {
  await ensureLessonExists(courseId, lessonId);

  try {
    return await prisma.$transaction(async (tx) => {
      await tx.lesson.delete({
        where: {
          id: lessonId,
          courseId,
        },
      });

      // Recalculate enrollment statuses
      await syncCourseEnrollmentStatuses(courseId, tx);

      return {
        id: lessonId,
      };
    });
  } catch (error) {
    handleLessonError(error);
  }
};
