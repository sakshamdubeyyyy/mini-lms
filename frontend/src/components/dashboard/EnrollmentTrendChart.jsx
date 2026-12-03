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
      className="rounded-2xl border border-slate-200
                 bg-white p-5 shadow-sm"
    >
      <h2 className="text-lg font-semibold">Enrollment Trends</h2>

      <p className="mt-1 text-sm text-slate-500">
        Course enrollments over the last six months
      </p>

      <div className="mt-6 h-72 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data}>
            <CartesianGrid strokeDasharray="3 3" vertical={false} />

            <XAxis dataKey="month" tick={{ fontSize: 11 }} />

            <YAxis allowDecimals={false} />

            <Tooltip />

            <Area
              type="monotone"
              dataKey="enrollments"
              name="Enrollments"
              stroke="#4f46e5"
              strokeWidth={3}
              fill="#c7d2fe"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </section>
  );
}
