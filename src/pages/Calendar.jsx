import { useEffect, useMemo, useState } from "react";
import CalendarView from "../components/CalendarView.jsx";
import CuteButton from "../components/CuteButton.jsx";
import CuteCard from "../components/CuteCard.jsx";
import StickerBadge from "../components/StickerBadge.jsx";
import { useAuth } from "../context/AuthContext.jsx";
import { formatLongDate, formatMonth, getTodayKey } from "../lib/dateUtils.js";
import { getStickerLevel, STICKERS } from "../lib/stickerLogic.js";
import { listHabits, listLogs } from "../lib/storage.js";

export default function Calendar() {
  const { currentUser } = useAuth();
  const [habits, setHabits] = useState([]);
  const [logs, setLogs] = useState([]);
  const [monthDate, setMonthDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState(getTodayKey());

  useEffect(() => {
    setHabits(listHabits(currentUser.id));
    setLogs(listLogs(currentUser.id));
  }, [currentUser.id]);

  const selectedRows = useMemo(() => {
    const logsForDay = logs.filter((log) => log.log_date === selectedDate);
    return habits.map((habit) => {
      const log = logsForDay.find((item) => item.habit_id === habit.id);
      const sticker = log ? STICKERS[log.sticker_level] : getStickerLevel(0, habit);
      return {
        habit,
        minutes: log?.minutes_spent ?? 0,
        note: log?.note ?? "",
        sticker
      };
    });
  }, [habits, logs, selectedDate]);

  function moveMonth(offset) {
    setMonthDate((current) => new Date(current.getFullYear(), current.getMonth() + offset, 1));
  }

  return (
    <div className="space-y-6">
      <section className="page-header">
        <div>
          <p className="eyebrow">Daily stickers</p>
          <h1 className="page-title">Calendar</h1>
        </div>
        <div className="flex gap-2">
          <CuteButton variant="neutral" onClick={() => moveMonth(-1)}>
            Prev
          </CuteButton>
          <CuteButton variant="neutral" onClick={() => moveMonth(1)}>
            Next
          </CuteButton>
        </div>
      </section>

      <div className="grid gap-5 xl:grid-cols-[1fr_360px]">
        <CuteCard>
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <h2 className="section-title">{formatMonth(monthDate)}</h2>
            <CuteButton variant="ghost" onClick={() => setMonthDate(new Date())}>
              Today
            </CuteButton>
          </div>
          <CalendarView
            logs={logs}
            monthDate={monthDate}
            onSelectDate={setSelectedDate}
            selectedDate={selectedDate}
          />
        </CuteCard>

        <CuteCard>
          <p className="eyebrow">Selected date</p>
          <h2 className="section-title">{formatLongDate(selectedDate)}</h2>
          <div className="mt-5 space-y-3">
            {selectedRows.map((row) => (
              <div
                key={row.habit.id}
                className="rounded-lg border border-ink/10 bg-white/70 p-3"
              >
                <div className="flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <p className="break-words text-sm font-black">{row.habit.habit_name}</p>
                    <p className="text-sm font-semibold text-ink/60">{row.minutes} min</p>
                  </div>
                  <StickerBadge sticker={row.sticker} compact />
                </div>
                {row.note ? <p className="mt-2 text-sm text-ink/60">{row.note}</p> : null}
              </div>
            ))}
          </div>
          {!habits.length ? (
            <p className="mt-5 text-sm font-bold text-ink/60">No habits yet.</p>
          ) : null}
        </CuteCard>
      </div>
    </div>
  );
}

