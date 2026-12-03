import prisma from "../config/database.js";
import { ApiError } from "../utils/api-error.js";
import { getCourseProgress } from "./progress.service.js";

export const enrollInCourse = async (userId, courseId) => {
  const course = await prisma.course.findUnique({
    where: { id: courseId },
    select: {
      id: true,
      status: true,
    },
  });

  if (!course) {
    throw new ApiError(404, "Course not found");
  }

  if (course.status !== "PUBLISHED") {
    throw new ApiError(
      400,
      "Only published courses are available for enrollment",
    );
  }

  const existingEnrollment = await prisma.enrollment.findUnique({
    where: {
      userId_courseId: {
        userId,
        courseId,
      },
    },
  });

  if (existingEnrollment) {
    throw new ApiError(409, "You are already enrolled in this course");
  }

  try {
    return await prisma.enrollment.create({
      data: {
        userId,
        courseId,
        status: "ACTIVE",
      },
      include: {
        course: {
          select: {
            id: true,
            title: true,
            thumbnail: true,
          },
        },
      },
    });
  } catch (error) {
    if (error.code === "P2002") {
      throw new ApiError(409, "You are already enrolled in this course");
    }

    throw error;
  }
};

export const getMyEnrollments = async (userId) => {
  const enrollments = await prisma.enrollment.findMany({
    where: {
      userId,
      status: {
        in: ["ACTIVE", "COMPLETED"],
      },
    },
    include: {
      course: {
        select: {
          id: true,
          title: true,
          description: true,
          shortDescription: true,
          thumbnail: true,
          category: true,
          level: true,
          duration: true,
          status: true,
          instructor: {
            select: {
              id: true,
              name: true,
            },
          },
        },
      },
    },
    orderBy: {
      enrolledAt: "desc",
    },
  });

  return Promise.all(
    enrollments.map(async (enrollment) => {
      const progress = await getCourseProgress(userId, enrollment.courseId);

      return {
        ...enrollment,
        progress,
      };
    }),
  );
};

export const getEnrollmentStatus = async (userId, courseId) => {
  const enrollment = await prisma.enrollment.findUnique({
    where: {
      userId_courseId: {
        userId,
        courseId,
      },
    },
  });

  const isEnrolled =
    enrollment?.status === "ACTIVE" || enrollment?.status === "COMPLETED";

  return {
    isEnrolled,
    enrollment,
  };
};
