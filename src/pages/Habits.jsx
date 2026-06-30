import { useEffect, useState } from "react";
import CuteButton from "../components/CuteButton.jsx";
import CuteCard from "../components/CuteCard.jsx";
import HabitForm from "../components/HabitForm.jsx";
import { useAuth } from "../context/AuthContext.jsx";
import { getHabitColor } from "../lib/habitColors.js";
import { deleteHabit, listHabits, saveHabit } from "../lib/storage.js";

export default function Habits() {
  const { currentUser } = useAuth();
  const [habits, setHabits] = useState([]);
  const [editingHabit, setEditingHabit] = useState(null);

  function refreshHabits() {
    setHabits(listHabits(currentUser.id));
  }

  useEffect(() => {
    refreshHabits();
  }, [currentUser.id]);

  function handleSave(payload) {
    saveHabit(currentUser.id, payload);
    refreshHabits();
    setEditingHabit(null);
  }

  function handleDelete(habit) {
    const confirmed = window.confirm(`Delete "${habit.habit_name}" and its logs?`);
    if (!confirmed) {
      return;
    }
    deleteHabit(currentUser.id, habit.id);
    refreshHabits();
    if (editingHabit?.id === habit.id) {
      setEditingHabit(null);
    }
  }

  return (
    <div className="space-y-6">
      <section className="page-header">
        <div>
          <p className="eyebrow">Goals and thresholds</p>
          <h1 className="page-title">Habits</h1>
        </div>
      </section>

      <div className="grid gap-5 lg:grid-cols-[minmax(0,420px)_1fr]">
        <CuteCard>
          <h2 className="section-title">{editingHabit ? "Edit habit" : "New habit"}</h2>
          <p className="mt-1 text-sm font-semibold text-ink/60">
            Set the minutes that trigger each sticker.
          </p>
          <div className="mt-5">
            <HabitForm
              initialHabit={editingHabit}
              onCancel={() => setEditingHabit(null)}
              onSave={handleSave}
            />
          </div>
        </CuteCard>

        <section>
          <h2 className="section-title">All habits</h2>
          <div className="mt-4 grid gap-4 md:grid-cols-2">
            {habits.map((habit) => {
              const color = getHabitColor(habit.color);
              return (
                <CuteCard
                  key={habit.id}
                  className="border-l-4"
                  style={{ borderLeftColor: color.swatch }}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h3 className="break-words text-lg font-black">{habit.habit_name}</h3>
                      <p className="mt-1 text-sm font-semibold text-ink/60">
                        {habit.neutral_threshold_minutes} min neutral ·{" "}
                        {habit.green_threshold_minutes} min happy
                      </p>
                    </div>
                    <span
                      className="mt-1 h-4 w-4 shrink-0 rounded-full"
                      style={{ backgroundColor: color.swatch }}
                    />
                  </div>
                  {habit.note ? <p className="mt-3 text-sm text-ink/65">{habit.note}</p> : null}
                  <div className="mt-5 flex flex-wrap gap-2">
                    <CuteButton variant="neutral" onClick={() => setEditingHabit(habit)}>
                      Edit
                    </CuteButton>
                    <CuteButton variant="danger" onClick={() => handleDelete(habit)}>
                      Delete
                    </CuteButton>
                  </div>
                </CuteCard>
              );
            })}
          </div>
          {!habits.length ? (
            <CuteCard className="mt-4">
              <p className="text-sm font-bold text-ink/65">No habits yet.</p>
            </CuteCard>
          ) : null}
        </section>
      </div>
    </div>
  );
}

