import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";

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
  ArrowUpRight,
  ArrowRight,
  Layers3,
  LayoutDashboard,
  AlertCircle,
  Pencil,
  LibraryBig,
  Sparkles,
  Activity,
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

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.07,
      delayChildren: 0.05,
    },
  },
};

const itemVariants = {
  hidden: {
    opacity: 0,
    y: 18,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.4,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const surfaceClass =
  "rounded-2xl border border-slate-200/80 bg-surface " + "shadow-card  ";

const secondaryButtonClass =
  "inline-flex items-center justify-center gap-2 " +
  "rounded-xl border border-border bg-surface px-4 py-2.5 " +
  "text-sm font-medium text-foreground transition-colors " +
  "hover:bg-surface-secondary   " +
  " :bg-zinc-800 " +
  "focus-visible:outline-none focus-visible:ring-2 " +
  "focus-visible:ring-ring";

const statusStyles = {
  PUBLISHED: "bg-success-soft text-success ",
  DRAFT: "bg-warning-soft text-warning ",
  ARCHIVED: "bg-surface-secondary text-muted-foreground ",
};

function SectionHeading({ title, description, icon: Icon }) {
  return (
    <div className="mb-5 flex items-center gap-3">
      <div
        className="flex h-10 w-10 shrink-0 items-center
                   justify-center rounded-xl bg-primary-soft
                   text-primary "
      >
        <Icon size={19} />
      </div>

      <div>
        <h2
          className="text-lg font-semibold tracking-tight
                     text-foreground "
        >
          {title}
        </h2>

        <p className="text-sm text-muted-foreground ">{description}</p>
      </div>
    </div>
  );
}

function CourseStatus({ status }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full
                  px-2.5 py-1 text-xs font-medium
                  ${statusStyles[status] || statusStyles.ARCHIVED}`}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-current" />

      {status ? status.charAt(0) + status.slice(1).toLowerCase() : "Unknown"}
    </span>
  );
}

export default function AdminDashboard() {
  const { user } = useAuth();

  const { data, loading, error, refresh } = useDashboard(getAdminDashboard);

  const reduceMotion = useReducedMotion();

  const animationProps = reduceMotion ? {} : { variants: itemVariants };

  if (loading) {
    return <DashboardSkeleton />;
  }

  if (error || !data) {
    return (
      <main
        className="flex min-h-[70vh] items-center
                   justify-center p-6"
      >
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          className={`${surfaceClass} w-full max-w-md p-10 text-center`}
        >
          <div
            className="mx-auto mb-5 flex h-16 w-16
                       items-center justify-center rounded-2xl
                       bg-red-500/10 text-destructive"
          >
            <AlertCircle size={30} />
          </div>

          <h2 className="text-xl font-semibold ">Unable to load dashboard</h2>

          <p role="alert" className="mt-3 text-sm text-muted-foreground ">
            {error || "Something went wrong. Please try again."}
          </p>

          <button
            onClick={refresh}
            className="mt-6 inline-flex items-center gap-2
                       rounded-xl bg-primary px-5 py-3
                       text-sm font-medium text-primary-foreground
                       transition-colors hover:bg-primary-hover"
          >
            <RefreshCw size={16} />
            Try Again
          </button>
        </motion.div>
      </main>
    );
  }

  const {
    statistics,
    courseDistribution = [],
    enrollmentDistribution = [],
    enrollmentTrends = [],
    popularCourses = [],
    recentEnrollments = [],
    courses = [],
  } = data;

  const firstName = user?.name?.trim().split(/\s+/)[0] || "Admin";

  const formattedDate = new Intl.DateTimeFormat("en", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  }).format(new Date());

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
    <main className="bg-background px-4 py-6 text-foreground sm:px-6 lg:px-8">
      <motion.div
        variants={reduceMotion ? undefined : containerVariants}
        initial={reduceMotion ? false : "hidden"}
        animate="visible"
        className="mx-auto max-w-[1600px] space-y-8"
      >
        {/* Dashboard header */}

        <motion.header
          {...animationProps}
          className="flex flex-wrap items-center
                     justify-between gap-5"
        >
          <div>
            <div
              className="mb-2 flex items-center gap-2
                         text-xs font-medium text-muted-foreground
                         "
            >
              <LayoutDashboard size={14} />
              Administration
              <span>/</span>
              <span className="text-primary">Overview</span>
            </div>

            <h1
              className="text-3xl font-bold tracking-tight
                         sm:text-4xl"
            >
              Dashboard
            </h1>

            <p
              className="mt-2 text-sm text-muted-foreground
                         "
            >
              {formattedDate}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <motion.button
              whileHover={reduceMotion ? undefined : { y: -2 }}
              whileTap={reduceMotion ? undefined : { scale: 0.96 }}
              onClick={refresh}
              aria-label="Refresh dashboard"
              title="Refresh dashboard"
              className={secondaryButtonClass}
            >
              <RefreshCw size={17} />
            </motion.button>

            <motion.div
              whileHover={reduceMotion ? undefined : { y: -2 }}
              whileTap={reduceMotion ? undefined : { scale: 0.97 }}
            >
              <Link
                to="/admin/courses/create"
                className="inline-flex items-center gap-2
                           rounded-xl bg-primary px-4 py-2.5
                           text-sm font-semibold text-primary-foreground
                           shadow-lg shadow-indigo-500/20
                           transition-colors hover:bg-primary-hover"
              >
                <Plus size={18} />
                Create Course
              </Link>
            </motion.div>
          </div>
        </motion.header>

        {/* Welcome banner */}

        <motion.section
          {...animationProps}
          className="relative isolate overflow-hidden rounded-3xl
                     brand-gradient
                     p-7 text-white sm:p-10"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24
                       -top-32 h-96 w-96 rounded-full
                       bg-white/10 blur-3xl"
          />

          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-40
                       right-32 h-80 w-80 rounded-full
                       bg-violet-400/30 blur-3xl"
          />

          <div
            aria-hidden="true"
            className="absolute right-12 top-1/2 hidden
                       -translate-y-1/2 lg:block"
          >
            <motion.div
              animate={
                reduceMotion
                  ? undefined
                  : { y: [0, -8, 0], rotate: [-5, 0, -5] }
              }
              transition={{
                duration: 6,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="flex h-40 w-40 items-center
                         justify-center rounded-[2.5rem]
                         border border-white/20 bg-white/10
                         backdrop-blur-md"
            >
              <GraduationCap
                size={82}
                strokeWidth={1.2}
                className="text-white/80"
              />
            </motion.div>
          </div>

          <div className="relative z-10 max-w-xl">
            <div
              className="mb-5 inline-flex items-center gap-2
                         rounded-full border border-white/20
                         bg-white/10 px-3 py-1.5
                         text-xs font-medium backdrop-blur-sm"
            >
              <Sparkles size={14} />
              Learning Management Platform
            </div>

            <h2
              className="text-3xl font-semibold tracking-tight
                         sm:text-4xl"
            >
              Welcome back, {firstName}!
            </h2>

            <p className="mt-3 max-w-lg text-sm leading-7 text-indigo-100 sm:text-base">
              Manage your learning platform, monitor student engagement, and
              create meaningful educational experiences — all from one place.
            </p>

            <Link
              to="/admin/courses"
              className="mt-6 inline-flex items-center gap-2
                         rounded-xl bg-surface px-5 py-3
                         text-sm font-semibold text-primary
                         transition-colors hover:bg-primary-soft"
            >
              Manage Courses
              <ArrowRight size={16} />
            </Link>
          </div>
        </motion.section>

        {/* Platform statistics */}

        <motion.section {...animationProps} aria-label="Platform statistics">
          <SectionHeading
            title="Platform Overview"
            description="Monitor your key learning metrics."
            icon={Activity}
          />

          <motion.div
            variants={reduceMotion ? undefined : containerVariants}
            className="grid grid-cols-1 gap-4
                       sm:grid-cols-2 xl:grid-cols-4"
          >
            {stats.map((stat) => (
              <motion.div
                key={stat.title}
                {...animationProps}
                whileHover={reduceMotion ? undefined : { y: -4 }}
                className="h-full"
              >
                <StatCard {...stat} />
              </motion.div>
            ))}
          </motion.div>
        </motion.section>

        {/* Enrollment analytics */}

        <motion.section {...animationProps}>
          <SectionHeading
            title="Learning Analytics"
            description="Understand enrollment trends and course engagement."
            icon={Layers3}
          />

          <div className="grid gap-5 xl:grid-cols-2">
            <motion.div {...animationProps} className="min-w-0">
              <EnrollmentTrendChart data={enrollmentTrends} />
            </motion.div>

            <motion.div {...animationProps} className="min-w-0">
              <PopularCoursesChart data={popularCourses} />
            </motion.div>
          </div>
        </motion.section>

        {/* Distribution charts */}

        <motion.section
          {...animationProps}
          className="grid gap-5 xl:grid-cols-2"
        >
          <div className="min-w-0">
            <DistributionChart
              title="Course Distribution"
              data={courseDistribution}
              colors={[
                "var(--lms-chart-2)",
                "var(--lms-chart-4)",
                "var(--lms-muted-foreground)",
              ]}
            />
          </div>

          <div className="min-w-0">
            <DistributionChart
              title="Enrollment Distribution"
              data={enrollmentDistribution}
              colors={["var(--lms-chart-1)", "var(--lms-chart-2)"]}
            />
          </div>
        </motion.section>

        {/* Course management */}

        <motion.section
          {...animationProps}
          className={`${surfaceClass} overflow-hidden`}
        >
          <div
            className="flex flex-wrap items-center
                       justify-between gap-4 p-6"
          >
            <div>
              <h2 className="text-lg font-semibold tracking-tight">
                Course Overview
              </h2>

              <p
                className="mt-1 text-sm text-muted-foreground
                           "
              >
                Manage and monitor your course content.
              </p>
            </div>

            <Link
              to="/admin/courses"
              className="inline-flex items-center gap-1.5
                         text-sm font-semibold text-primary
                         hover:text-primary
                         "
            >
              View all courses
              <ArrowUpRight size={16} />
            </Link>
          </div>

          <div className="overflow-x-auto">
            <table
              className="w-full min-w-[760px]
                         text-left text-sm"
            >
              <thead
                className="border-y border-border
                           bg-surface-secondary text-xs font-semibold
                           uppercase tracking-wider
                           text-muted-foreground
                           
                           
                           "
              >
                <tr>
                  <th scope="col" className="px-6 py-4">
                    Course
                  </th>
                  <th scope="col" className="px-4 py-4">
                    Status
                  </th>
                  <th scope="col" className="px-4 py-4">
                    Lessons
                  </th>
                  <th scope="col" className="px-4 py-4">
                    Quizzes
                  </th>
                  <th scope="col" className="px-4 py-4">
                    Enrollments
                  </th>
                  <th scope="col" className="px-6 py-4">
                    Actions
                  </th>
                </tr>
              </thead>

              <tbody
                className="divide-y divide-border
                           "
              >
                {courses.map((course, index) => (
                  <motion.tr
                    key={course.id}
                    initial={reduceMotion ? false : { opacity: 0, x: -6 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{
                      delay: Math.min(index * 0.04, 0.3),
                    }}
                    className="transition-colors
                               hover:bg-surface-secondary
                               :bg-zinc-800/50"
                  >
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div
                          className="flex h-10 w-10 shrink-0
                                     items-center justify-center
                                     rounded-xl bg-primary-soft
                                     text-primary
                                     "
                        >
                          <BookOpen size={18} />
                        </div>

                        <span className="font-medium">{course.title}</span>
                      </div>
                    </td>

                    <td className="px-4 py-4">
                      <CourseStatus status={course.status} />
                    </td>

                    <td
                      className="px-4 py-4 tabular-nums
                                 text-muted-foreground "
                    >
                      {course.totalLessons}
                    </td>

                    <td
                      className="px-4 py-4 tabular-nums
                                 text-muted-foreground "
                    >
                      {course.totalQuizzes}
                    </td>

                    <td
                      className="px-4 py-4 tabular-nums
                                 text-muted-foreground "
                    >
                      {course.totalEnrollments}
                    </td>

                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <Link
                          to={`/admin/courses/${course.id}/edit`}
                          aria-label={`Edit ${course.title}`}
                          title="Edit course"
                          className="rounded-lg border
                                     border-border p-2
                                     text-muted-foreground
                                     transition-colors
                                     hover:border-indigo-500/30
                                     hover:bg-primary-soft
                                     hover:text-primary
                                     
                                     "
                        >
                          <Pencil size={15} />
                        </Link>

                        <Link
                          to={`/admin/courses/${course.id}/lessons`}
                          aria-label={`Manage lessons for ${course.title}`}
                          title="Manage lessons"
                          className="rounded-lg border
                                     border-border p-2
                                     text-muted-foreground
                                     transition-colors
                                     hover:border-indigo-500/30
                                     hover:bg-primary-soft
                                     hover:text-primary
                                     
                                     "
                        >
                          <LibraryBig size={15} />
                        </Link>
                      </div>
                    </td>
                  </motion.tr>
                ))}

                {!courses.length && (
                  <tr>
                    <td colSpan={6} className="px-6 py-14">
                      <div className="flex flex-col items-center">
                        <div
                          className="mb-4 flex h-16 w-16
                                     items-center justify-center
                                     rounded-2xl bg-primary-soft
                                     text-primary"
                        >
                          <BookOpen size={28} />
                        </div>

                        <h3 className="font-semibold">No courses yet</h3>

                        <p
                          className="mt-2 text-center text-sm
                                     text-muted-foreground
                                     "
                        >
                          Create your first course to get started.
                        </p>

                        <Link
                          to="/admin/courses/create"
                          className="mt-5 inline-flex items-center
                                     gap-2 rounded-xl bg-primary
                                     px-4 py-2.5 text-sm
                                     font-medium text-primary-foreground
                                     hover:bg-primary-hover"
                        >
                          <Plus size={16} />
                          Create Course
                        </Link>
                      </div>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </motion.section>

        {/* Recent student activity */}

        <motion.section {...animationProps}>
          <RecentEnrollments enrollments={recentEnrollments} />
        </motion.section>

        {/* Footer */}

        <motion.footer
          {...animationProps}
          className="flex flex-wrap items-center justify-between
                     gap-3 border-t border-border py-5
                     text-xs text-muted-foreground
                      "
        >
          <span>© {new Date().getFullYear()} Mini LMS</span>

          <span>Administration Portal</span>
        </motion.footer>
      </motion.div>
    </main>
  );
}
