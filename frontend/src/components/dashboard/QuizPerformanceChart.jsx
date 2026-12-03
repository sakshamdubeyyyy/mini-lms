import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";

import EmptyState from "./EmptyState";

export default function QuizPerformanceChart({ data = [] }) {
  return (
    <section
      className="rounded-2xl border border-slate-200
                 bg-white p-5 shadow-sm"
    >
      <h2 className="text-lg font-semibold">Quiz Performance</h2>

      <p className="mt-1 text-sm text-slate-500">Your latest quiz attempts</p>

      {!data.length ? (
        <div className="mt-5">
          <EmptyState
            title="No quiz attempts yet"
            description="Complete a quiz to see your performance."
          />
        </div>
      ) : (
        <div className="mt-6 h-72 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} />

              <XAxis
                dataKey="quiz"
                tick={{ fontSize: 11 }}
                tickFormatter={(value) =>
                  value.length > 15 ? `${value.slice(0, 15)}...` : value
                }
              />

              <YAxis domain={[0, 100]} tickFormatter={(value) => `${value}%`} />

              <Tooltip formatter={(value) => [`${value}%`, "Score"]} />

              <Line
                type="monotone"
                dataKey="score"
                stroke="#6366f1"
                strokeWidth={3}
                dot={{ r: 4 }}
                activeDot={{ r: 7 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      )}
    </section>
  );
}
