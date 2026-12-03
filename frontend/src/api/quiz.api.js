import {api} from "./axios";

const unwrap = (response) => response.data.data;

// Admin APIs

export const createQuiz = (courseId, data) =>
  api.post(`/quizzes/admin/courses/${courseId}`, data).then(unwrap);

export const getAdminCourseQuizzes = (courseId) =>
  api.get(`/quizzes/admin/courses/${courseId}`).then(unwrap);

export const getAdminQuiz = (quizId) =>
  api.get(`/quizzes/admin/${quizId}`).then(unwrap);

export const updateQuiz = (quizId, data) =>
  api.patch(`/quizzes/admin/${quizId}`, data).then(unwrap);

export const deleteQuiz = (quizId) =>
  api.delete(`/quizzes/admin/${quizId}`).then(unwrap);

// Question APIs

export const addQuestion = (quizId, data) =>
  api.post(`/quizzes/admin/${quizId}/questions`, data).then(unwrap);

export const updateQuestion = (quizId, questionId, data) =>
  api
    .patch(`/quizzes/admin/${quizId}/questions/${questionId}`, data)
    .then(unwrap);

export const deleteQuestion = (quizId, questionId) =>
  api.delete(`/quizzes/admin/${quizId}/questions/${questionId}`).then(unwrap);

// Student APIs

export const getCourseQuizzes = (courseId) =>
  api.get(`/quizzes/courses/${courseId}`).then(unwrap);

export const getQuiz = (quizId) => api.get(`/quizzes/${quizId}`).then(unwrap);

export const submitQuiz = (quizId, answers) =>
  api.post(`/quizzes/${quizId}/submit`, { answers }).then(unwrap);

export const getQuizAttempts = (quizId) =>
  api.get(`/quizzes/${quizId}/attempts`).then(unwrap);

export const getAttemptResult = (attemptId) =>
  api.get(`/quizzes/attempts/${attemptId}`).then(unwrap);
