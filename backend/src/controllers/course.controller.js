import * as courseService from "../services/course.service.js";

import {
  createCourseSchema,
  updateCourseSchema,
  courseIdSchema,
  courseQuerySchema,
} from "../validators/course.validator.js";

const handle = (handler) => {
  return async (req, res, next) => {
    try {
      await handler(req, res);
    } catch (error) {
      next(error);
    }
  };
};

const respond = (
  res,
  data,
  message,
  status = 200
) => {
  return res.status(status).json({
    success: true,
    message,
    data,
  });
};

const getId = (req) => {
  return courseIdSchema.parse(req.params).id;
};

export const createCourse = handle(
  async (req, res) => {
    const data = createCourseSchema.parse(req.body);

    const course = await courseService.createCourse(
      data,
      req.user.id
    );

    respond(res, course, "Course created successfully", 201);
  }
);

export const getCourses = handle(
  async (req, res) => {
    const filters = courseQuerySchema.parse(req.query);

    const result = await courseService.getCourses(
      filters,
      false
    );

    respond(res, result, "Courses fetched successfully");
  }
);

export const getAdminCourses = handle(
  async (req, res) => {
    const filters = courseQuerySchema.parse(req.query);

    const result = await courseService.getCourses(
      filters,
      true
    );

    respond(res, result, "Courses fetched successfully");
  }
);

export const getCourseById = handle(
  async (req, res) => {
    const course = await courseService.getCourseById(
      getId(req),
      false
    );

    respond(res, course, "Course fetched successfully");
  }
);

export const getAdminCourseById = handle(
  async (req, res) => {
    const course = await courseService.getCourseById(
      getId(req),
      true
    );

    respond(res, course, "Course fetched successfully");
  }
);

export const updateCourse = handle(
  async (req, res) => {
    const data = updateCourseSchema.parse(req.body);

    const course = await courseService.updateCourse(
      getId(req),
      data
    );

    respond(res, course, "Course updated successfully");
  }
);

export const publishCourse = handle(
  async (req, res) => {
    const course = await courseService.publishCourse(
      getId(req)
    );

    respond(res, course, "Course published successfully");
  }
);

export const unpublishCourse = handle(
  async (req, res) => {
    const course = await courseService.unpublishCourse(
      getId(req)
    );

    respond(res, course, "Course unpublished successfully");
  }
);

export const archiveCourse = handle(
  async (req, res) => {
    const course = await courseService.archiveCourse(
      getId(req)
    );

    respond(res, course, "Course archived successfully");
  }
);

export const restoreCourse = handle(
  async (req, res) => {
    const course = await courseService.restoreCourse(
      getId(req)
    );

    respond(res, course, "Course restored successfully");
  }
);

export const getCategories = handle(
  async (req, res) => {
    const categories = await courseService.getCategories(
      req.user.role === "ADMIN"
    );

    respond(res, categories, "Categories fetched successfully");
  }
);

export const getCourseStats = handle(
  async (req, res) => {
    const stats = await courseService.getCourseStats();

    respond(res, stats, "Statistics fetched successfully");
  }
);