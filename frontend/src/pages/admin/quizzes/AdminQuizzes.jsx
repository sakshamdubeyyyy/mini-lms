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

  if (loading) return <p className="p-8">Loading...</p>;

  return (
    <div className="mx-auto max-w-6xl space-y-6 p-8">
      <Link to="/admin/courses" className="text-indigo-600">
        Back to courses
      </Link>

      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold">Manage Quizzes</h1>

        <button
          onClick={() => setShowForm(!showForm)}
          className="rounded-lg bg-indigo-600 px-5 py-3
                     text-white"
        >
          {showForm ? "Cancel" : "+ Create Quiz"}
        </button>
      </div>

      {error && (
        <p role="alert" className="text-red-600">
          {error}
        </p>
      )}

      {showForm && <QuizForm onSubmit={handleCreate} loading={saving} />}

      {quizzes.length === 0 && (
        <p className="text-gray-500">No quizzes have been created yet.</p>
      )}

      <div className="grid gap-4 md:grid-cols-2">
        {quizzes.map((quiz) => (
          <article
            key={quiz.id}
            className="space-y-3 rounded-xl border bg-white p-6"
          >
            <h2 className="text-xl font-semibold">{quiz.title}</h2>

            <p className="text-gray-600">{quiz.description}</p>

            <p>Questions: {quiz._count.questions}</p>
            <p>Total marks: {quiz.totalMarks}</p>
            <p>Passing marks: {quiz.passingMarks}</p>
            <p>Attempts: {quiz._count.attempts}</p>

            <div className="flex gap-3">
              <Link
                to={`/admin/quizzes/${quiz.id}`}
                className="rounded-lg bg-indigo-600
                           px-4 py-2 text-white"
              >
                Manage Quiz
              </Link>

              <button
                disabled={quiz._count.attempts > 0}
                onClick={() => handleDelete(quiz.id)}
                className="rounded-lg border border-red-600
                           px-4 py-2 text-red-600
                           disabled:opacity-40"
              >
                Delete
              </button>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
