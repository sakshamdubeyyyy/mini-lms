import prisma from "../config/database.js";
import { ApiError } from "../utils/api-error.js";

export const requireCourseAccess = async (req, res, next) => {
  try {
    const { courseId } = req.params;

    const course = await prisma.course.findUnique({
      where: {
        id: courseId,
      },
      select: {
        id: true,
        status: true,
      },
    });

    if (!course) {
      throw new ApiError(404, "Course not found");
    }

    if (req.user.role === "ADMIN") {
      return next();
    }

    if (req.user.role !== "STUDENT") {
      throw new ApiError(403, "Access denied");
    }

    if (course.status !== "PUBLISHED") {
      throw new ApiError(403, "This course is currently unavailable");
    }

    const enrollment = await prisma.enrollment.findUnique({
      where: {
        userId_courseId: {
          userId: req.user.id,
          courseId,
        },
      },
    });

    if (!enrollment || !["ACTIVE", "COMPLETED"].includes(enrollment.status)) {
      throw new ApiError(
        403,
        "You must enroll in this course to access its lessons",
      );
    }

    req.enrollment = enrollment;

    next();
  } catch (error) {
    next(error);
  }
};
