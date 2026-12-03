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

  if (loading) return <p className="p-8">Loading results...</p>;

  if (!result) {
    return <p role="alert">{error || "Result not found"}</p>;
  }

  return (
    <div className="mx-auto max-w-5xl space-y-8 p-8">
      <motion.section
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="space-y-5 rounded-2xl border bg-white
                   p-8 text-center"
      >
        <h1 className="text-3xl font-bold">Quiz Results</h1>

        <h2 className="text-xl">{result.quiz.title}</h2>

        <p
          className={`text-2xl font-bold ${
            result.passed ? "text-green-600" : "text-red-600"
          }`}
        >
          {result.passed ? "Congratulations! You passed." : "Keep practicing!"}
        </p>

        <div className="text-5xl font-bold text-indigo-600">
          {result.score}/{result.totalMarks}
        </div>

        <p className="text-xl">{result.percentage}%</p>

        <div className="grid gap-4 sm:grid-cols-3">
          <div className="rounded-xl bg-green-50 p-4">
            <p>Correct answers</p>
            <p className="text-2xl font-bold">{result.correctAnswers}</p>
          </div>

          <div className="rounded-xl bg-red-50 p-4">
            <p>Incorrect answers</p>
            <p className="text-2xl font-bold">
              {result.totalQuestions - result.correctAnswers}
            </p>
          </div>

          <div className="rounded-xl bg-gray-100 p-4">
            <p>Passing marks</p>
            <p className="text-2xl font-bold">{result.quiz.passingMarks}</p>
          </div>
        </div>
      </motion.section>

      <section className="space-y-4">
        <h2 className="text-2xl font-bold">Answer Review</h2>

        {result.answers.map((answer, index) => (
          <article
            key={answer.id}
            className={`space-y-3 rounded-xl border p-6 ${
              answer.isCorrect ? "border-green-300" : "border-red-300"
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

            <p className={answer.isCorrect ? "text-green-600" : "text-red-600"}>
              {answer.isCorrect ? "Correct" : "Incorrect"}
            </p>

            <p>Your answer: {answer.question.options[answer.selectedOption]}</p>

            <p className="text-green-700">
              Correct answer:{" "}
              {answer.question.options[answer.question.correctOption]}
            </p>
          </article>
        ))}
      </section>

      <div className="flex flex-wrap gap-4">
        <Link
          to={`/student/quizzes/${result.quiz.id}`}
          className="rounded-lg bg-indigo-600
                     px-5 py-3 text-white"
        >
          Retake Quiz
        </Link>

        <Link
          to={`/student/quizzes/${result.quiz.id}/attempts`}
          className="rounded-lg border px-5 py-3"
        >
          View Attempts
        </Link>

        <Link to="/student/my-courses" className="rounded-lg border px-5 py-3">
          My Courses
        </Link>
      </div>
    </div>
  );
}
