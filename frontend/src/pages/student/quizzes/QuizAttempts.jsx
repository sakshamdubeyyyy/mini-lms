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

  if (loading) return <p className="p-8">Loading attempts...</p>;

  if (error) return <p role="alert">{error}</p>;

  const bestScore = attempts.length
    ? Math.max(...attempts.map((item) => item.percentage))
    : 0;

  return (
    <div className="mx-auto max-w-5xl space-y-6 p-8">
      <h1 className="text-3xl font-bold">Quiz Attempt History</h1>

      <p>{attempts[0]?.quiz.title}</p>

      <div className="grid grid-cols-2 gap-4">
        <div className="rounded-xl border p-5">
          <p>Total attempts</p>
          <p className="text-3xl font-bold">{attempts.length}</p>
        </div>

        <div className="rounded-xl border p-5">
          <p>Best score</p>
          <p className="text-3xl font-bold">{bestScore}%</p>
        </div>
      </div>

      {attempts.length === 0 ? (
        <p>You have not attempted this quiz yet.</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left">
            <thead className="bg-gray-100">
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
                <tr key={attempt.id} className="border-b">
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
                      attempt.passed ? "text-green-600" : "text-red-600"
                    }`}
                  >
                    {attempt.passed ? "Passed" : "Failed"}
                  </td>

                  <td className="p-4">
                    <Link
                      to={`/student/quiz-results/${attempt.id}`}
                      className="text-indigo-600"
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
        className="inline-block rounded-lg bg-indigo-600
                   px-5 py-3 text-white"
      >
        Retake Quiz
      </Link>
    </div>
  );
}
