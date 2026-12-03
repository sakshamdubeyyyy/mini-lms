export const calculatePercentage = (value, total) => {
  if (!total || total <= 0) {
    return 0;
  }

  return Math.round((value / total) * 100);
};

export const calculateAverage = (values = []) => {
  if (!values.length) {
    return 0;
  }

  const total = values.reduce((sum, value) => sum + value, 0);

  return Math.round(total / values.length);
};

export const calculateCourseProgress = (completedLessons, totalLessons) => {
  return Math.min(
    100,
    Math.max(0, calculatePercentage(completedLessons, totalLessons)),
  );
};

export const getCourseProgressStatus = (completedLessons, totalLessons) => {
  if (totalLessons === 0 || completedLessons === 0) {
    return "NOT_STARTED";
  }

  if (completedLessons >= totalLessons) {
    return "COMPLETED";
  }

  return "IN_PROGRESS";
};

export const calculateQuizPercentage = (attempt) => {
  return calculatePercentage(attempt.score, attempt.totalMarks);
};

export const getMonthlyEnrollmentTrends = (enrollments, numberOfMonths = 6) => {
  const now = new Date();
  const months = [];

  for (let i = numberOfMonths - 1; i >= 0; i--) {
    const date = new Date(
      Date.UTC(now.getUTCFullYear(), now.getUTCMonth() - i, 1),
    );

    const key = date.toISOString().slice(0, 7);

    months.push({
      key,
      month: date.toLocaleDateString("en-US", {
        month: "short",
        year: "numeric",
        timeZone: "UTC",
      }),
      enrollments: 0,
    });
  }

  const monthMap = new Map(months.map((month) => [month.key, month]));

  enrollments.forEach((enrollment) => {
    const key = new Date(enrollment.enrolledAt).toISOString().slice(0, 7);

    const month = monthMap.get(key);

    if (month) {
      month.enrollments += 1;
    }
  });

  return months.map(({ key, ...month }) => month);
};
