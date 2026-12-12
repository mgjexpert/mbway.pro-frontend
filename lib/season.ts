export const seasonNames = [
  "standard",
  "christmas",
  "new-year",
  "product-launch",
] as const;
export type Season = (typeof seasonNames)[number];
export type SeasonConfig = {
  theme: Season;
  intensity: "subtle" | "balanced" | "festive";
};
export function seasonForDate(date: Date): Season {
  const m = date.getUTCMonth(),
    d = date.getUTCDate();
  if (m === 11 && d <= 26) return "christmas";
  if ((m === 11 && d >= 27) || (m === 0 && d <= 7)) return "new-year";
  return "standard";
}
export function getSeason(): SeasonConfig {
  const configured = process.env.MBPRO_VISUAL_THEME;
  const theme = seasonNames.includes(configured as Season)
    ? (configured as Season)
    : configured === "auto"
      ? seasonForDate(new Date())
      : "christmas";
  const intensity = process.env.MBPRO_VISUAL_INTENSITY;
  return {
    theme,
    intensity:
      intensity === "subtle" || intensity === "festive"
        ? intensity
        : "balanced",
  };
}
