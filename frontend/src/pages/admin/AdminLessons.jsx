import { useConfirm } from "../../components/ui/ConfirmProvider";
import { ArrowLeft, Plus, BookOpen, Pencil, Trash2 } from "lucide-react";
import LoadingSpinner from "../../components/common/LoadingSpinner";
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

import { getLessons, deleteLesson } from "../../api/lesson.api";

export default function AdminLessons() {
  const { courseId } = useParams();
  const confirm = useConfirm();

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
    if (deletingId !== null) return;
    const confirmed = await confirm(
      "Student completion records for this lesson will also be deleted.",
      { title: "Delete lesson?", label: "Delete lesson", destructive: true },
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
    return <LoadingSpinner message="Loading lessons..." />;
  }

  return (
    <div className="workspace-page space-y-6">
      <Link
        to={`/admin/courses/${courseId}`}
        className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary"
      >
        <ArrowLeft size={16} /> Back to course
      </Link>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-3xl font-bold">Manage Lessons</h1>

        <Link
          to={`/admin/courses/${courseId}/lessons/create`}
          className="inline-flex items-center gap-2 rounded-xl bg-primary px-4 py-2
                     font-medium text-primary-foreground"
        >
          <Plus size={18} /> Add lesson
        </Link>
      </div>

      {error && (
        <p
          role="alert"
          className="rounded-xl bg-destructive/10 p-4 text-destructive"
        >
          {error}
        </p>
      )}

      <div className="overflow-x-auto rounded-2xl border border-border bg-surface shadow-card">
        <table className="w-full min-w-[540px] text-left">
          <thead className="bg-surface-secondary">
            <tr>
              <th className="p-4">Order</th>
              <th className="p-4">Lesson</th>
              <th className="p-4">Actions</th>
            </tr>
          </thead>

          <tbody>
            {lessons.map((lesson) => (
              <tr
                key={lesson.id}
                className="border-t border-border hover:bg-surface-hover transition-colors"
              >
                <td className="p-4">
                  <span className="inline-flex size-9 items-center justify-center rounded-lg bg-primary-soft font-semibold text-primary">
                    {lesson.orderIndex}
                  </span>
                </td>

                <td className="p-4">
                  <p className="flex items-center gap-2 font-medium">
                    <BookOpen
                      size={16}
                      className="inline-flex items-center gap-1 rounded-lg border border-border px-3 py-2 text-sm hover:bg-surface-secondary"
                    />
                    {lesson.title}
                  </p>

                  <p className="text-sm text-muted-foreground">
                    {lesson.description}
                  </p>
                </td>

                <td className="space-x-4 whitespace-nowrap p-4">
                  <Link
                    to={`/admin/courses/${courseId}/lessons/${lesson.id}/edit`}
                    className="inline-flex items-center gap-1 rounded-lg border border-border px-3 py-2 text-sm hover:bg-surface-secondary"
                  >
                    <Pencil size={14} /> Edit
                  </Link>

                  <button
                    disabled={deletingId !== null}
                    onClick={() => handleDelete(lesson.id)}
                    className="inline-flex items-center gap-1 rounded-lg px-3 py-2 text-sm text-destructive hover:bg-destructive-soft disabled:opacity-50"
                  >
                    <Trash2 size={14} />{" "}
                    {deletingId === lesson.id ? "Deleting..." : "Delete"}
                  </button>
                </td>
              </tr>
            ))}

            {lessons.length === 0 && (
              <tr>
                <td
                  colSpan={3}
                  className="p-8 text-center text-muted-foreground"
                >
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
