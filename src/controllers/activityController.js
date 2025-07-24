export function calcDuration(distance, pace) {
  const [min, sec] = pace.split(":").map(Number);
  if (isNaN(min) || isNaN(sec)) return "";
  const total = distance * (min + sec / 60);
  const h = Math.floor(total / 60);
  const m = Math.floor(total % 60);
  const s = Math.round((total % 1) * 60);
  return h > 0
    ? `${h}:${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`
    : `${m}:${String(s).padStart(2, "0")}`;
}

export function calcCalories(distance) {
  return Math.round(distance * 65 + Math.random() * 20);
}
