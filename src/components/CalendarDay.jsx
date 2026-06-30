import { getDominantSticker } from "../lib/stickerLogic.js";

export default function CalendarDay({
  date,
  isCurrentMonth,
  isSelected,
  logs,
  onSelect
}) {
  const dominantSticker = getDominantSticker(logs);
  const totalMinutes = logs.reduce((total, log) => total + log.minutes_spent, 0);

  return (
    <button
      type="button"
      onClick={() => onSelect(date)}
      className={`min-h-[86px] rounded-lg border p-2 text-left transition hover:border-berry hover:bg-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-berry ${
        isSelected ? "border-berry bg-white shadow-sm" : "border-ink/10 bg-white/55"
      } ${isCurrentMonth ? "text-ink" : "text-ink/35"}`}
    >
      <span className="text-sm font-black">{date.getDate()}</span>
      <span className="mt-1 flex min-h-8 items-center text-2xl" aria-hidden="true">
        {dominantSticker?.emoji ?? "·"}
      </span>
      <span className="block text-xs font-bold text-ink/55">{totalMinutes} min</span>
    </button>
  );
}

