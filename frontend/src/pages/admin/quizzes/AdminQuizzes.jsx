import { motion } from "framer-motion";
import LoadingSpinner from "../../../components/common/LoadingSpinner";
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import QuizForm from "../../../components/quizzes/QuizForm";
import {
  createQuiz,
  getAdminCourseQuizzes,
  deleteQuiz,
} from "../../../api/quiz.api";

export default function AdminQuizzes() {
  const { courseId } = useParams();

  const [quizzes, setQuizzes] = useState([]);
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    getAdminCourseQuizzes(courseId)
      .then((data) => {
        if (active) setQuizzes(data);
      })
      .catch((err) => {
        if (active) {
          setError(err.response?.data?.message || "Failed to load quizzes");
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [courseId]);

  const handleCreate = async (data) => {
    try {
      setSaving(true);
      setError("");

      await createQuiz(courseId, data);

      setQuizzes(await getAdminCourseQuizzes(courseId));

      setShowForm(false);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to create quiz");
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (quizId) => {
    if (!window.confirm("Delete this quiz?")) return;

    try {
      setError("");

      await deleteQuiz(quizId);

      setQuizzes((previous) => previous.filter((quiz) => quiz.id !== quizId));
    } catch (err) {
      setError(err.response?.data?.message || "Failed to delete quiz");
    }
  };

  if (loading) return <LoadingSpinner message="Loading..." />;

  return (
    <div className="mx-auto max-w-6xl space-y-6 p-4 sm:p-6">
      <Link to={`/admin/courses/${courseId}`} className="text-primary">
        Back to course
      </Link>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-3xl font-bold tracking-tight">Manage Quizzes</h1>

        <button
          onClick={() => setShowForm(!showForm)}
          className="rounded-xl bg-primary hover:bg-primary-hover transition-colors px-5 py-3
                     text-primary-foreground"
        >
          {showForm ? "Cancel" : "+ Create Quiz"}
        </button>
      </div>

      {error && (
        <p role="alert" className="text-destructive">
          {error}
        </p>
      )}

      {showForm && <QuizForm onSubmit={handleCreate} loading={saving} />}

      {quizzes.length === 0 && (
        <p className="text-muted-foreground">
          No quizzes have been created yet.
        </p>
      )}

      <div className="grid gap-4 md:grid-cols-2">
        {quizzes.map((quiz) => (
          <motion.article
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.22 }}
            key={quiz.id}
            className="space-y-3 rounded-2xl border border-border bg-surface p-5 shadow-card sm:p-6"
          >
            <h2 className="text-xl font-semibold">{quiz.title}</h2>

            <p className="text-muted-foreground">{quiz.description}</p>

            <p>Questions: {quiz._count.questions}</p>
            <p>Total marks: {quiz.totalMarks}</p>
            <p>Passing marks: {quiz.passingMarks}</p>
            <p>Attempts: {quiz._count.attempts}</p>

            <div className="flex flex-wrap gap-3">
              <Link
                to={`/admin/quizzes/${quiz.id}`}
                className="rounded-xl bg-primary hover:bg-primary-hover transition-colors
                           px-4 py-2 text-primary-foreground"
              >
                Manage Quiz
              </Link>

              <button
                disabled={quiz._count.attempts > 0 || saving}
                onClick={() => handleDelete(quiz.id)}
                className="rounded-lg border border-destructive
                           px-4 py-2 text-destructive
                           disabled:opacity-40"
              >
                Delete
              </button>
            </div>
          </motion.article>
        ))}
      </div>
    </div>
  );
}
