import LoadingSpinner from "../../components/common/LoadingSpinner";
import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import LessonForm from "../../components/lessons/LessonForm";
import { getLessonById, updateLesson } from "../../api/lesson.api";

export default function EditLesson() {
  const { courseId, lessonId } = useParams();
  const navigate = useNavigate();

  const [lesson, setLesson] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    setLoading(true);
    setError("");

    getLessonById(courseId, lessonId)
      .then((data) => {
        if (active) setLesson(data);
      })
      .catch((error) => {
        if (active) {
          setError(error.response?.data?.message || "Unable to load lesson");
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [courseId, lessonId]);

  const handleSubmit = async (data) => {
    try {
      setSubmitting(true);
      setError("");

      await updateLesson(courseId, lessonId, data);

      navigate(`/admin/courses/${courseId}/lessons`);
    } catch (error) {
      setError(error.response?.data?.message || "Unable to update lesson");
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return <LoadingSpinner message="Loading lesson..." />;
  }

  return (
    <div className="mx-auto max-w-3xl space-y-6 p-4 sm:p-6">
      <Link to={`/admin/courses/${courseId}/lessons`} className="text-primary">
        Back to Lessons
      </Link>

      <h1 className="text-3xl font-bold">Edit Lesson</h1>

      {error && (
        <p
          role="alert"
          className="rounded-xl bg-destructive/10 p-4 text-destructive"
        >
          {error}
        </p>
      )}

      {lesson && (
        <LessonForm
          key={lesson.id}
          initialValues={lesson}
          onSubmit={handleSubmit}
          submitting={submitting}
          submitLabel="Update Lesson"
        />
      )}
    </div>
  );
}
