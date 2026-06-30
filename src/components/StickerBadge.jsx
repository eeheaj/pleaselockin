import { STICKERS } from "../lib/stickerLogic.js";

const toneClasses = {
  red: "bg-[#fff0f0] text-[#b42334] ring-[#f8b4b4]",
  neutral: "bg-[#f7f3ed] text-[#665b52] ring-[#ded4c8]",
  green: "bg-[#ecfdf5] text-[#147d64] ring-[#a7f3d0]"
};

export default function StickerBadge({ sticker, level, compact = false }) {
  const value = sticker ?? STICKERS[level] ?? STICKERS[1];

  return (
    <span
      className={`inline-flex items-center gap-2 rounded-lg px-3 py-1.5 text-sm font-bold ring-1 ${toneClasses[value.tone]}`}
      aria-label={value.label}
      title={value.label}
    >
      <span className={compact ? "text-base" : "text-xl"} aria-hidden="true">
        {value.emoji}
      </span>
      {compact ? null : <span>{value.label.replace(" Face", "")}</span>}
    </span>
  );
}

