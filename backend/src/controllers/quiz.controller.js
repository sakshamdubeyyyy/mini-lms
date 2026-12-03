import * as quizService from "../services/quiz.service.js";

import { z } from "zod";

import {
  createQuizSchema,
  updateQuizSchema,
  questionSchema,
  submitQuizSchema,
} from "../validators/quiz.validator.js";

const handle = (handler) => {
  return async (req, res, next) => {
    try {
      await handler(req, res);
    } catch (error) {
      next(error);
    }
  };
};

const respond = (res, data, message, status = 200) => {
  return res.status(status).json({
    success: true,
    message,
    data,
  });
};

// Resource ID validation

const getCourseId = (req) => {
  return z.string().uuid().parse(req.params.courseId);
};

const getQuizId = (req) => {
  return z.string().uuid().parse(req.params.quizId);
};

const getQuestionId = (req) => {
  return z.string().uuid().parse(req.params.questionId);
};

const getAttemptId = (req) => {
  return z.string().uuid().parse(req.params.attemptId);
};

// Admin quiz management

export const createQuiz = handle(async (req, res) => {
  const data = createQuizSchema.parse(req.body);

  const quiz = await quizService.createQuiz(getCourseId(req), data);

  respond(res, quiz, "Quiz created successfully", 201);
});

export const getAdminCourseQuizzes = handle(async (req, res) => {
  const quizzes = await quizService.getAdminCourseQuizzes(getCourseId(req));

  respond(res, quizzes, "Quizzes fetched successfully");
});

export const getAdminQuiz = handle(async (req, res) => {
  const quiz = await quizService.getAdminQuiz(getQuizId(req));

  respond(res, quiz, "Quiz fetched successfully");
});

export const updateQuiz = handle(async (req, res) => {
  const data = updateQuizSchema.parse(req.body);

  const quiz = await quizService.updateQuiz(getQuizId(req), data);

  respond(res, quiz, "Quiz updated successfully");
});

export const deleteQuiz = handle(async (req, res) => {
  await quizService.deleteQuiz(getQuizId(req));

  respond(res, null, "Quiz deleted successfully");
});

// Admin question management

export const addQuestion = handle(async (req, res) => {
  const data = questionSchema.parse(req.body);

  const question = await quizService.addQuestion(getQuizId(req), data);

  respond(res, question, "Question added successfully", 201);
});

export const updateQuestion = handle(async (req, res) => {
  const data = questionSchema.parse(req.body);

  const question = await quizService.updateQuestion(
    getQuizId(req),
    getQuestionId(req),
    data,
  );

  respond(res, question, "Question updated successfully");
});

export const deleteQuestion = handle(async (req, res) => {
  await quizService.deleteQuestion(getQuizId(req), getQuestionId(req));

  respond(res, null, "Question deleted successfully");
});

// Student quiz access

export const getStudentCourseQuizzes = handle(async (req, res) => {
  const quizzes = await quizService.getStudentCourseQuizzes(
    req.user.id,
    getCourseId(req),
  );

  respond(res, quizzes, "Quizzes fetched successfully");
});

export const getStudentQuiz = handle(async (req, res) => {
  const quiz = await quizService.getStudentQuiz(req.user.id, getQuizId(req));

  respond(res, quiz, "Quiz fetched successfully");
});

// Quiz submission and assessment

export const submitQuiz = handle(async (req, res) => {
  const data = submitQuizSchema.parse(req.body);

  const result = await quizService.submitQuiz(
    req.user.id,
    getQuizId(req),
    data.answers,
  );

  respond(res, result, "Quiz submitted successfully", 201);
});

// Quiz attempts and results

export const getQuizAttempts = handle(async (req, res) => {
  const attempts = await quizService.getQuizAttempts(
    req.user.id,
    getQuizId(req),
  );

  respond(res, attempts, "Quiz attempts fetched successfully");
});

export const getAttemptResult = handle(async (req, res) => {
  const result = await quizService.getAttemptResult(
    req.user.id,
    getAttemptId(req),
  );

  respond(res, result, "Quiz result fetched successfully");
});
