import { Link } from "react-router-dom";
import { BookOpen, ArrowRight, CheckCircle2 } from "lucide-react";

import ProgressBar from "./ProgressBar";

const statusStyles = {
  COMPLETED: "bg-green-100 text-green-700",
  IN_PROGRESS: "bg-indigo-100 text-indigo-700",
  NOT_STARTED: "bg-slate-100 text-slate-600",
};

const statusLabels = {
  COMPLETED: "Completed",
  IN_PROGRESS: "In progress",
  NOT_STARTED: "Not started",
};

export default function CourseProgressCard({ course }) {
  const isCompleted = course.status === "COMPLETED";

  return (
    <article
      className="overflow-hidden rounded-2xl border
                 border-slate-200 bg-white shadow-sm"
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

        <p className="mt-1 text-sm text-slate-500">
          By {course.instructor?.name || "Instructor"}
        </p>

        <p className="mt-4 text-sm text-slate-600">
          {course.completedLessons} of {course.totalLessons} lessons completed
        </p>

        <div className="mt-3">
          <ProgressBar progress={course.progress} />
        </div>

        {course.nextLesson && (
          <p className="mt-4 text-sm text-slate-500">
            Next: {course.nextLesson.title}
          </p>
        )}

        <Link
          to={`/student/courses/${course.courseId}/learn`}
          className="mt-5 flex w-full items-center
                     justify-center gap-2 rounded-xl
                     bg-indigo-600 px-4 py-3
                     font-medium text-white
                     hover:bg-indigo-700"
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
    </article>
  );
}
