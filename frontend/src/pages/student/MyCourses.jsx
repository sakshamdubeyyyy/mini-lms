import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getMyEnrollments } from "../../api/enrollment.api";
import LoadingSpinner from "../../components/common/LoadingSpinner";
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
    return <LoadingSpinner message="Loading your courses..." />;
  }

  if (error) {
    return (
      <p role="alert" className="p-6 text-destructive">
        {error}
      </p>
    );
  }

  return (
    <div className="mx-auto max-w-7xl space-y-8 px-4 py-6 sm:px-6 lg:px-8">
      <div>
        <h1 className="text-3xl font-bold">My Courses</h1>

        <p className="mt-2 text-muted-foreground">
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
            label: "Completed Courses",
            value: completedCourses,
          },
        ].map((stat) => (
          <div
            key={stat.label}
            className="rounded-xl border border-border bg-surface p-5"
          >
            <p className="text-muted-foreground">{stat.label}</p>

            <p className="mt-2 text-3xl font-bold">{stat.value}</p>
          </div>
        ))}
      </div>

      {enrollments.length === 0 ? (
        <div className="rounded-xl border border-border p-10 text-center">
          <h2 className="text-xl font-semibold">No enrolled courses</h2>

          <p className="mt-2 text-muted-foreground">
            Explore our courses to start learning.
          </p>

          <Link
            to="/courses"
            className="mt-5 inline-block rounded-lg
                       bg-primary px-5 py-3 text-primary-foreground"
          >
            Browse Courses
          </Link>
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {enrollments.map(({ id, course, progress }) => (
            <div
              key={id}
              className="overflow-hidden rounded-xl border border-border
                         bg-surface shadow-card"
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
                                justify-center bg-primary-soft"
                >
                  <span className="font-semibold text-primary">
                    {course.category || "Course"}
                  </span>
                </div>
              )}

              <div className="space-y-4 p-5">
                <p className="text-sm text-primary">{course.category}</p>

                <h2 className="text-xl font-semibold">{course.title}</h2>

                <p className="line-clamp-2 text-sm text-muted-foreground">
                  {course.shortDescription || course.description}
                </p>

                <ProgressBar percentage={progress.percentage} />

                <p className="text-sm text-muted-foreground">
                  {progress.completedLessons} of {progress.totalLessons} lessons
                  completed
                </p>

                {course.status === "PUBLISHED" ? (
                  <Link
                    to={`/student/courses/${course.id}/learn`}
                    className="block rounded-lg bg-primary
                               py-3 text-center font-medium text-primary-foreground"
                  >
                    {progress.isCompleted
                      ? "Review Course"
                      : "Continue Learning"}
                  </Link>
                ) : (
                  <p className="rounded-lg bg-surface-secondary p-3 text-center">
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
