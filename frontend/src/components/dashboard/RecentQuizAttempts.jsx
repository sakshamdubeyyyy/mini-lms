import EmptyState from "./EmptyState";

export default function RecentQuizAttempts({ attempts = [] }) {
  return (
    <section
      className="rounded-2xl border border-slate-200
                 bg-white p-5 shadow-sm"
    >
      <h2 className="mb-5 text-lg font-semibold">Recent Quiz Attempts</h2>

      {!attempts.length ? (
        <EmptyState
          title="No quiz attempts"
          description="Your quiz results will appear here."
        />
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 text-slate-600">
              <tr>
                <th className="p-3">Quiz</th>
                <th className="p-3">Course</th>
                <th className="p-3">Score</th>
                <th className="p-3">Percentage</th>
                <th className="p-3">Submitted</th>
              </tr>
            </thead>

            <tbody>
              {attempts.map((attempt) => (
                <tr key={attempt.id} className="border-b border-slate-100">
                  <td className="p-3 font-medium">{attempt.quizTitle}</td>

                  <td className="p-3">{attempt.courseTitle}</td>

                  <td className="p-3">
                    {attempt.score}/{attempt.totalMarks}
                  </td>

                  <td className="p-3">
                    <span
                      className={`rounded-full px-3 py-1
                                 text-xs font-medium ${
                                   attempt.percentage >= 80
                                     ? "bg-green-100 text-green-700"
                                     : attempt.percentage >= 50
                                       ? "bg-amber-100 text-amber-700"
                                       : "bg-red-100 text-red-700"
                                 }`}
                    >
                      {attempt.percentage}%
                    </span>
                  </td>

                  <td className="p-3 whitespace-nowrap">
                    {new Date(attempt.submittedAt).toLocaleDateString("en-IN")}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
