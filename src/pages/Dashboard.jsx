import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import CuteButton from "../components/CuteButton.jsx";
import CuteCard from "../components/CuteCard.jsx";
import DailyLogForm from "../components/DailyLogForm.jsx";
import HabitCard from "../components/HabitCard.jsx";
import StickerBadge from "../components/StickerBadge.jsx";
import { useAuth } from "../context/AuthContext.jsx";
import { formatLongDate, getTodayKey } from "../lib/dateUtils.js";
import { getDominantSticker, getStickerLevel } from "../lib/stickerLogic.js";
import { listHabits, listLogs, upsertHabitLog } from "../lib/storage.js";

export default function Dashboard() {
  const { currentUser } = useAuth();
  const [habits, setHabits] = useState([]);
  const [logs, setLogs] = useState([]);
  const [selectedHabit, setSelectedHabit] = useState(null);
  const todayKey = getTodayKey();

  function refreshData() {
    setHabits(listHabits(currentUser.id));
    setLogs(listLogs(currentUser.id));
  }

  useEffect(() => {
    refreshData();
  }, [currentUser.id]);

  const todayLogs = useMemo(
    () => logs.filter((log) => log.log_date === todayKey),
    [logs, todayKey]
  );
  const dominantSticker = getDominantSticker(todayLogs);
  const totalMinutes = todayLogs.reduce((total, log) => total + log.minutes_spent, 0);
  const completedCount = todayLogs.filter((log) => log.completed).length;
  const existingLog = selectedHabit
    ? todayLogs.find((log) => log.habit_id === selectedHabit.id)
    : null;

  function handleLogSubmit(values) {
    const habit = habits.find((item) => item.id === values.habitId);
    const sticker = getStickerLevel(values.minutesSpent, habit);

    upsertHabitLog(currentUser.id, {
      habit_id: habit.id,
      log_date: values.logDate,
      minutes_spent: values.minutesSpent,
      completed: values.minutesSpent >= habit.daily_goal_minutes,
      sticker_level: sticker.level,
      sticker_emoji: sticker.emoji,
      note: values.note
    });

    refreshData();
    setSelectedHabit(null);
  }

  return (
    <div className="space-y-6">
      <section className="page-header">
        <div>
          <p className="eyebrow">{formatLongDate(todayKey)}</p>
          <h1 className="page-title">Today&apos;s habits</h1>
        </div>
        {dominantSticker ? <StickerBadge sticker={dominantSticker} /> : null}
      </section>

      <div className="grid gap-4 md:grid-cols-3">
        <CuteCard>
          <p className="stat-label">Total minutes</p>
          <p className="stat-value">{totalMinutes}</p>
        </CuteCard>
        <CuteCard>
          <p className="stat-label">Completed</p>
          <p className="stat-value">
            {completedCount}/{habits.length}
          </p>
        </CuteCard>
        <CuteCard>
          <p className="stat-label">Today&apos;s status</p>
          <p className="mt-2 text-lg font-black text-ink">
            {dominantSticker ? dominantSticker.message : "Ready when you are."}
          </p>
        </CuteCard>
      </div>

      {selectedHabit ? (
        <CuteCard>
          <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
            <div>
              <p className="eyebrow">Daily log</p>
              <h2 className="section-title">{selectedHabit.habit_name}</h2>
            </div>
            <CuteButton variant="ghost" onClick={() => setSelectedHabit(null)}>
              Close
            </CuteButton>
          </div>
          <DailyLogForm
            defaultDate={todayKey}
            existingLog={existingLog}
            habits={habits}
            logs={logs}
            onCancel={() => setSelectedHabit(null)}
            onSubmit={handleLogSubmit}
            selectedHabitId={selectedHabit.id}
          />
        </CuteCard>
      ) : null}

      {habits.length ? (
        <section>
          <div className="mb-4 flex items-center justify-between gap-3">
            <h2 className="section-title">Habit cards</h2>
            <Link className="text-sm font-black text-berry hover:underline" to="/habits">
              Manage habits
            </Link>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {habits.map((habit) => (
              <HabitCard
                key={habit.id}
                habit={habit}
                todayLog={todayLogs.find((log) => log.habit_id === habit.id)}
                onLogClick={setSelectedHabit}
              />
            ))}
          </div>
        </section>
      ) : (
        <CuteCard className="text-center">
          <p className="mx-auto max-w-md text-lg font-black text-ink">
            Add your first habit to start earning daily stickers.
          </p>
          <Link to="/habits">
            <CuteButton className="mt-5">Add a habit</CuteButton>
          </Link>
        </CuteCard>
      )}
    </div>
  );
}
