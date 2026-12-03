import LoadingSpinner from "../../components/common/LoadingSpinner";
import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import LessonForm from "../../components/lessons/LessonForm";
import { createLesson, getLessons } from "../../api/lesson.api";

export default function CreateLesson() {
  const { courseId } = useParams();
  const navigate = useNavigate();

  const [submitting, setSubmitting] = useState(false);
  const [nextOrder, setNextOrder] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    getLessons(courseId)
      .then((lessons) => {
        const maxOrder = Math.max(
          0,
          ...lessons.map((lesson) => lesson.orderIndex),
        );

        if (active) setNextOrder(maxOrder + 1);
      })
      .catch((error) => {
        if (active) {
          setError(
            error.response?.data?.message || "Unable to load course lessons",
          );
        }
      });

    return () => {
      active = false;
    };
  }, [courseId]);

  const handleSubmit = async (data) => {
    try {
      setSubmitting(true);
      setError("");

      await createLesson(courseId, data);

      navigate(`/admin/courses/${courseId}/lessons`);
    } catch (error) {
      setError(error.response?.data?.message || "Unable to create lesson");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="mx-auto max-w-3xl space-y-6 p-4 sm:p-6">
      <Link to={`/admin/courses/${courseId}/lessons`} className="text-primary">
        Back to Lessons
      </Link>

      <h1 className="text-3xl font-bold">Create Lesson</h1>

      {error && (
        <p
          role="alert"
          className="rounded-xl bg-destructive/10 p-4 text-destructive"
        >
          {error}
        </p>
      )}

      {nextOrder !== null ? (
        <LessonForm
          initialValues={{ orderIndex: nextOrder }}
          onSubmit={handleSubmit}
          submitting={submitting}
        />
      ) : !error ? (
        <LoadingSpinner message="Preparing lesson form..." />
      ) : null}
    </div>
  );
}
