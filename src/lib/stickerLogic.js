export const STICKERS = {
  1: {
    level: 1,
    emoji: "😡",
    label: "Red Angry Face",
    tone: "red",
    message: "Not there yet."
  },
  2: {
    level: 2,
    emoji: "😐",
    label: "Neutral Face",
    tone: "neutral",
    message: "Some progress made."
  },
  3: {
    level: 3,
    emoji: "😊",
    label: "Green Happy Face",
    tone: "green",
    message: "Goal completed!"
  }
};

export function getStickerLevel(minutesSpent, habit) {
  const minutes = Number(minutesSpent) || 0;

  if (minutes >= habit.green_threshold_minutes) {
    return STICKERS[3];
  }

  if (minutes >= habit.neutral_threshold_minutes) {
    return STICKERS[2];
  }

  return STICKERS[1];
}

export function getDominantSticker(logs) {
  if (!logs.length) {
    return null;
  }

  if (logs.some((log) => log.sticker_level === 1)) {
    return STICKERS[1];
  }

  if (logs.some((log) => log.sticker_level === 2)) {
    return STICKERS[2];
  }

  return STICKERS[3];
}

export function getStickerCounts(logs) {
  return logs.reduce(
    (counts, log) => ({
      ...counts,
      [log.sticker_level]: counts[log.sticker_level] + 1
    }),
    { 1: 0, 2: 0, 3: 0 }
  );
}

