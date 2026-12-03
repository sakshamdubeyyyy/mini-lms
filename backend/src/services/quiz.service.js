import prisma from "../config/database.js";
import { ApiError } from "../utils/api-error.js";

const studentQuestionSelect = {
  id: true,
  questionText: true,
  options: true,
  marks: true,
};

const findQuizOrThrow = async (quizId, db = prisma) => {
  const quiz = await db.quiz.findUnique({
    where: { id: quizId },
  });

  if (!quiz) {
    throw new ApiError(404, "Quiz not found");
  }

  return quiz;
};

const ensureQuizEditable = async (quizId, db) => {
  await findQuizOrThrow(quizId, db);

  const attempts = await db.quizAttempt.count({
    where: { quizId },
  });

  if (attempts > 0) {
    throw new ApiError(
      409,
      "Quiz cannot be modified after students have attempted it",
    );
  }
};

const runQuizTransaction = async (callback) => {
  try {
    return await prisma.$transaction(callback, {
      isolationLevel: "Serializable",
    });
  } catch (error) {
    if (error.code === "P2034") {
      throw new ApiError(
        409,
        "Concurrent quiz operation detected. Please try again.",
      );
    }

    throw error;
  }
};

export const createQuiz = async (courseId, data) => {
  const course = await prisma.course.findUnique({
    where: { id: courseId },
  });

  if (!course) {
    throw new ApiError(404, "Course not found");
  }

  return prisma.quiz.create({
    data: {
      title: data.title,
      description: data.description,
      passingMarks: data.passingMarks,
      totalMarks: 0,
      courseId,
    },
  });
};

export const getAdminCourseQuizzes = async (courseId) => {
  const course = await prisma.course.findUnique({
    where: { id: courseId },
    select: { id: true },
  });

  if (!course) {
    throw new ApiError(404, "Course not found");
  }

  return prisma.quiz.findMany({
    where: { courseId },

    include: {
      _count: {
        select: {
          questions: true,
          attempts: true,
        },
      },
    },

    orderBy: {
      createdAt: "desc",
    },
  });
};

export const getAdminQuiz = async (quizId) => {
  const quiz = await prisma.quiz.findUnique({
    where: { id: quizId },

    include: {
      questions: {
        orderBy: {
          createdAt: "asc",
        },
      },

      _count: {
        select: {
          attempts: true,
        },
      },
    },
  });

  if (!quiz) {
    throw new ApiError(404, "Quiz not found");
  }

  return quiz;
};

export const updateQuiz = async (quizId, data) => {
  return runQuizTransaction(async (tx) => {
    await ensureQuizEditable(quizId, tx);

    return tx.quiz.update({
      where: { id: quizId },
      data,
    });
  });
};

export const deleteQuiz = async (quizId) => {
  return runQuizTransaction(async (tx) => {
    await ensureQuizEditable(quizId, tx);

    await tx.quiz.delete({
      where: { id: quizId },
    });
  });
};

const recalculateQuizMarks = async (tx, quizId) => {
  const result = await tx.question.aggregate({
    where: { quizId },

    _sum: {
      marks: true,
    },
  });

  return tx.quiz.update({
    where: { id: quizId },

    data: {
      totalMarks: result._sum.marks ?? 0,
    },
  });
};

export const addQuestion = async (quizId, data) => {
  return runQuizTransaction(async (tx) => {
    await ensureQuizEditable(quizId, tx);

    const questionCount = await tx.question.count({
      where: { quizId },
    });

    if (questionCount >= 200) {
      throw new ApiError(400, "A quiz cannot contain more than 200 questions");
    }

    const question = await tx.question.create({
      data: {
        ...data,
        quizId,
      },
    });

    await recalculateQuizMarks(tx, quizId);

    return question;
  });
};

export const updateQuestion = async (quizId, questionId, data) => {
  return runQuizTransaction(async (tx) => {
    await ensureQuizEditable(quizId, tx);

    const existingQuestion = await tx.question.findFirst({
      where: {
        id: questionId,
        quizId,
      },
    });

    if (!existingQuestion) {
      throw new ApiError(404, "Question not found");
    }

    const question = await tx.question.update({
      where: {
        id: questionId,
      },

      data,
    });

    await recalculateQuizMarks(tx, quizId);

    return question;
  });
};

export const deleteQuestion = async (quizId, questionId) => {
  return runQuizTransaction(async (tx) => {
    await ensureQuizEditable(quizId, tx);

    const question = await tx.question.findFirst({
      where: {
        id: questionId,
        quizId,
      },
    });

    if (!question) {
      throw new ApiError(404, "Question not found");
    }

    await tx.question.delete({
      where: {
        id: questionId,
      },
    });

    await recalculateQuizMarks(tx, quizId);
  });
};

const ensureCourseEnrollment = async (userId, courseId, db = prisma) => {
  const course = await db.course.findUnique({
    where: { id: courseId },

    select: {
      id: true,
      status: true,
    },
  });

  if (!course || course.status !== "PUBLISHED") {
    throw new ApiError(404, "Course is not available");
  }

  const enrollment = await db.enrollment.findUnique({
    where: {
      userId_courseId: {
        userId,
        courseId,
      },
    },
  });

  if (!enrollment || !["ACTIVE", "COMPLETED"].includes(enrollment.status)) {
    throw new ApiError(
      403,
      "You must be enrolled in this course to access quizzes",
    );
  }

  return enrollment;
};

const ensureQuizReady = (quiz) => {
  if (
    quiz.totalMarks <= 0 ||
    quiz.passingMarks <= 0 ||
    quiz.passingMarks > quiz.totalMarks
  ) {
    throw new ApiError(409, "This quiz is not ready for assessment");
  }
};

