export const HABIT_COLORS = [
  { value: "strawberry", label: "Strawberry", swatch: "#fb7185" },
  { value: "apricot", label: "Apricot", swatch: "#fb923c" },
  { value: "honey", label: "Honey", swatch: "#facc15" },
  { value: "mint", label: "Mint", swatch: "#34d399" },
  { value: "sky", label: "Sky", swatch: "#60a5fa" },
  { value: "lilac", label: "Lilac", swatch: "#a78bfa" }
];

export function getHabitColor(value) {
  return HABIT_COLORS.find((color) => color.value === value) ?? HABIT_COLORS[0];
}

