import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft, BookOpen, Clock, User } from "lucide-react";

import { getCourseById, getAdminCourseById } from "../../api/course.api.js";

import LoadingSpinner from "../../components/common/LoadingSpinner.jsx";
import CourseStatusBadge from "./CourseStatusBadge.jsx";
import EnrollButton from "./EnrollButton.jsx";

export default function CourseDetails({ isAdmin = false }) {
  const { id } = useParams();

  const [course, setCourse] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let active = true;

    setLoading(true);
    setError(null);

    const fetchCourse = isAdmin ? getAdminCourseById : getCourseById;

    fetchCourse(id)
      .then((data) => {
        if (active) setCourse(data);
      })
      .catch((error) => {
        if (active) {
          setError(error.response?.data?.message || "Failed to load course");
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [id, isAdmin]);

  const backPath = isAdmin ? "/admin/courses" : "/courses";

  if (loading) return <LoadingSpinner />;

  if (error || !course) {
    return (
      <div className="p-8">
        <p role="alert">{error || "Course not found"}</p>

        <Link to={backPath} className="text-indigo-600">
          Back to courses
        </Link>
      </div>
    );
  }

  return (
    <main className="mx-auto max-w-7xl space-y-8 p-6">
      {/* Back navigation */}
      <Link to={backPath} className="flex items-center gap-2 text-slate-500">
        <ArrowLeft size={18} />
        Back to courses
      </Link>

      {/* Course hero section */}
      <section className="rounded-3xl bg-indigo-950 p-10 text-white">
        <div className="flex items-center gap-4">
          <span className="text-sm text-indigo-200">{course.category}</span>

          {isAdmin && <CourseStatusBadge status={course.status} />}
        </div>

        <h1 className="mt-4 text-4xl font-bold">{course.title}</h1>

        <p className="mt-4 max-w-3xl text-indigo-100">
          {course.shortDescription}
        </p>

        <div className="mt-6 flex flex-wrap gap-6 text-sm">
          <span className="flex items-center gap-2">
            <User size={18} />
            {course.instructor.name}
          </span>

          <span className="flex items-center gap-2">
            <Clock size={18} />
            {course.duration} minutes
          </span>

          <span className="flex items-center gap-2">
            <BookOpen size={18} />
            {course._count.lessons} lessons
          </span>

          <span>{course.level.replaceAll("_", " ")}</span>
        </div>
      </section>

      {/* Course details layout */}
      <div className="grid gap-8 lg:grid-cols-3">
        <section className="space-y-6 lg:col-span-2">
          {/* About course */}
          <div className="rounded-2xl border bg-white p-6">
            <h2 className="text-2xl font-bold">About this course</h2>

            <p className="mt-4 whitespace-pre-wrap leading-relaxed text-slate-600">
              {course.description}
            </p>
          </div>

          {/* Course content */}
          <div className="rounded-2xl border bg-white p-6">
            <h2 className="text-2xl font-bold">Course content</h2>

            <p className="mt-4 text-slate-500">
              {course._count.lessons} lessons available.
            </p>

            {!isAdmin && (
              <p className="mt-2 text-sm text-slate-500">
                Enrollment is required to access course lessons.
              </p>
            )}
          </div>
        </section>

        {/* Course information sidebar */}
        <aside className="h-fit rounded-2xl border bg-white p-5">
          {course.thumbnail ? (
            <img
              src={course.thumbnail}
              alt={course.title}
              className="h-48 w-full rounded-xl object-cover"
            />
          ) : (
            <div className="flex h-48 items-center justify-center rounded-xl bg-indigo-50">
              <BookOpen size={56} className="text-indigo-500" />
            </div>
          )}

          <h3 className="mt-5 text-xl font-bold">Course information</h3>

          <div className="mt-4 space-y-3 text-sm text-slate-600">
            <p>Instructor: {course.instructor.name}</p>
            <p>Duration: {course.duration} minutes</p>
            <p>Lessons: {course._count.lessons}</p>
            <p>Quizzes: {course._count.quizzes}</p>
          </div>

          {/* Admin actions or student enrollment */}
          {isAdmin ? (
            <div className="mt-6 space-y-3">
              {course.status !== "ARCHIVED" && (
                <Link
                  to={`/admin/courses/${course.id}/edit`}
                  className="block rounded-lg bg-indigo-600 px-4 py-3 text-center font-medium text-white transition hover:bg-indigo-700"
                >
                  Edit Course
                </Link>
              )}

              <Link
                to={`/admin/courses/${course.id}/lessons`}
                className="block rounded-lg border border-indigo-600 px-4 py-3 text-center font-medium text-indigo-600 transition hover:bg-indigo-50"
              >
                Manage Lessons
              </Link>

              <Link
                to={`/admin/courses/${course.id}/quizzes`}
                className="inline-block rounded-lg bg-violet-600
             px-4 py-2 font-medium text-white"
              >
                Manage Quizzes
              </Link>
            </div>
          ) : (
            course.status === "PUBLISHED" && (
              <div className="mt-6">
                <EnrollButton courseId={course.id} />
              </div>
            )
          )}
        </aside>
      </div>
    </main>
  );
}
