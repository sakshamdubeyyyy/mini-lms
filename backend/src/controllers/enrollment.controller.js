import * as enrollmentService from "../services/enrollment.service.js";

export const enroll = async (req, res, next) => {
  try {
    const enrollment = await enrollmentService.enrollInCourse(
      req.user.id,
      req.params.courseId,
    );

    res.status(201).json({
      success: true,
      message: "Successfully enrolled in course",
      data: enrollment,
    });
  } catch (error) {
    next(error);
  }
};

export const getMyEnrollments = async (req, res, next) => {
  try {
    const enrollments = await enrollmentService.getMyEnrollments(req.user.id);

    res.status(200).json({
      success: true,
      data: enrollments,
    });
  } catch (error) {
    next(error);
  }
};

export const getEnrollmentStatus = async (req, res, next) => {
  try {
    const status = await enrollmentService.getEnrollmentStatus(
      req.user.id,
      req.params.courseId,
    );

    res.status(200).json({
      success: true,
      data: status,
    });
  } catch (error) {
    next(error);
  }
};
