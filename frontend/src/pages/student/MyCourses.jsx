import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getMyEnrollments } from "../../api/enrollment.api";
import ProgressBar from "../../components/common/ProgressBar";

export default function MyCourses() {
  const [enrollments, setEnrollments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    const fetchEnrollments = async () => {
      try {
        const data = await getMyEnrollments();

        if (active) setEnrollments(data);
      } catch (error) {
        if (active) {
          setError(
            error.response?.data?.message || "Unable to load your courses",
          );
        }
      } finally {
        if (active) setLoading(false);
      }
    };

    fetchEnrollments();

    return () => {
      active = false;
    };
  }, []);

  const completedCourses = enrollments.filter(
    (item) => item.progress.isCompleted,
  ).length;

  if (loading) {
    return <p className="p-6">Loading your courses...</p>;
  }

  if (error) {
    return <p className="p-6 text-red-600">{error}</p>;
  }

  return (
    <div className="mx-auto max-w-7xl space-y-8 p-6">
      <div>
        <h1 className="text-3xl font-bold">My Courses</h1>

        <p className="mt-2 text-gray-500">
          Continue learning and track your progress.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        {[
          {
            label: "Enrolled Courses",
            value: enrollments.length,
          },
          {
            label: "Not Yet Completed",
            value: enrollments.length - completedCourses,
          },
          {
            label: "Lessons Completed",
            value: completedCourses,
          },
        ].map((stat) => (
          <div key={stat.label} className="rounded-xl border bg-white p-5">
            <p className="text-gray-500">{stat.label}</p>

            <p className="mt-2 text-3xl font-bold">{stat.value}</p>
          </div>
        ))}
      </div>

      {enrollments.length === 0 ? (
        <div className="rounded-xl border p-10 text-center">
          <h2 className="text-xl font-semibold">No enrolled courses</h2>

          <p className="mt-2 text-gray-500">
            Explore our courses to start learning.
          </p>

          <Link
            to="/courses"
            className="mt-5 inline-block rounded-lg
                       bg-indigo-600 px-5 py-3 text-white"
          >
            Browse Courses
          </Link>
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {enrollments.map(({ id, course, progress }) => (
            <div
              key={id}
              className="overflow-hidden rounded-xl border
                         bg-white shadow-sm"
            >
              {course.thumbnail ? (
                <img
                  src={course.thumbnail}
                  alt={course.title}
                  className="h-44 w-full object-cover"
                />
              ) : (
                <div
                  className="flex h-44 items-center
                                justify-center bg-indigo-100"
                >
                  <span className="font-semibold text-indigo-600">
                    {course.category || "Course"}
                  </span>
                </div>
              )}

              <div className="space-y-4 p-5">
                <p className="text-sm text-indigo-600">{course.category}</p>

                <h2 className="text-xl font-semibold">{course.title}</h2>

                <p className="line-clamp-2 text-sm text-gray-500">
                  {course.shortDescription || course.description}
                </p>

                <ProgressBar percentage={progress.percentage} />

                <p className="text-sm text-gray-500">
                  {progress.completedLessons} of {progress.totalLessons} lessons
                  completed
                </p>

                {course.status === "PUBLISHED" ? (
                  <Link
                    to={`/student/courses/${course.id}/learn`}
                    className="block rounded-lg bg-indigo-600
                               py-3 text-center font-medium text-white"
                  >
                    {progress.isCompleted
                      ? "Review Course"
                      : "Continue Learning"}
                  </Link>
                ) : (
                  <p className="rounded-lg bg-gray-100 p-3 text-center">
                    Course currently unavailable
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
