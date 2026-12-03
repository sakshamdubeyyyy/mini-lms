import EmptyState from "./EmptyState";

export default function RecentEnrollments({ enrollments = [] }) {
  return (
    <section
      className="rounded-2xl border border-slate-200
                 bg-white p-5 shadow-sm"
    >
      <h2 className="mb-5 text-lg font-semibold">Recent Enrollments</h2>

      {!enrollments.length ? (
        <EmptyState
          title="No enrollments yet"
          description="Student enrollments will appear here."
        />
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 text-slate-600">
              <tr>
                <th className="p-3">Student</th>
                <th className="p-3">Course</th>
                <th className="p-3">Status</th>
                <th className="p-3">Enrolled On</th>
              </tr>
            </thead>

            <tbody>
              {enrollments.map((enrollment) => (
                <tr key={enrollment.id} className="border-b border-slate-100">
                  <td className="p-3">
                    <p className="font-medium">{enrollment.user.name}</p>

                    <p className="text-xs text-slate-500">
                      {enrollment.user.email}
                    </p>
                  </td>

                  <td className="p-3">{enrollment.course.title}</td>

                  <td className="p-3">
                    <span
                      className={`rounded-full px-3 py-1
                                 text-xs font-medium ${
                                   enrollment.status === "COMPLETED"
                                     ? "bg-green-100 text-green-700"
                                     : "bg-indigo-100 text-indigo-700"
                                 }`}
                    >
                      {enrollment.status}
                    </span>
                  </td>

                  <td className="p-3 whitespace-nowrap">
                    {new Date(enrollment.enrolledAt).toLocaleDateString(
                      "en-IN",
                    )}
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
