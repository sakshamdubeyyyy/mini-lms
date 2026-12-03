import { Link } from "react-router-dom";

export default function QuizCard({ quiz }) {
  const latestAttempt = quiz.attempts?.[0];

  return (
    <article className="space-y-4 rounded-xl border bg-white p-6">
      <h3 className="text-xl font-semibold">{quiz.title}</h3>

      <p className="text-gray-600">{quiz.description}</p>

      <div className="space-y-1 text-sm">
        <p>Questions: {quiz._count.questions}</p>
        <p>Total marks: {quiz.totalMarks}</p>
        <p>Passing marks: {quiz.passingMarks}</p>
      </div>

      {latestAttempt && (
        <div className="rounded-lg bg-gray-100 p-3">
          Latest score: {latestAttempt.score}/{latestAttempt.totalMarks}
        </div>
      )}

      <div className="flex flex-wrap gap-3">
        <Link
          to={`/student/quizzes/${quiz.id}`}
          className="rounded-lg bg-indigo-600
                     px-5 py-3 text-white"
        >
          {latestAttempt ? "Retake Quiz" : "Start Quiz"}
        </Link>

        {latestAttempt && (
          <Link
            to={`/student/quizzes/${quiz.id}/attempts`}
            className="rounded-lg border px-5 py-3"
          >
            View Attempts
          </Link>
        )}
      </div>
    </article>
  );
}
