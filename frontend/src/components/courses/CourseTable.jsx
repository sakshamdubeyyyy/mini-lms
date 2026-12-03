import { Link } from "react-router-dom";

import { BookOpen } from "lucide-react";

import CourseStatusBadge from "./CourseStatusBadge.jsx";

const actionClass =
  "rounded-lg border border-border px-3 py-1.5 text-xs font-medium hover:bg-surface-secondary disabled:opacity-40";

export default function CourseTable({ courses, onAction, busyId }) {
  return (
    <div className="overflow-x-auto rounded-xl border border-border bg-surface">
      <table className="w-full min-w-[900px] text-left text-sm">
        <thead className="bg-surface-secondary text-muted-foreground">
          <tr>
            {[
              "Course",
              "Level",
              "Lessons",
              "Students",
              "Status",
              "Actions",
            ].map((heading) => (
              <th key={heading} scope="col" className="px-5 py-4 font-medium">
                {heading}
              </th>
            ))}
          </tr>
        </thead>

        <tbody className="divide-y divide-border">
          {courses.map((course) => (
            <tr
              key={course.id}
              className="transition-colors hover:bg-surface-hover"
            >
              <td className="px-5 py-4">
                <div className="flex items-center gap-3">
                  {course.thumbnail ? (
                    <img
                      src={course.thumbnail}
                      alt=""
                      className="h-12 w-16 rounded-lg object-cover"
                    />
                  ) : (
                    <div className="flex h-12 w-16 items-center justify-center rounded-lg bg-primary-soft">
                      <BookOpen className="text-primary" />
                    </div>
                  )}

                  <div>
                    <p className="font-semibold">{course.title}</p>

                    <p className="text-xs text-muted-foreground">
                      {course.category}
                    </p>
                  </div>
                </div>
              </td>

              <td className="px-5 py-4">
                <span className="rounded-lg bg-surface-secondary px-2.5 py-1 text-xs font-medium capitalize text-muted-foreground">
                  {course.level.toLowerCase().replaceAll("_", " ")}
                </span>
              </td>

              <td className="px-5 py-4">{course._count.lessons}</td>

              <td className="px-5 py-4">{course._count.enrollments}</td>

              <td className="px-5 py-4">
                <CourseStatusBadge status={course.status} />
              </td>

              <td className="px-5 py-4">
                <div className="flex flex-wrap gap-2">
                  <Link
                    to={`/admin/courses/${course.id}`}
                    className={actionClass}
                  >
                    View
                  </Link>

                  {course.status !== "ARCHIVED" && (
                    <Link
                      to={`/admin/courses/${course.id}/edit`}
                      className={actionClass}
                    >
                      Edit
                    </Link>
                  )}

                  {course.status === "DRAFT" && (
                    <button
                      disabled={Boolean(busyId)}
                      onClick={() => onAction("publish", course)}
                      className={actionClass}
                    >
                      Publish
                    </button>
                  )}

                  {course.status === "PUBLISHED" && (
                    <button
                      disabled={Boolean(busyId)}
                      onClick={() => onAction("unpublish", course)}
                      className={actionClass}
                    >
                      Unpublish
                    </button>
                  )}

                  {course.status !== "ARCHIVED" && (
                    <button
                      disabled={Boolean(busyId)}
                      onClick={() => onAction("archive", course)}
                      className={`${actionClass} text-destructive`}
                    >
                      Archive
                    </button>
                  )}

                  {course.status === "ARCHIVED" && (
                    <button
                      disabled={Boolean(busyId)}
                      onClick={() => onAction("restore", course)}
                      className={actionClass}
                    >
                      Restore
                    </button>
                  )}
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
