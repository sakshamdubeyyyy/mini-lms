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
      className="rounded-2xl border border-slate-200
                 bg-white p-5 shadow-sm"
    >
      <h2 className="text-lg font-semibold">Popular Courses</h2>

      <p className="mt-1 text-sm text-slate-500">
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
              <CartesianGrid strokeDasharray="3 3" />

              <XAxis type="number" allowDecimals={false} />

              <YAxis
                type="category"
                dataKey="course"
                width={100}
                tick={{ fontSize: 11 }}
                tickFormatter={(value) =>
                  value.length > 15 ? `${value.slice(0, 15)}...` : value
                }
              />

              <Tooltip />

              <Bar
                dataKey="enrollments"
                name="Enrollments"
                fill="#6366f1"
                radius={[0, 6, 6, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      )}
    </section>
  );
}
