import prisma from "../config/database.js";

import {
  calculatePercentage,
  calculateAverage,
  calculateCourseProgress,
  calculateQuizPercentage,
  getCourseProgressStatus,
  getMonthlyEnrollmentTrends,
} from "../utils/dashboard.utils.js";

const validEnrollmentStatuses = ["ACTIVE", "COMPLETED"];

export const getStudentDashboard = async (userId) => {
  const [enrollments, quizAttempts] = await Promise.all([
    prisma.enrollment.findMany({
      where: {
        userId,
        status: {
          in: validEnrollmentStatuses,
        },
      },
      orderBy: {
        enrolledAt: "desc",
      },
      select: {
        id: true,
        enrolledAt: true,
        status: true,
        course: {
          select: {
            id: true,
            title: true,
            description: true,
            thumbnail: true,
            instructor: {
              select: {
                id: true,
                name: true,
              },
            },
            lessons: {
              orderBy: {
                orderIndex: "asc",
              },
              select: {
                id: true,
                title: true,
                progress: {
                  where: {
                    userId,
                    completed: true,
                  },
                  select: {
                    id: true,
                    completed: true,
                  },
                },
              },
            },
          },
        },
      },
    }),

    prisma.quizAttempt.findMany({
      where: {
        userId,
      },
      orderBy: {
        submittedAt: "desc",
      },
      select: {
        id: true,
        score: true,
        totalMarks: true,
        submittedAt: true,
        quiz: {
          select: {
            id: true,
            title: true,
            course: {
              select: {
                id: true,
                title: true,
              },
            },
          },
        },
      },
    }),
  ]);
  const courses = enrollments.map((enrollment) => {
    const { course } = enrollment;

    const totalLessons = course.lessons.length;

    const completedLessons = course.lessons.filter(
      (lesson) => lesson.progress.length > 0,
    ).length;

    const progress = calculateCourseProgress(completedLessons, totalLessons);

    const status = getCourseProgressStatus(completedLessons, totalLessons);

    const nextLesson = course.lessons.find(
      (lesson) => lesson.progress.length === 0,
    );

    return {
      enrollmentId: enrollment.id,
      courseId: course.id,
      title: course.title,
      description: course.description,
      thumbnail: course.thumbnail,
      instructor: course.instructor,
      enrolledAt: enrollment.enrolledAt,
      totalLessons,
      completedLessons,
      progress,
      status,
      nextLesson: nextLesson
        ? {
            id: nextLesson.id,
            title: nextLesson.title,
          }
        : null,
    };
  });
  const formattedQuizAttempts = quizAttempts.map((attempt) => ({
    id: attempt.id,
    quizId: attempt.quiz.id,
    quizTitle: attempt.quiz.title,
    courseId: attempt.quiz.course.id,
    courseTitle: attempt.quiz.course.title,
    score: attempt.score,
    totalMarks: attempt.totalMarks,
    percentage: calculateQuizPercentage(attempt),
    submittedAt: attempt.submittedAt,
  }));

  const quizPercentages = quizAttempts
    .filter((attempt) => attempt.totalMarks > 0)
    .map((attempt) => (attempt.score / attempt.totalMarks) * 100);

  const averageQuizScore = calculateAverage(quizPercentages);

  const highestQuizScore = quizPercentages.length
    ? Math.round(Math.max(...quizPercentages))
    : 0;

  const totalEnrolledCourses = courses.length;

  const completedCourses = courses.filter(
    (course) => course.status === "COMPLETED",
  ).length;

  const notStartedCourses = courses.filter(
    (course) => course.status === "NOT_STARTED",
  ).length;

  const inProgressCourses = courses.filter(
    (course) => course.status === "IN_PROGRESS",
  ).length;

  const totalLessons = courses.reduce(
    (sum, course) => sum + course.totalLessons,
    0,
  );

  const completedLessons = courses.reduce(
    (sum, course) => sum + course.completedLessons,
    0,
  );

  const overallProgress = calculateCourseProgress(
    completedLessons,
    totalLessons,
  );
  return {
    statistics: {
      totalEnrolledCourses,
      completedCourses,
      inProgressCourses,
      notStartedCourses,
      totalLessons,
      completedLessons,
      overallProgress,
      totalQuizAttempts: quizAttempts.length,
      averageQuizScore,
      highestQuizScore,
    },

    courses,

    recentQuizAttempts: formattedQuizAttempts.slice(0, 5),

    quizPerformance: formattedQuizAttempts
      .slice(0, 10)
      .reverse()
      .map((attempt) => ({
        quiz: attempt.quizTitle,
        score: attempt.percentage,
        submittedAt: attempt.submittedAt,
      })),
  };
};

