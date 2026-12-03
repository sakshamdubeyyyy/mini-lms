import { tooltipProps } from "./chartTheme";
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
      className="rounded-2xl border border-border
                 bg-surface p-5 shadow-card"
    >
      <h2 className="text-lg font-semibold">Quiz Performance</h2>

      <p className="mt-1 text-sm text-muted-foreground">
        Your latest quiz attempts
      </p>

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
              <CartesianGrid
                stroke="var(--lms-chart-grid)"
                strokeDasharray="3 3"
                vertical={false}
              />

              <XAxis
                dataKey="quiz"
                tick={{ fontSize: 11, fill: "var(--lms-muted-foreground)" }}
                tickFormatter={(value) =>
                  value.length > 15 ? `${value.slice(0, 15)}...` : value
                }
              />

              <YAxis
                tick={{ fill: "var(--lms-muted-foreground)", fontSize: 11 }}
                domain={[0, 100]}
                tickFormatter={(value) => `${value}%`}
              />

              <Tooltip
                {...tooltipProps}
                formatter={(value) => [`${value}%`, "Score"]}
              />

              <Line
                type="monotone"
                dataKey="score"
                stroke="var(--lms-chart-1)"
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
