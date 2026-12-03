import LoadingSpinner from "../../../components/common/LoadingSpinner";
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import { getAttemptResult } from "../../../api/quiz.api";

export default function QuizResult() {
  const { attemptId } = useParams();

  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    getAttemptResult(attemptId)
      .then((data) => {
        if (active) setResult(data);
      })
      .catch((err) => {
        if (active) {
          setError(err.response?.data?.message || "Failed to load results");
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [attemptId]);

  if (loading) return <LoadingSpinner message="Loading results..." />;

  if (!result) {
    return <p role="alert">{error || "Result not found"}</p>;
  }

  return (
    <div className="mx-auto max-w-5xl space-y-8 p-4 sm:p-6">
      <motion.section
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="space-y-5 rounded-2xl border border-border bg-surface
                   p-8 text-center"
      >
        <h1 className="text-3xl font-bold tracking-tight">Quiz Results</h1>

        <h2 className="text-xl">{result.quiz.title}</h2>

        <p
          className={`text-2xl font-bold ${
            result.passed ? "text-success" : "text-destructive"
          }`}
        >
          {result.passed ? "Congratulations! You passed." : "Keep practicing!"}
        </p>

        <div className="mx-auto flex h-40 w-40 flex-col items-center justify-center rounded-full border-8 border-primary/20 bg-primary-soft text-4xl font-bold text-primary">
          {result.score}/{result.totalMarks}
        </div>

        <p className="text-xl">{result.percentage}%</p>

        <div className="grid gap-4 sm:grid-cols-3">
          <div className="rounded-xl bg-success-soft p-4">
            <p>Correct answers</p>
            <p className="text-2xl font-bold">{result.correctAnswers}</p>
          </div>

          <div className="rounded-xl bg-destructive-soft p-4">
            <p>Incorrect answers</p>
            <p className="text-2xl font-bold">
              {Math.max(0, result.totalQuestions - result.correctAnswers)}
            </p>
          </div>

          <div className="rounded-xl bg-surface-secondary p-4">
            <p>Passing marks</p>
            <p className="text-2xl font-bold">{result.quiz.passingMarks}</p>
          </div>
        </div>
      </motion.section>

      <section className="space-y-4">
        <h2 className="text-2xl font-bold">Answer Review</h2>

        {result.answers.map((answer, index) => (
          <motion.article
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.22 }}
            key={answer.id}
            className={`space-y-3 rounded-xl border border-border p-6 ${
              answer.isCorrect ? "border-success/30" : "border-destructive/30"
            }`}
          >
            <div className="flex justify-between gap-4">
              <h3 className="font-semibold">
                {index + 1}. {answer.question.questionText}
              </h3>

              <span>
                {answer.marksAwarded}/{answer.question.marks}
              </span>
            </div>

            <p
              className={answer.isCorrect ? "text-success" : "text-destructive"}
            >
              {answer.isCorrect ? "Correct" : "Incorrect"}
            </p>

            <p>Your answer: {answer.question.options[answer.selectedOption]}</p>

            <p className="text-success">
              Correct answer:{" "}
              {answer.question.options[answer.question.correctOption]}
            </p>
          </motion.article>
        ))}
      </section>

      <div className="flex flex-wrap gap-4">
        <Link
          to={`/student/quizzes/${result.quiz.id}`}
          className="rounded-xl bg-primary hover:bg-primary-hover transition-colors
                     px-5 py-3 text-primary-foreground"
        >
          Retake Quiz
        </Link>

        <Link
          to={`/student/quizzes/${result.quiz.id}/attempts`}
          className="rounded-xl border border-border hover:bg-surface-hover transition-colors px-5 py-3"
        >
          View Attempts
        </Link>

        <Link
          to="/student/my-courses"
          className="rounded-xl border border-border hover:bg-surface-hover transition-colors px-5 py-3"
        >
          My Courses
        </Link>
      </div>
    </div>
  );
}
