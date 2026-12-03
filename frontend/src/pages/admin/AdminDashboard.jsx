import { useState } from "react";
import { Link } from "react-router-dom";

import {
  Users,
  BookOpen,
  GraduationCap,
  CheckCircle2,
  ClipboardList,
  Trophy,
  FileText,
  RefreshCw,
  Plus,
  LogOut,
} from "lucide-react";

import { useAuth } from "../../hooks/useAuth";
import { useDashboard } from "../../hooks/useDashboard";

import { getAdminDashboard } from "../../api/dashboard.api";

import StatCard from "../../components/dashboard/StatCard";
import DashboardSkeleton from "../../components/dashboard/DashboardSkeleton";
import EnrollmentTrendChart from "../../components/dashboard/EnrollmentTrendChart";
import PopularCoursesChart from "../../components/dashboard/PopularCoursesChart";
import DistributionChart from "../../components/dashboard/DistributionChart";
import RecentEnrollments from "../../components/dashboard/RecentEnrollments";

export default function AdminDashboard() {
  const { user, logout } = useAuth();

  const { data, loading, error, refresh } = useDashboard(getAdminDashboard);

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

  const {
    statistics,
    courseDistribution,
    enrollmentDistribution,
    enrollmentTrends,
    popularCourses,
    recentEnrollments,
    courses,
  } = data;

  const stats = [
    {
      title: "Total Students",
      value: statistics.totalStudents,
      icon: Users,
      color: "indigo",
    },
    {
      title: "Total Courses",
      value: statistics.totalCourses,
      icon: BookOpen,
      color: "blue",
    },
    {
      title: "Total Enrollments",
      value: statistics.totalEnrollments,
      icon: GraduationCap,
      color: "purple",
    },
    {
      title: "Completed Enrollments",
      value: statistics.completedEnrollments,
      icon: CheckCircle2,
      color: "green",
    },
    {
      title: "Total Lessons",
      value: statistics.totalLessons,
      icon: FileText,
      color: "blue",
    },
    {
      title: "Total Quizzes",
      value: statistics.totalQuizzes,
      icon: ClipboardList,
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
      title: "Completion Rate",
      value: `${statistics.completionRate}%`,
      icon: CheckCircle2,
      color: "green",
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
              Admin Dashboard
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
              to="/admin/courses/create"
              className="flex items-center gap-2
                         rounded-xl bg-indigo-600
                         px-5 py-3 text-white"
            >
              <Plus size={18} />
              Create Course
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

        {/* Platform statistics */}
        <section
          aria-label="Platform statistics"
          className="grid grid-cols-1 gap-4
                     sm:grid-cols-2 lg:grid-cols-4"
        >
          {stats.map((stat) => (
            <StatCard key={stat.title} {...stat} />
          ))}
        </section>

        {/* Enrollment analytics */}
        <section className="grid gap-5 lg:grid-cols-2">
          <EnrollmentTrendChart data={enrollmentTrends} />

          <PopularCoursesChart data={popularCourses} />
        </section>

        {/* Distribution charts */}
        <section className="grid gap-5 lg:grid-cols-2">
          <DistributionChart
            title="Course Distribution"
            data={courseDistribution}
            colors={["#22c55e", "#f59e0b", "#94a3b8"]}
          />

          <DistributionChart
            title="Enrollment Distribution"
            data={enrollmentDistribution}
            colors={["#6366f1", "#22c55e"]}
          />
        </section>

        {/* Course management */}
        <section
          className="rounded-2xl border border-slate-200
                     bg-white p-5 shadow-sm"
        >
          <div
            className="mb-5 flex flex-wrap items-center
                       justify-between gap-3"
          >
            <h2 className="text-xl font-semibold">Course Overview</h2>

            <Link to="/admin/courses" className="font-medium text-indigo-600">
              Manage Courses
            </Link>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-slate-50 text-slate-600">
                <tr>
                  <th className="p-3">Course</th>
                  <th className="p-3">Status</th>
                  <th className="p-3">Lessons</th>
                  <th className="p-3">Quizzes</th>
                  <th className="p-3">Enrollments</th>
                  <th className="p-3">Actions</th>
                </tr>
              </thead>

              <tbody>
                {courses.map((course) => (
                  <tr key={course.id} className="border-b border-slate-100">
                    <td className="p-3 font-medium">{course.title}</td>

                    <td className="p-3">{course.status}</td>

                    <td className="p-3">{course.totalLessons}</td>

                    <td className="p-3">{course.totalQuizzes}</td>

                    <td className="p-3">{course.totalEnrollments}</td>

                    <td className="p-3">
                      <div className="flex gap-3">
                        <Link
                          to={`/admin/courses/${course.id}/edit`}
                          className="text-indigo-600"
                        >
                          Edit
                        </Link>

                        <Link
                          to={`/admin/courses/${course.id}/lessons`}
                          className="text-indigo-600"
                        >
                          Lessons
                        </Link>
                      </div>
                    </td>
                  </tr>
                ))}

                {!courses.length && (
                  <tr>
                    <td colSpan={6} className="p-6 text-center text-slate-500">
                      No courses available.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </section>

        {/* Recent student activity */}
        <RecentEnrollments enrollments={recentEnrollments} />
      </div>
    </main>
  );
}
