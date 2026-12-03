import { tooltipProps } from "./chartTheme";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";

import EmptyState from "./EmptyState";

export default function PopularCoursesChart({ data = [] }) {
  return (
    <section
      className="rounded-2xl border border-border
                 bg-surface p-5 shadow-card"
    >
      <h2 className="text-lg font-semibold">Popular Courses</h2>

      <p className="mt-1 text-sm text-muted-foreground">
        Top five courses by enrollment count
      </p>

      {!data.length ? (
        <div className="mt-5">
          <EmptyState
            title="No courses available"
            description="Create courses to view enrollment statistics."
          />
        </div>
      ) : (
        <div className="mt-6 h-72 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={data} layout="vertical">
              <CartesianGrid
                stroke="var(--lms-chart-grid)"
                strokeDasharray="3 3"
              />

              <XAxis
                tick={{ fill: "var(--lms-muted-foreground)", fontSize: 11 }}
                type="number"
                allowDecimals={false}
              />

              <YAxis
                type="category"
                dataKey="course"
                width={100}
                tick={{ fontSize: 11, fill: "var(--lms-muted-foreground)" }}
                tickFormatter={(value) =>
                  value.length > 15 ? `${value.slice(0, 15)}...` : value
                }
              />

              <Tooltip {...tooltipProps} />

              <Bar
                dataKey="enrollments"
                name="Enrollments"
                fill="var(--lms-chart-1)"
                radius={[0, 6, 6, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      )}
    </section>
  );
}
