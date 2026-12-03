import * as lessonService from "../services/lesson.service.js";

export const createLesson = async (req, res, next) => {
  try {
    const lesson = await lessonService.createLesson(
      req.params.courseId,
      req.body,
    );

    res.status(201).json({
      success: true,
      message: "Lesson created successfully",
      data: lesson,
    });
  } catch (error) {
    next(error);
  }
};

export const getLessons = async (req, res, next) => {
  try {
    const lessons = await lessonService.getLessons(
      req.params.courseId,
      req.user.id,
    );

    res.status(200).json({
      success: true,
      data: lessons,
    });
  } catch (error) {
    next(error);
  }
};

export const getLessonById = async (req, res, next) => {
  try {
    const lesson = await lessonService.getLessonById(
      req.params.courseId,
      req.params.lessonId,
      req.user.id,
    );

    res.status(200).json({
      success: true,
      data: lesson,
    });
  } catch (error) {
    next(error);
  }
};

export const updateLesson = async (req, res, next) => {
  try {
    const lesson = await lessonService.updateLesson(
      req.params.courseId,
      req.params.lessonId,
      req.body,
    );

    res.status(200).json({
      success: true,
      message: "Lesson updated successfully",
      data: lesson,
    });
  } catch (error) {
    next(error);
  }
};

export const deleteLesson = async (req, res, next) => {
  try {
    const lesson = await lessonService.deleteLesson(
      req.params.courseId,
      req.params.lessonId,
    );

    res.status(200).json({
      success: true,
      message: "Lesson deleted successfully",
      data: lesson,
    });
  } catch (error) {
    next(error);
  }
};
