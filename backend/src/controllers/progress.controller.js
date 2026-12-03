import * as progressService from "../services/progress.service.js";

export const getProgress = async (req, res, next) => {
  try {
    const progress = await progressService.getCourseProgress(
      req.user.id,
      req.params.courseId,
    );

    res.status(200).json({
      success: true,
      data: progress,
    });
  } catch (error) {
    next(error);
  }
};

export const completeLesson = async (req, res, next) => {
  try {
    const progress = await progressService.markLessonCompleted(
      req.user.id,
      req.params.courseId,
      req.params.lessonId,
    );

    res.status(200).json({
      success: true,
      message: "Lesson marked as completed",
      data: progress,
    });
  } catch (error) {
    next(error);
  }
};