export const getStudentCourseQuizzes = async (userId, courseId) => {
  await ensureCourseEnrollment(userId, courseId);

  const quizzes = await prisma.quiz.findMany({
    where: {
      courseId,
      totalMarks: {
        gt: 0,
      },
    },

    select: {
      id: true,
      title: true,
      description: true,
      totalMarks: true,
      passingMarks: true,

      _count: {
        select: {
          questions: true,
        },
      },

      attempts: {
        where: {
          userId,
        },

        select: {
          id: true,
          score: true,
          totalMarks: true,
          submittedAt: true,
        },

        orderBy: {
          submittedAt: "desc",
        },

        take: 1,
      },
    },
  });

  return quizzes.filter(
    (quiz) => quiz.passingMarks > 0 && quiz.totalMarks >= quiz.passingMarks,
  );
};

export const getStudentQuiz = async (userId, quizId) => {
  const quiz = await findQuizOrThrow(quizId);

  await ensureCourseEnrollment(userId, quiz.courseId);

  ensureQuizReady(quiz);

  return prisma.quiz.findUnique({
    where: {
      id: quizId,
    },

    select: {
      id: true,
      title: true,
      description: true,
      totalMarks: true,
      passingMarks: true,
      courseId: true,
      updatedAt: true,

      questions: {
        select: studentQuestionSelect,

        orderBy: {
          createdAt: "asc",
        },
      },
    },
  });
};

export const submitQuiz = async (userId, quizId, submittedAnswers) => {
  return runQuizTransaction(async (tx) => {
    const quiz = await tx.quiz.findUnique({
      where: {
        id: quizId,
      },

      include: {
        questions: true,
      },
    });

    if (!quiz) {
      throw new ApiError(404, "Quiz not found");
    }

    await ensureCourseEnrollment(userId, quiz.courseId, tx);

    ensureQuizReady(quiz);

    if (quiz.questions.length === 0) {
      throw new ApiError(400, "This quiz does not contain any questions");
    }

    if (submittedAnswers.length !== quiz.questions.length) {
      throw new ApiError(400, "Please answer all quiz questions");
    }

    const answerMap = new Map(
      submittedAnswers.map((answer) => [
        answer.questionId,
        answer.selectedOption,
      ]),
    );

    if (answerMap.size !== quiz.questions.length) {
      throw new ApiError(400, "Invalid or duplicate answers");
    }

    let score = 0;

    const totalMarks = quiz.questions.reduce(
      (total, question) => total + question.marks,
      0,
    );

    const evaluatedAnswers = quiz.questions.map((question) => {
      if (!answerMap.has(question.id)) {
        throw new ApiError(
          400,
          "An answer is missing or belongs to another quiz",
        );
      }

      const selectedOption = answerMap.get(question.id);

      if (
        !Number.isInteger(selectedOption) ||
        selectedOption < 0 ||
        selectedOption >= question.options.length
      ) {
        throw new ApiError(400, "Invalid selected option");
      }

      const isCorrect = selectedOption === question.correctOption;

      const marksAwarded = isCorrect ? question.marks : 0;

      score += marksAwarded;

      return {
        questionId: question.id,
        selectedOption,
        isCorrect,
        marksAwarded,
      };
    });

    const attempt = await tx.quizAttempt.create({
      data: {
        userId,
        quizId,
        score,
        totalMarks,

        answers: {
          create: evaluatedAnswers,
        },
      },

      include: {
        answers: true,
      },
    });

    return {
      ...attempt,

      percentage: Number(((score / totalMarks) * 100).toFixed(2)),

      passed: score >= quiz.passingMarks,

      passingMarks: quiz.passingMarks,

      correctAnswers: evaluatedAnswers.filter((answer) => answer.isCorrect)
        .length,

      totalQuestions: quiz.questions.length,
    };
  });
};

export const getQuizAttempts = async (userId, quizId) => {
  await findQuizOrThrow(quizId);

  const attempts = await prisma.quizAttempt.findMany({
    where: {
      userId,
      quizId,
    },

    include: {
      quiz: {
        select: {
          title: true,
          passingMarks: true,
        },
      },
    },

    orderBy: {
      submittedAt: "desc",
    },
  });

  return attempts.map((attempt) => ({
    ...attempt,

    percentage: Number(((attempt.score / attempt.totalMarks) * 100).toFixed(2)),

    passed: attempt.score >= attempt.quiz.passingMarks,
  }));
};

export const getAttemptResult = async (userId, attemptId) => {
  const attempt = await prisma.quizAttempt.findFirst({
    where: {
      id: attemptId,
      userId,
    },

    include: {
      quiz: {
        select: {
          id: true,
          title: true,
          passingMarks: true,
          courseId: true,
        },
      },

      answers: {
        include: {
          question: {
            select: {
              id: true,
              questionText: true,
              options: true,
              correctOption: true,
              marks: true,
              createdAt: true,
            },
          },
        },

        orderBy: {
          question: {
            createdAt: "asc",
          },
        },
      },
    },
  });

  if (!attempt) {
    throw new ApiError(404, "Quiz attempt not found");
  }

  return {
    ...attempt,

    percentage: Number(((attempt.score / attempt.totalMarks) * 100).toFixed(2)),

    passed: attempt.score >= attempt.quiz.passingMarks,

    correctAnswers: attempt.answers.filter((answer) => answer.isCorrect).length,

    totalQuestions: attempt.answers.length,
  };
};
