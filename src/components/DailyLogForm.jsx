import { useEffect, useMemo, useState } from "react";
import CuteButton from "./CuteButton.jsx";
import { getTodayKey } from "../lib/dateUtils.js";

export default function DailyLogForm({
  defaultDate = getTodayKey(),
  existingLog,
  habits,
  logs = [],
  onCancel,
  onSubmit,
  selectedHabitId
}) {
  const [habitId, setHabitId] = useState(selectedHabitId ?? habits[0]?.id ?? "");
  const [date, setDate] = useState(defaultDate);
  const [minutesSpent, setMinutesSpent] = useState(existingLog?.minutes_spent ?? 0);
  const [note, setNote] = useState(existingLog?.note ?? "");
  const [error, setError] = useState("");

  const selectedHabit = useMemo(
    () => habits.find((habit) => habit.id === habitId),
    [habitId, habits]
  );
  const activeLog = useMemo(
    () =>
      logs.find((log) => log.habit_id === habitId && log.log_date === date) ??
      (existingLog?.habit_id === habitId && existingLog?.log_date === date ? existingLog : null),
    [date, existingLog, habitId, logs]
  );

  useEffect(() => {
    setHabitId(selectedHabitId ?? habits[0]?.id ?? "");
  }, [selectedHabitId, habits]);

  useEffect(() => {
    setDate(defaultDate);
    setError("");
  }, [defaultDate]);

  useEffect(() => {
    setMinutesSpent(activeLog?.minutes_spent ?? 0);
    setNote(activeLog?.note ?? "");
    setError("");
  }, [activeLog]);

  function handleSubmit(event) {
    event.preventDefault();

    const minutes = Number(minutesSpent);
    if (!selectedHabit) {
      setError("Choose a habit.");
      return;
    }
    if (!date) {
      setError("Choose a date.");
      return;
    }
    if (Number.isNaN(minutes) || minutes < 0) {
      setError("Minutes cannot be negative.");
      return;
    }

    onSubmit({
      habitId: selectedHabit.id,
      logDate: date,
      minutesSpent: minutes,
      note: note.trim()
    });
  }

  return (
    <form className="space-y-4" onSubmit={handleSubmit}>
      <div className="grid gap-4 sm:grid-cols-3">
        <div className="sm:col-span-1">
          <label className="label" htmlFor="log_date">
            Date
          </label>
          <input
            id="log_date"
            type="date"
            value={date}
            onChange={(event) => setDate(event.target.value)}
            className="input"
          />
        </div>

        <div className="sm:col-span-1">
          <label className="label" htmlFor="habit_id">
            Habit
          </label>
          <select
            id="habit_id"
            value={habitId}
            onChange={(event) => setHabitId(event.target.value)}
            className="input"
            disabled={Boolean(selectedHabitId)}
          >
            {habits.map((habit) => (
              <option key={habit.id} value={habit.id}>
                {habit.habit_name}
              </option>
            ))}
          </select>
        </div>

        <div className="sm:col-span-1">
          <label className="label" htmlFor="minutes_spent">
            Minutes
          </label>
          <input
            id="minutes_spent"
            type="number"
            min="0"
            value={minutesSpent}
            onChange={(event) => setMinutesSpent(event.target.value)}
            className="input"
          />
        </div>
      </div>

      <div>
        <label className="label" htmlFor="log_note">
          Note
        </label>
        <textarea
          id="log_note"
          value={note}
          onChange={(event) => setNote(event.target.value)}
          className="input min-h-24 resize-y"
          placeholder="Optional"
        />
      </div>

      {error ? <p className="alert">{error}</p> : null}

      <div className="flex flex-wrap gap-3">
        <CuteButton type="submit">{activeLog ? "Update log" : "Save log"}</CuteButton>
        {onCancel ? (
          <CuteButton variant="ghost" onClick={onCancel}>
            Cancel
          </CuteButton>
        ) : null}
      </div>
    </form>
  );
}
