import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis
} from "recharts";
import { getHabitColor } from "../lib/habitColors.js";

const stickerSlices = [
  { key: 1, name: "Red", fill: "#fb7185" },
  { key: 2, name: "Neutral", fill: "#a8a29e" },
  { key: 3, name: "Happy", fill: "#34d399" }
];

export default function WeeklyChart({ dailyRows, stickerCounts, weeklyRows }) {
  const barData = weeklyRows.map((row) => ({
    name: row.habit.habit_name,
    total: row.total,
    fill: getHabitColor(row.habit.color).swatch
  }));

  const pieData = stickerSlices
    .map((slice) => ({
      name: slice.name,
      value: stickerCounts[slice.key],
      fill: slice.fill
    }))
    .filter((slice) => slice.value > 0);

  return (
    <div className="grid gap-4 xl:grid-cols-[1fr_1fr_320px]">
      <div className="rounded-lg bg-white/75 p-4 ring-1 ring-ink/5">
        <h3 className="section-subtitle">Weekly minutes</h3>
        <div className="h-72">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={barData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#eadfd3" />
              <XAxis dataKey="name" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 12 }} />
              <Tooltip />
              <Bar dataKey="total" radius={[8, 8, 0, 0]}>
                {barData.map((entry) => (
                  <Cell key={entry.name} fill={entry.fill} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="rounded-lg bg-white/75 p-4 ring-1 ring-ink/5">
        <h3 className="section-subtitle">Daily minutes</h3>
        <div className="h-72">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={dailyRows}>
              <CartesianGrid strokeDasharray="3 3" stroke="#eadfd3" />
              <XAxis dataKey="day" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 12 }} />
              <Tooltip />
              <Legend />
              {weeklyRows.map((row) => (
                <Line
                  key={row.habit.id}
                  type="monotone"
                  dataKey={row.habit.id}
                  name={row.habit.habit_name}
                  stroke={getHabitColor(row.habit.color).swatch}
                  strokeWidth={3}
                  dot={{ r: 3 }}
                />
              ))}
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="rounded-lg bg-white/75 p-4 ring-1 ring-ink/5">
        <h3 className="section-subtitle">Sticker days</h3>
        <div className="h-72">
          {pieData.length ? (
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Tooltip />
                <Pie
                  data={pieData}
                  dataKey="value"
                  nameKey="name"
                  innerRadius={54}
                  outerRadius={94}
                  paddingAngle={4}
                >
                  {pieData.map((entry) => (
                    <Cell key={entry.name} fill={entry.fill} />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
          ) : (
            <div className="flex h-full items-center justify-center text-center text-sm font-bold text-ink/55">
              No sticker days yet
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
