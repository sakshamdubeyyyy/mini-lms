import LoadingSpinner from "../../../components/common/LoadingSpinner";
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

import { getQuizAttempts } from "../../../api/quiz.api";

export default function QuizAttempts() {
  const { quizId } = useParams();

  const [attempts, setAttempts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    getQuizAttempts(quizId)
      .then((data) => {
        if (active) setAttempts(data);
      })
      .catch((err) => {
        if (active) {
          setError(err.response?.data?.message || "Failed to load attempts");
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [quizId]);

  if (loading) return <LoadingSpinner message="Loading attempts..." />;

  if (error) return <p role="alert">{error}</p>;

  const bestScore = attempts.length
    ? Math.max(...attempts.map((item) => item.percentage))
    : 0;

  return (
    <div className="mx-auto max-w-5xl space-y-6 p-4 sm:p-6">
      <h1 className="text-3xl font-bold tracking-tight">
        Quiz Attempt History
      </h1>

      <p>{attempts[0]?.quiz.title}</p>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="rounded-xl border border-border p-5">
          <p>Total attempts</p>
          <p className="text-3xl font-bold tracking-tight">{attempts.length}</p>
        </div>

        <div className="rounded-xl border border-border p-5">
          <p>Best score</p>
          <p className="text-3xl font-bold tracking-tight">{bestScore}%</p>
        </div>
      </div>

      {attempts.length === 0 ? (
        <p>You have not attempted this quiz yet.</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left">
            <thead className="bg-surface-secondary">
              <tr>
                <th className="p-4">Attempt</th>
                <th className="p-4">Date</th>
                <th className="p-4">Score</th>
                <th className="p-4">Percentage</th>
                <th className="p-4">Result</th>
                <th className="p-4">Action</th>
              </tr>
            </thead>

            <tbody>
              {attempts.map((attempt, index) => (
                <tr key={attempt.id} className="border-b border-border">
                  <td className="p-4">{attempts.length - index}</td>

                  <td className="p-4">
                    {new Date(attempt.submittedAt).toLocaleString()}
                  </td>

                  <td className="p-4">
                    {attempt.score}/{attempt.totalMarks}
                  </td>

                  <td className="p-4">{attempt.percentage}%</td>

                  <td
                    className={`p-4 font-medium ${
                      attempt.passed ? "text-success" : "text-destructive"
                    }`}
                  >
                    {attempt.passed ? "Passed" : "Failed"}
                  </td>

                  <td className="p-4">
                    <Link
                      to={`/student/quiz-results/${attempt.id}`}
                      className="text-primary"
                    >
                      View Result
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <Link
        to={`/student/quizzes/${quizId}`}
        className="inline-block rounded-xl bg-primary hover:bg-primary-hover transition-colors
                   px-5 py-3 text-primary-foreground"
      >
        Retake Quiz
      </Link>
    </div>
  );
}
