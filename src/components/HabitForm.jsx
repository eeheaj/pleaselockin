import { useEffect, useState } from "react";
import CuteButton from "./CuteButton.jsx";
import { HABIT_COLORS } from "../lib/habitColors.js";

const initialValues = {
  habit_name: "",
  daily_goal_minutes: 60,
  neutral_threshold_minutes: 20,
  green_threshold_minutes: 60,
  color: "strawberry",
  note: ""
};

export default function HabitForm({ initialHabit, onCancel, onSave }) {
  const [values, setValues] = useState(initialValues);
  const [error, setError] = useState("");

  useEffect(() => {
    setValues(
      initialHabit
        ? {
            habit_name: initialHabit.habit_name,
            daily_goal_minutes: initialHabit.daily_goal_minutes,
            neutral_threshold_minutes: initialHabit.neutral_threshold_minutes,
            green_threshold_minutes: initialHabit.green_threshold_minutes,
            color: initialHabit.color,
            note: initialHabit.note ?? ""
          }
        : initialValues
    );
    setError("");
  }, [initialHabit]);

  function updateValue(event) {
    const { name, value } = event.target;
    setValues((current) => ({
      ...current,
      [name]: value
    }));
  }

  function validate() {
    const payload = {
      ...values,
      id: initialHabit?.id,
      habit_name: values.habit_name.trim(),
      daily_goal_minutes: Number(values.daily_goal_minutes),
      neutral_threshold_minutes: Number(values.neutral_threshold_minutes),
      green_threshold_minutes: Number(values.green_threshold_minutes),
      note: values.note.trim()
    };

    if (!payload.habit_name) {
      throw new Error("Habit name cannot be empty.");
    }
    if (payload.daily_goal_minutes <= 0) {
      throw new Error("Daily goal must be greater than 0.");
    }
    if (payload.neutral_threshold_minutes < 0 || payload.green_threshold_minutes < 0) {
      throw new Error("Thresholds cannot be negative.");
    }
    if (payload.neutral_threshold_minutes >= payload.green_threshold_minutes) {
      throw new Error("Neutral threshold must be less than green threshold.");
    }
    if (payload.green_threshold_minutes > payload.daily_goal_minutes) {
      throw new Error("Green threshold cannot be greater than daily goal.");
    }

    return payload;
  }

  function handleSubmit(event) {
    event.preventDefault();
    try {
      const payload = validate();
      onSave(payload);
      if (!initialHabit) {
        setValues(initialValues);
      }
      setError("");
    } catch (errorMessage) {
      setError(errorMessage.message);
    }
  }

  return (
    <form className="space-y-4" onSubmit={handleSubmit}>
      <div>
        <label className="label" htmlFor="habit_name">
          Habit name
        </label>
        <input
          id="habit_name"
          name="habit_name"
          value={values.habit_name}
          onChange={updateValue}
          className="input"
          placeholder="Study Python"
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <div>
          <label className="label" htmlFor="daily_goal_minutes">
            Daily goal
          </label>
          <input
            id="daily_goal_minutes"
            name="daily_goal_minutes"
            type="number"
            min="1"
            value={values.daily_goal_minutes}
            onChange={updateValue}
            className="input"
          />
        </div>
        <div>
          <label className="label" htmlFor="neutral_threshold_minutes">
            Neutral
          </label>
          <input
            id="neutral_threshold_minutes"
            name="neutral_threshold_minutes"
            type="number"
            min="0"
            value={values.neutral_threshold_minutes}
            onChange={updateValue}
            className="input"
          />
        </div>
        <div>
          <label className="label" htmlFor="green_threshold_minutes">
            Happy
          </label>
          <input
            id="green_threshold_minutes"
            name="green_threshold_minutes"
            type="number"
            min="1"
            value={values.green_threshold_minutes}
            onChange={updateValue}
            className="input"
          />
        </div>
      </div>

      <fieldset>
        <legend className="label">Color</legend>
        <div className="grid grid-cols-3 gap-2 sm:grid-cols-6">
          {HABIT_COLORS.map((color) => (
            <label
              key={color.value}
              className={`flex cursor-pointer items-center gap-2 rounded-lg border px-3 py-2 text-sm font-bold ${
                values.color === color.value
                  ? "border-ink bg-white"
                  : "border-ink/10 bg-white/60"
              }`}
            >
              <input
                className="sr-only"
                type="radio"
                name="color"
                value={color.value}
                checked={values.color === color.value}
                onChange={updateValue}
              />
              <span
                className="h-4 w-4 rounded-full"
                style={{ backgroundColor: color.swatch }}
              />
              <span className="truncate">{color.label}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <div>
        <label className="label" htmlFor="note">
          Note
        </label>
        <textarea
          id="note"
          name="note"
          value={values.note}
          onChange={updateValue}
          className="input min-h-24 resize-y"
          placeholder="Optional"
        />
      </div>

      {error ? <p className="alert">{error}</p> : null}

      <div className="flex flex-wrap gap-3">
        <CuteButton type="submit">{initialHabit ? "Save habit" : "Add habit"}</CuteButton>
        {initialHabit ? (
          <CuteButton variant="ghost" onClick={onCancel}>
            Cancel
          </CuteButton>
        ) : null}
      </div>
    </form>
  );
}

