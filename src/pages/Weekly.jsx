import { useEffect, useMemo, useState } from "react";
import CuteButton from "../components/CuteButton.jsx";
import CuteCard from "../components/CuteCard.jsx";
import WeeklyChart from "../components/WeeklyChart.jsx";
import WeeklySummaryTable from "../components/WeeklySummaryTable.jsx";
import { useAuth } from "../context/AuthContext.jsx";
import { addDays, formatLongDate, getWeekDays, toDateKey } from "../lib/dateUtils.js";
import { getDominantSticker } from "../lib/stickerLogic.js";
import { listHabits, listLogs } from "../lib/storage.js";

const weekdayNames = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

export default function Weekly() {
  const { currentUser } = useAuth();
  const [habits, setHabits] = useState([]);
  const [logs, setLogs] = useState([]);
  const [weekAnchor, setWeekAnchor] = useState(new Date());

  useEffect(() => {
    setHabits(listHabits(currentUser.id));
    setLogs(listLogs(currentUser.id));
  }, [currentUser.id]);

  const summary = useMemo(() => {
    const weekDays = getWeekDays(weekAnchor);
    const weekKeys = weekDays.map(toDateKey);
    const logsThisWeek = logs.filter((log) => weekKeys.includes(log.log_date));
    const rows = habits.map((habit) => {
      const dayMinutes = weekKeys.map((dateKey) => {
        const log = logsThisWeek.find(
          (item) => item.habit_id === habit.id && item.log_date === dateKey
        );
        return log?.minutes_spent ?? 0;
      });
      return {
        habit,
        dayMinutes,
        total: dayMinutes.reduce((sum, minutes) => sum + minutes, 0)
      };
    });

    const dailyRows = weekKeys.map((dateKey, index) => {
      const point = { day: weekdayNames[index] };
      rows.forEach((row) => {
        point[row.habit.id] = row.dayMinutes[index];
      });
      return point;
    });

    const stickerCounts = weekKeys.reduce(
      (counts, dateKey) => {
        const dominantSticker = getDominantSticker(
          logsThisWeek.filter((log) => log.log_date === dateKey)
        );
        if (dominantSticker) {
          counts[dominantSticker.level] += 1;
        }
        return counts;
      },
      { 1: 0, 2: 0, 3: 0 }
    );

    const totalMinutes = rows.reduce((sum, row) => sum + row.total, 0);
    const bestHabit = rows.reduce(
      (best, row) => (row.total > best.total ? row : best),
      { habit: null, total: 0 }
    );

    return {
      bestHabit,
      dailyRows,
      rows,
      stickerCounts,
      totalMinutes,
      weekDays
    };
  }, [habits, logs, weekAnchor]);

  function moveWeek(offset) {
    setWeekAnchor((current) => addDays(current, offset * 7));
  }

  return (
    <div className="space-y-6">
      <section className="page-header">
        <div>
          <p className="eyebrow">
            {formatLongDate(summary.weekDays[0])} - {formatLongDate(summary.weekDays[6])}
          </p>
          <h1 className="page-title">Weekly summary</h1>
        </div>
        <div className="flex gap-2">
          <CuteButton variant="neutral" onClick={() => moveWeek(-1)}>
            Prev
          </CuteButton>
          <CuteButton variant="neutral" onClick={() => moveWeek(1)}>
            Next
          </CuteButton>
        </div>
      </section>

      <div className="grid gap-4 md:grid-cols-4">
        <CuteCard>
          <p className="stat-label">Total minutes</p>
          <p className="stat-value">{summary.totalMinutes}</p>
        </CuteCard>
        <CuteCard>
          <p className="stat-label">Best habit</p>
          <p className="mt-2 text-lg font-black text-ink">
            {summary.bestHabit.habit ? summary.bestHabit.habit.habit_name : "None yet"}
          </p>
        </CuteCard>
        <CuteCard>
          <p className="stat-label">Sticker days</p>
          <p className="mt-2 text-lg font-black text-ink">
            😡 {summary.stickerCounts[1]} · 😐 {summary.stickerCounts[2]} · 😊{" "}
            {summary.stickerCounts[3]}
          </p>
        </CuteCard>
        <CuteCard>
          <p className="stat-label">Logged habits</p>
          <p className="stat-value">{habits.length}</p>
        </CuteCard>
      </div>

      {habits.length ? (
        <>
          <CuteCard>
            <h2 className="section-title">Time by habit</h2>
            <div className="mt-4">
              <WeeklySummaryTable rows={summary.rows} weekDays={summary.weekDays} />
            </div>
          </CuteCard>

          <WeeklyChart
            dailyRows={summary.dailyRows}
            stickerCounts={summary.stickerCounts}
            weeklyRows={summary.rows}
          />
        </>
      ) : (
        <CuteCard>
          <p className="text-sm font-bold text-ink/65">No habits yet.</p>
        </CuteCard>
      )}
    </div>
  );
}
