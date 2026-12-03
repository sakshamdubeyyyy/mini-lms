import { motion, useReducedMotion } from "framer-motion";
import { useState } from "react";
import { Link } from "react-router-dom";
import {
  BookOpen,
  CheckCircle2,
  Clock,
  Trophy,
  RefreshCw,
  GraduationCap,
  ClipboardList,
} from "lucide-react";

import { useAuth } from "../../hooks/useAuth";
import { useDashboard } from "../../hooks/useDashboard";

import { getStudentDashboard } from "../../api/dashboard.api";

import StatCard from "../../components/dashboard/StatCard";
import ProgressBar from "../../components/dashboard/ProgressBar";
import CourseProgressCard from "../../components/dashboard/CourseProgressCard";
import DashboardSkeleton from "../../components/dashboard/DashboardSkeleton";
import EmptyState from "../../components/dashboard/EmptyState";
import QuizPerformanceChart from "../../components/dashboard/QuizPerformanceChart";
import RecentQuizAttempts from "../../components/dashboard/RecentQuizAttempts";

export default function StudentDashboard() {
  const reduced = useReducedMotion();
  const { user } = useAuth();

  const { data, loading, error, refresh } = useDashboard(getStudentDashboard);

  const [courseFilter, setCourseFilter] = useState("ALL");

  if (loading) {
    return <DashboardSkeleton />;
  }

  if (error || !data) {
    return (
      <div className="p-8">
        <p role="alert" className="text-destructive">
          {error || "Dashboard unavailable."}
        </p>

        <button
          onClick={refresh}
          className="mt-4 rounded-lg bg-primary
                     px-4 py-2 text-primary-foreground"
        >
          Try Again
        </button>
      </div>
    );
  }

  const { statistics, courses, recentQuizAttempts, quizPerformance } = data;

  const filteredCourses =
    courseFilter === "ALL"
      ? courses
      : courses.filter((course) => course.status === courseFilter);
  const stats = [
    {
      title: "Enrolled Courses",
      value: statistics.totalEnrolledCourses,
      icon: BookOpen,
      color: "indigo",
    },
    {
      title: "Completed Courses",
      value: statistics.completedCourses,
      icon: CheckCircle2,
      color: "green",
    },
    {
      title: "In Progress",
      value: statistics.inProgressCourses,
      icon: Clock,
      color: "amber",
    },
    {
      title: "Average Quiz Score",
      value: statistics.totalQuizAttempts
        ? `${statistics.averageQuizScore}%`
        : "—",
      icon: Trophy,
      color: "purple",
    },
    {
      title: "Completed Lessons",
      value: `${statistics.completedLessons}/${statistics.totalLessons}`,
      icon: GraduationCap,
      color: "blue",
    },
    {
      title: "Quiz Attempts",
      value: statistics.totalQuizAttempts,
      icon: ClipboardList,
      color: "rose",
    },
  ];
  return (
    <main className="bg-background px-4 py-6 text-foreground sm:px-6 lg:px-8">
      <motion.div
        initial={reduced ? false : { opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="mx-auto max-w-[1600px] space-y-8"
      >
        {/* Header */}
        <header
          className="flex flex-wrap items-center
                     justify-between gap-4"
        >
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-foreground">
              Student Dashboard
            </h1>

            <p className="mt-2 text-muted-foreground">
              Welcome back, {user?.name}!
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <button
              onClick={refresh}
              aria-label="Refresh dashboard"
              className="rounded-xl border border-border bg-surface p-3 hover:bg-surface-hover"
            >
              <RefreshCw size={18} />
            </button>

            <Link
              to="/courses"
              className="rounded-xl bg-primary
                         px-5 py-3 text-primary-foreground"
            >
              Browse Courses
            </Link>
          </div>
        </header>

        {/* Statistics */}
        <section
          aria-label="Learning statistics"
          className="grid grid-cols-1 gap-4
                     sm:grid-cols-2 xl:grid-cols-3"
        >
          {stats.map((stat) => (
            <StatCard key={stat.title} {...stat} />
          ))}
        </section>

        {/* Overall progress */}
        <section
          className="rounded-2xl border border-border
                     bg-surface p-6 shadow-card"
        >
          <h2 className="text-xl font-semibold">Overall Learning Progress</h2>

          <p className="mt-2 text-sm text-muted-foreground">
            You have completed {statistics.completedLessons} out of{" "}
            {statistics.totalLessons} lessons.
          </p>

          <div className="mt-5">
            <ProgressBar progress={statistics.overallProgress} />
          </div>
        </section>

        {/* Course progress */}
        <section>
          <div
            className="mb-5 flex flex-wrap items-center
                       justify-between gap-4"
          >
            <h2 className="text-xl font-semibold">My Learning</h2>

            <Link
              to="/student/my-courses"
              className="text-sm font-medium text-primary"
            >
              View All Courses
            </Link>
          </div>

          <div className="mb-5 flex flex-wrap gap-2">
            {[
              ["ALL", "All Courses"],
              ["IN_PROGRESS", "In Progress"],
              ["COMPLETED", "Completed"],
              ["NOT_STARTED", "Not Started"],
            ].map(([value, label]) => (
              <button
                key={value}
                onClick={() => setCourseFilter(value)}
                aria-pressed={courseFilter === value}
                className={`rounded-lg px-4 py-2
                            text-sm font-medium ${
                              courseFilter === value
                                ? "bg-primary text-primary-foreground"
                                : "border border-border bg-surface text-muted-foreground"
                            }`}
              >
                {label}
              </button>
            ))}
          </div>

          {filteredCourses.length ? (
            <div
              className="grid gap-5 sm:grid-cols-2
                         xl:grid-cols-3"
            >
              {filteredCourses.map((course) => (
                <CourseProgressCard key={course.courseId} course={course} />
              ))}
            </div>
          ) : (
            <EmptyState
              title="No courses found"
              description={
                courseFilter === "ALL"
                  ? "Enroll in a course to start learning."
                  : "No courses match the selected filter."
              }
              actionLabel={
                courseFilter === "ALL" ? "Browse Courses" : undefined
              }
              actionLink="/courses"
            />
          )}
        </section>

        {/* Quiz analytics */}
        <QuizPerformanceChart data={quizPerformance} />

        <RecentQuizAttempts attempts={recentQuizAttempts} />
      </motion.div>
    </main>
  );
}
