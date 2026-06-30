import { toDateKey } from "../lib/dateUtils.js";

const weekdayLabels = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

export default function WeeklySummaryTable({ rows, weekDays }) {
  return (
    <div className="overflow-x-auto">
      <table className="min-w-[760px] w-full border-separate border-spacing-0 text-sm">
        <thead>
          <tr>
            <th className="table-head text-left">Habit</th>
            {weekDays.map((day, index) => (
              <th key={toDateKey(day)} className="table-head text-right">
                {weekdayLabels[index]}
              </th>
            ))}
            <th className="table-head text-right">Weekly Total</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.habit.id}>
              <td className="table-cell font-black">{row.habit.habit_name}</td>
              {row.dayMinutes.map((minutes, index) => (
                <td key={`${row.habit.id}-${index}`} className="table-cell text-right">
                  {minutes}
                </td>
              ))}
              <td className="table-cell text-right font-black">{row.total} min</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

