import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
} from "recharts";

const defaultColors = ["#6366f1", "#22c55e", "#f59e0b", "#94a3b8"];

export default function DistributionChart({
  title,
  data = [],
  colors = defaultColors,
}) {
  const total = data.reduce((sum, item) => sum + item.value, 0);

  return (
    <section
      className="rounded-2xl border border-slate-200
                 bg-white p-5 shadow-sm"
    >
      <h2 className="text-lg font-semibold">{title}</h2>

      {total === 0 ? (
        <div className="flex h-64 items-center justify-center">
          <p className="text-sm text-slate-500">No data available</p>
        </div>
      ) : (
        <div className="mt-4 h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data}
                dataKey="value"
                nameKey="name"
                innerRadius={55}
                outerRadius={85}
                paddingAngle={3}
              >
                {data.map((item, index) => (
                  <Cell key={item.name} fill={colors[index % colors.length]} />
                ))}
              </Pie>

              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>
      )}
    </section>
  );
}
