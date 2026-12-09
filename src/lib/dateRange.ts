// Year-month strings such as "2026-03".
const parseYearMonth = (value: string) => {
  const [year, month] = value.split("-").map(Number);
  return { year, month };
};

export const formatYearMonth = (value: string) => {
  const { year, month } = parseYearMonth(value);
  return new Date(year, month - 1).toLocaleString("en-US", { month: "short", year: "numeric" });
};

// Counts both the start and end month, like LinkedIn does. No end means "until now".
export const monthsBetween = (start: string, end?: string) => {
  const s = parseYearMonth(start);
  const now = new Date();
  const e = end ? parseYearMonth(end) : { year: now.getFullYear(), month: now.getMonth() + 1 };
  return (e.year - s.year) * 12 + (e.month - s.month) + 1;
};

export const formatDuration = (months: number) => {
  const years = Math.floor(months / 12);
  const rest = months % 12;
  const parts = [];
  if (years) parts.push(`${years} yr${years > 1 ? "s" : ""}`);
  if (rest) parts.push(`${rest} mo${rest > 1 ? "s" : ""}`);
  return parts.join(" ");
};
