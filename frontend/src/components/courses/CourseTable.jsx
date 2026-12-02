import { Link } from "react-router-dom";

import { BookOpen } from "lucide-react";

import CourseStatusBadge from "./CourseStatusBadge.jsx";

const actionClass =
  "rounded-md border px-3 py-1.5 text-xs font-medium hover:bg-slate-50 disabled:opacity-40";

export default function CourseTable({ courses, onAction, busyId }) {
  return (
    <div className="overflow-x-auto rounded-xl border bg-white">
      <table className="w-full text-left text-sm">
        <thead className="bg-slate-50 text-slate-600">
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

        <tbody className="divide-y">
          {courses.map((course) => (
            <tr key={course.id}>
              <td className="px-5 py-4">
                <div className="flex items-center gap-3">
                  {course.thumbnail ? (
                    <img
                      src={course.thumbnail}
                      alt=""
                      className="h-12 w-16 rounded-lg object-cover"
                    />
                  ) : (
                    <div className="flex h-12 w-16 items-center justify-center rounded-lg bg-indigo-50">
                      <BookOpen className="text-indigo-600" />
                    </div>
                  )}

                  <div>
                    <p className="font-semibold">{course.title}</p>

                    <p className="text-xs text-slate-500">{course.category}</p>
                  </div>
                </div>
              </td>

              <td className="px-5 py-4">{course.level.replaceAll("_", " ")}</td>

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
                      className={`${actionClass} text-red-600`}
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
