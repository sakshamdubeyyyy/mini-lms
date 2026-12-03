import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

import { getLessons, deleteLesson } from "../../api/lesson.api";

export default function AdminLessons() {
  const { courseId } = useParams();

  const [lessons, setLessons] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [deletingId, setDeletingId] = useState(null);

  useEffect(() => {
    let active = true;

    setLoading(true);
    setError("");

    getLessons(courseId)
      .then((data) => {
        if (active) setLessons(data);
      })
      .catch((error) => {
        if (active) {
          setError(error.response?.data?.message || "Unable to load lessons");
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [courseId]);

  const handleDelete = async (lessonId) => {
    const confirmed = window.confirm(
      "Delete this lesson? Student completion records for this lesson will also be deleted.",
    );

    if (!confirmed) return;

    try {
      setDeletingId(lessonId);
      setError("");

      await deleteLesson(courseId, lessonId);

      setLessons((previous) =>
        previous.filter((lesson) => lesson.id !== lessonId),
      );
    } catch (error) {
      setError(error.response?.data?.message || "Unable to delete lesson");
    } finally {
      setDeletingId(null);
    }
  };

  if (loading) {
    return <p className="p-6">Loading lessons...</p>;
  }

  return (
    <div className="space-y-6 p-6">
      <Link
        to={`/admin/courses/${courseId}`}
        className="text-sm text-indigo-600"
      >
        Back to Course
      </Link>

      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold">Manage Lessons</h1>

        <Link
          to={`/admin/courses/${courseId}/lessons/create`}
          className="rounded-lg bg-indigo-600 px-4 py-2
                     font-medium text-white"
        >
          + Add Lesson
        </Link>
      </div>

      {error && <p className="text-red-600">{error}</p>}

      <div className="overflow-x-auto rounded-xl border">
        <table className="w-full text-left">
          <thead className="bg-gray-50">
            <tr>
              <th className="p-4">Order</th>
              <th className="p-4">Lesson</th>
              <th className="p-4">Actions</th>
            </tr>
          </thead>

          <tbody>
            {lessons.map((lesson) => (
              <tr key={lesson.id} className="border-t">
                <td className="p-4">{lesson.orderIndex}</td>

                <td className="p-4">
                  <p className="font-medium">{lesson.title}</p>

                  <p className="text-sm text-gray-500">{lesson.description}</p>
                </td>

                <td className="space-x-4 whitespace-nowrap p-4">
                  <Link
                    to={`/admin/courses/${courseId}/lessons/${lesson.id}/edit`}
                    className="text-indigo-600"
                  >
                    Edit
                  </Link>

                  <button
                    disabled={deletingId !== null}
                    onClick={() => handleDelete(lesson.id)}
                    className="text-red-600 disabled:opacity-50"
                  >
                    {deletingId === lesson.id ? "Deleting..." : "Delete"}
                  </button>
                </td>
              </tr>
            ))}

            {lessons.length === 0 && (
              <tr>
                <td colSpan={3} className="p-8 text-center text-gray-500">
                  No lessons found. Create your first lesson.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
