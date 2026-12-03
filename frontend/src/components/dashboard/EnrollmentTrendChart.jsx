import { tooltipProps } from "./chartTheme";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";

export default function EnrollmentTrendChart({ data = [] }) {
  return (
    <section
      className="rounded-2xl border border-border
                 bg-surface p-5 shadow-card"
    >
      <h2 className="text-lg font-semibold">Enrollment Trends</h2>

      <p className="mt-1 text-sm text-muted-foreground">
        Course enrollments over the last six months
      </p>

      <div className="mt-6 h-72 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data}>
            <CartesianGrid
              stroke="var(--lms-chart-grid)"
              strokeDasharray="3 3"
              vertical={false}
            />

            <XAxis
              dataKey="month"
              tick={{ fontSize: 11, fill: "var(--lms-muted-foreground)" }}
            />

            <YAxis
              tick={{ fill: "var(--lms-muted-foreground)", fontSize: 11 }}
              allowDecimals={false}
            />

            <Tooltip {...tooltipProps} />

            <Area
              type="monotone"
              dataKey="enrollments"
              name="Enrollments"
              stroke="var(--lms-chart-1)"
              strokeWidth={3}
              fill="var(--lms-primary-soft)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </section>
  );
}
