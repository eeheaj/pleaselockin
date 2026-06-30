import CuteButton from "./CuteButton.jsx";
import CuteCard from "./CuteCard.jsx";
import StickerBadge from "./StickerBadge.jsx";
import { getHabitColor } from "../lib/habitColors.js";
import { getStickerLevel, STICKERS } from "../lib/stickerLogic.js";

export default function HabitCard({ habit, todayLog, onLogClick }) {
  const color = getHabitColor(habit.color);
  const minutes = todayLog?.minutes_spent ?? 0;
  const sticker = todayLog ? STICKERS[todayLog.sticker_level] : getStickerLevel(0, habit);
  const progress = Math.min(100, Math.round((minutes / habit.daily_goal_minutes) * 100));

  return (
    <CuteCard className="flex h-full flex-col border-t-4" style={{ borderTopColor: color.swatch }}>
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <h3 className="break-words text-lg font-black text-ink">{habit.habit_name}</h3>
          <p className="mt-1 text-sm font-semibold text-ink/60">
            Goal: {habit.daily_goal_minutes} min
          </p>
        </div>
        <StickerBadge sticker={sticker} compact />
      </div>

      {habit.note ? (
        <p className="mt-3 line-clamp-2 text-sm text-ink/65">{habit.note}</p>
      ) : null}

      <div className="mt-5">
        <div className="flex items-center justify-between text-sm font-bold">
          <span>{minutes} min today</span>
          <span>{progress}%</span>
        </div>
        <div className="mt-2 h-3 overflow-hidden rounded-lg bg-[#f1e8dc]">
          <div
            className="h-full rounded-lg bg-mint transition-all"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      <CuteButton className="mt-5 w-full" variant="neutral" onClick={() => onLogClick(habit)}>
        Log minutes
      </CuteButton>
    </CuteCard>
  );
}

