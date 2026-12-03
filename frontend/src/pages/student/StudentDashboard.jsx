import { useState } from "react";
import { Link } from "react-router-dom";

import {
  BookOpen,
  CheckCircle2,
  Clock,
  Trophy,
  RefreshCw,
  LogOut,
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
  const { user, logout } = useAuth();

  const { data, loading, error, refresh } = useDashboard(getStudentDashboard);

  const [courseFilter, setCourseFilter] = useState("ALL");

  const [logoutError, setLogoutError] = useState("");

  const handleLogout = async () => {
    try {
      setLogoutError("");
      await logout();
    } catch {
      setLogoutError("Logout failed. Please try again.");
    }
  };

  if (loading) {
    return <DashboardSkeleton />;
  }

  if (error || !data) {
    return (
      <div className="p-8">
        <p role="alert" className="text-red-600">
          {error || "Dashboard unavailable."}
        </p>

        <button
          onClick={refresh}
          className="mt-4 rounded-lg bg-indigo-600
                     px-4 py-2 text-white"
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
    <main className="min-h-screen bg-slate-50 p-4 md:p-8">
      <div className="mx-auto max-w-7xl space-y-8">
        {/* Header */}
        <header
          className="flex flex-wrap items-center
                     justify-between gap-4"
        >
          <div>
            <h1 className="text-3xl font-bold text-slate-900">
              Student Dashboard
            </h1>

            <p className="mt-2 text-slate-500">Welcome back, {user?.name}!</p>
          </div>

          <div className="flex flex-wrap gap-3">
            <button
              onClick={refresh}
              aria-label="Refresh dashboard"
              className="rounded-xl border bg-white p-3"
            >
              <RefreshCw size={18} />
            </button>

            <Link
              to="/courses"
              className="rounded-xl bg-indigo-600
                         px-5 py-3 text-white"
            >
              Browse Courses
            </Link>

            <button
              onClick={handleLogout}
              className="flex items-center gap-2
                         rounded-xl border bg-white
                         px-4 py-3"
            >
              <LogOut size={18} />
              Logout
            </button>
          </div>
        </header>

        {logoutError && (
          <p role="alert" className="text-red-600">
            {logoutError}
          </p>
        )}

        {/* Statistics */}
        <section
          aria-label="Learning statistics"
          className="grid grid-cols-1 gap-4
                     sm:grid-cols-2 lg:grid-cols-3"
        >
          {stats.map((stat) => (
            <StatCard key={stat.title} {...stat} />
          ))}
        </section>

        {/* Overall progress */}
        <section
          className="rounded-2xl border border-slate-200
                     bg-white p-6 shadow-sm"
        >
          <h2 className="text-xl font-semibold">Overall Learning Progress</h2>

          <p className="mt-2 text-sm text-slate-500">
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
              className="text-sm font-medium text-indigo-600"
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
                                ? "bg-indigo-600 text-white"
                                : "border bg-white text-slate-600"
                            }`}
              >
                {label}
              </button>
            ))}
          </div>

          {filteredCourses.length ? (
            <div
              className="grid gap-5 sm:grid-cols-2
                         lg:grid-cols-3"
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
      </div>
    </main>
  );
}