export const getAdminDashboard = async () => {
  const now = new Date();

  const trendStartDate = new Date(
    Date.UTC(now.getUTCFullYear(), now.getUTCMonth() - 5, 1),
  );

  const enrollmentWhere = {
    status: {
      in: validEnrollmentStatuses,
    },
  };

  const [
    totalStudents,
    totalInstructors,
    totalCourses,
    publishedCourses,
    draftCourses,
    archivedCourses,
    totalLessons,
    totalQuizzes,
    totalEnrollments,
    completedEnrollments,
    quizAttempts,
    recentEnrollments,
    monthlyEnrollments,
    courseStatistics,
  ] = await Promise.all([
    prisma.user.count({
      where: {
        role: "STUDENT",
      },
    }),

    prisma.user.count({
      where: {
        role: "INSTRUCTOR",
      },
    }),

    prisma.course.count(),

    prisma.course.count({
      where: {
        status: "PUBLISHED",
      },
    }),

    prisma.course.count({
      where: {
        status: "DRAFT",
      },
    }),

    prisma.course.count({
      where: {
        status: "ARCHIVED",
      },
    }),

    prisma.lesson.count(),

    prisma.quiz.count(),

    prisma.enrollment.count({
      where: enrollmentWhere,
    }),

    prisma.enrollment.count({
      where: {
        status: "COMPLETED",
      },
    }),

    prisma.quizAttempt.findMany({
      select: {
        score: true,
        totalMarks: true,
      },
    }),

    prisma.enrollment.findMany({
      where: enrollmentWhere,
      take: 10,
      orderBy: {
        enrolledAt: "desc",
      },
      select: {
        id: true,
        enrolledAt: true,
        status: true,
        user: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
        course: {
          select: {
            id: true,
            title: true,
          },
        },
      },
    }),

    prisma.enrollment.findMany({
      where: {
        ...enrollmentWhere,
        enrolledAt: {
          gte: trendStartDate,
        },
      },
      select: {
        enrolledAt: true,
      },
    }),

    prisma.course.findMany({
      select: {
        id: true,
        title: true,
        status: true,
        _count: {
          select: {
            lessons: true,
            quizzes: true,
            enrollments: {
              where: enrollmentWhere,
            },
          },
        },
      },
    }),
  ]);

  const courses = courseStatistics.map((course) => ({
    id: course.id,
    title: course.title,
    status: course.status,
    totalLessons: course._count.lessons,
    totalQuizzes: course._count.quizzes,
    totalEnrollments: course._count.enrollments,
  }));

  const popularCourses = [...courses]
    .sort((a, b) => b.totalEnrollments - a.totalEnrollments)
    .slice(0, 5)
    .map((course) => ({
      courseId: course.id,
      course: course.title,
      enrollments: course.totalEnrollments,
    }));

  const quizPercentages = quizAttempts
    .filter((attempt) => attempt.totalMarks > 0)
    .map((attempt) => (attempt.score / attempt.totalMarks) * 100);

  const averageQuizScore = calculateAverage(quizPercentages);

  const completionRate = calculatePercentage(
    completedEnrollments,
    totalEnrollments,
  );

  const activeEnrollments = totalEnrollments - completedEnrollments;

  const enrollmentTrends = getMonthlyEnrollmentTrends(monthlyEnrollments);
  return {
    statistics: {
      totalStudents,
      totalInstructors,
      totalCourses,
      publishedCourses,
      draftCourses,
      archivedCourses,
      totalLessons,
      totalQuizzes,
      totalEnrollments,
      completedEnrollments,
      activeEnrollments,
      completionRate,
      totalQuizAttempts: quizAttempts.length,
      averageQuizScore,
    },

    courseDistribution: [
      {
        name: "Published",
        value: publishedCourses,
      },
      {
        name: "Draft",
        value: draftCourses,
      },
      {
        name: "Archived",
        value: archivedCourses,
      },
    ],

    enrollmentDistribution: [
      {
        name: "Active",
        value: activeEnrollments,
      },
      {
        name: "Completed",
        value: completedEnrollments,
      },
    ],

    enrollmentTrends,
    popularCourses,
    recentEnrollments,
    courses,
  };
};
