import { motion } from "framer-motion";
import LoadingSpinner from "../../../components/common/LoadingSpinner";
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import QuizForm from "../../../components/quizzes/QuizForm";
import QuestionForm from "../../../components/quizzes/QuestionForm";
import {
  getAdminQuiz,
  updateQuiz,
  addQuestion,
  updateQuestion,
  deleteQuestion,
} from "../../../api/quiz.api";

export default function ManageQuiz() {
  const { quizId } = useParams();

  const [quiz, setQuiz] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const [showQuestionForm, setShowQuestionForm] = useState(false);

  const [editingQuestion, setEditingQuestion] = useState(null);

  const [editingQuiz, setEditingQuiz] = useState(false);

  useEffect(() => {
    let active = true;

    getAdminQuiz(quizId)
      .then((data) => {
        if (active) setQuiz(data);
      })
      .catch((err) => {
        if (active) {
          setError(err.response?.data?.message || "Failed to load quiz");
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [quizId]);

  const refreshQuiz = async () => {
    setQuiz(await getAdminQuiz(quizId));
  };

  const handleSaveQuestion = async (data) => {
    try {
      setSaving(true);
      setError("");

      if (editingQuestion) {
        await updateQuestion(quizId, editingQuestion.id, data);
      } else {
        await addQuestion(quizId, data);
      }

      await refreshQuiz();

      setEditingQuestion(null);
      setShowQuestionForm(false);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to save question");
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteQuestion = async (questionId) => {
    if (!window.confirm("Delete this question?")) return;

    try {
      setError("");

      await deleteQuestion(quizId, questionId);
      await refreshQuiz();
    } catch (err) {
      setError(err.response?.data?.message || "Failed to delete question");
    }
  };

  const handleUpdateQuiz = async (data) => {
    try {
      setSaving(true);
      setError("");

      await updateQuiz(quizId, data);
      await refreshQuiz();

      setEditingQuiz(false);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to update quiz");
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <LoadingSpinner message="Loading..." />;

  if (!quiz) {
    return <p role="alert">{error || "Quiz not found"}</p>;
  }

  const locked = quiz._count.attempts > 0;

  const ready =
    quiz.questions.length > 0 && quiz.totalMarks >= quiz.passingMarks;

  return (
    <div className="mx-auto max-w-5xl space-y-6 p-4 sm:p-6">
      <Link
        to={`/admin/courses/${quiz.courseId}/quizzes`}
        className="text-primary"
      >
        Back to quizzes
      </Link>

      <h1 className="text-3xl font-bold tracking-tight">{quiz.title}</h1>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-border bg-surface p-5 font-semibold shadow-card">
          Questions: {quiz.questions.length}
        </div>

        <div className="rounded-2xl border border-border bg-surface p-5 font-semibold shadow-card">
          Total marks: {quiz.totalMarks}
        </div>

        <div className="rounded-2xl border border-border bg-surface p-5 font-semibold shadow-card">
          Passing marks: {quiz.passingMarks}
        </div>
      </div>

      {!ready && (
        <p className="rounded-lg bg-warning-soft p-4 text-warning">
          Add enough questions to meet the passing marks before students can
          attempt this quiz.
        </p>
      )}

      {locked && (
        <p className="rounded-lg bg-surface-secondary p-4">
          This quiz is read-only because students have already attempted it.
        </p>
      )}

      {error && (
        <p role="alert" className="text-destructive">
          {error}
        </p>
      )}

      {!locked && (
        <div className="flex flex-wrap gap-3">
          <button
            onClick={() => setEditingQuiz(!editingQuiz)}
            className="rounded-xl border border-border hover:bg-surface-hover transition-colors px-4 py-2"
          >
            {editingQuiz ? "Cancel Edit" : "Edit Quiz"}
          </button>

          <button
            onClick={() => {
              setEditingQuestion(null);
              setShowQuestionForm(true);
            }}
            className="rounded-xl bg-primary hover:bg-primary-hover transition-colors
                       px-4 py-2 text-primary-foreground"
          >
            + Add Question
          </button>
        </div>
      )}

      {editingQuiz && !locked && (
        <QuizForm
          key={quiz.id}
          initialData={quiz}
          onSubmit={handleUpdateQuiz}
          loading={saving}
        />
      )}

      {showQuestionForm && !locked && (
        <QuestionForm
          key={editingQuestion?.id ?? "new"}
          initialData={editingQuestion}
          onSubmit={handleSaveQuestion}
          loading={saving}
          onCancel={() => {
            setShowQuestionForm(false);
            setEditingQuestion(null);
          }}
        />
      )}

      {quiz.questions.map((question, index) => (
        <motion.article
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.22 }}
          key={question.id}
          className="space-y-3 rounded-2xl border border-border bg-surface p-6 shadow-card"
        >
          <h2 className="font-semibold">
            {index + 1}. {question.questionText}
          </h2>

          <p className="text-sm text-muted-foreground">
            {question.marks} marks
          </p>

          {question.options.map((option, optionIndex) => (
            <div
              key={optionIndex}
              className={`rounded-lg border border-border p-3 ${
                optionIndex === question.correctOption
                  ? "border-success bg-success-soft"
                  : "border-border border-border"
              }`}
            >
              {"ABCD"[optionIndex]}. {option}
              {optionIndex === question.correctOption && " — Correct answer"}
            </div>
          ))}

          {!locked && (
            <div className="flex gap-4">
              <button
                onClick={() => {
                  setEditingQuestion(question);
                  setShowQuestionForm(true);
                }}
                className="text-primary"
              >
                Edit
              </button>

              <button
                onClick={() => handleDeleteQuestion(question.id)}
                className="text-destructive"
              >
                Delete
              </button>
            </div>
          )}
        </motion.article>
      ))}
    </div>
  );
}
