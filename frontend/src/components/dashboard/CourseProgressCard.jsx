import { motion, useReducedMotion } from "framer-motion";
import { Link } from "react-router-dom";
import { BookOpen, ArrowRight, CheckCircle2 } from "lucide-react";

import ProgressBar from "./ProgressBar";

const statusStyles = {
  COMPLETED: "bg-success-soft text-success",
  IN_PROGRESS: "bg-primary-soft text-primary",
  NOT_STARTED: "bg-surface-secondary text-muted-foreground",
};

const statusLabels = {
  COMPLETED: "Completed",
  IN_PROGRESS: "In progress",
  NOT_STARTED: "Not started",
};

export default function CourseProgressCard({ course }) {
  const reduced = useReducedMotion();
  const isCompleted = course.status === "COMPLETED";

  return (
    <motion.article
      layout={!reduced}
      whileHover={reduced ? undefined : { y: -4 }}
      className="overflow-hidden rounded-2xl border
                 border-border bg-surface shadow-card transition-shadow hover:shadow-elevated"
    >
      {course.thumbnail ? (
        <img
          src={course.thumbnail}
          alt=""
          loading="lazy"
          className="h-40 w-full object-cover"
        />
      ) : (
        <div
          className="flex h-40 items-center justify-center
                     bg-gradient-to-br from-indigo-500
                     to-purple-600"
        >
          <BookOpen size={48} className="text-white" aria-hidden="true" />
        </div>
      )}

      <div className="p-5">
        <span
          className={`rounded-full px-3 py-1 text-xs
                     font-medium ${statusStyles[course.status]}`}
        >
          {statusLabels[course.status]}
        </span>

        <h3 className="mt-3 text-lg font-semibold">{course.title}</h3>

        <p className="mt-1 text-sm text-muted-foreground">
          By {course.instructor?.name || "Instructor"}
        </p>

        <p className="mt-4 text-sm text-muted-foreground">
          {course.completedLessons} of {course.totalLessons} lessons completed
        </p>

        <div className="mt-3">
          <ProgressBar progress={course.progress} />
        </div>

        {course.nextLesson && (
          <p className="mt-4 text-sm text-muted-foreground">
            Next: {course.nextLesson.title}
          </p>
        )}

        <Link
          to={`/student/courses/${course.courseId}/learn`}
          className="mt-5 flex w-full items-center
                     justify-center gap-2 rounded-xl
                     bg-primary px-4 py-3
                     font-medium text-primary-foreground
                     hover:bg-primary-hover"
        >
          {isCompleted ? (
            <>
              <CheckCircle2 size={18} />
              Review Course
            </>
          ) : (
            <>
              {course.progress === 0 ? "Start Learning" : "Continue Learning"}
              <ArrowRight size={18} />
            </>
          )}
        </Link>
      </div>
    </motion.article>
  );
}
