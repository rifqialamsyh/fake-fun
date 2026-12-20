import { MAX_KM, MIN_KM } from "../models/activityModel.js";

const MIN_PACE_SEC = 60;
const MAX_PACE_SEC = 30 * 60;

/** Accepts "5", "5.2" and "5,2". Returns null when it isn't a usable distance. */
export function parseDistance(text) {
  const clean = String(text ?? "").trim().replace(",", ".");
  if (!/^\d{1,3}(\.\d{0,3})?$/.test(clean)) return null;
  const km = Number(clean);
  return km >= MIN_KM && km <= MAX_KM ? km : null;
}

/** Accepts "5:30". Returns seconds per km, or null. */
export function parsePace(text) {
  const match = /^(\d{1,2}):([0-5]\d)$/.exec(String(text ?? "").trim());
  if (!match) return null;
  const sec = Number(match[1]) * 60 + Number(match[2]);
  return sec >= MIN_PACE_SEC && sec <= MAX_PACE_SEC ? sec : null;
}

const pad = (n) => String(n).padStart(2, "0");

export const formatDistance = (km) => String(Number(km.toFixed(2)));

export const formatPace = (sec) => `${Math.floor(sec / 60)}:${pad(sec % 60)}`;

function splitDuration(km, paceSec) {
  const total = Math.round(km * paceSec);
  return [Math.floor(total / 3600), Math.floor((total % 3600) / 60), total % 60];
}

/** "27m 30s" or "1h 35m 4s" */
export function formatDuration(km, paceSec) {
  const [h, m, s] = splitDuration(km, paceSec);
  return h > 0 ? `${h}h ${m}m ${s}s` : `${m}m ${s}s`;
}

/** "27:30" or "1:35:04" */
export function formatClock(km, paceSec) {
  const [h, m, s] = splitDuration(km, paceSec);
  return h > 0 ? `${h}:${pad(m)}:${pad(s)}` : `${m}:${pad(s)}`;
}

/** A nudge when the lie stops being believable. */
export function believability(km, paceSec) {
  if (paceSec < 170) return "Faster than an elite marathoner. Nobody will buy it.";
  if (paceSec < 230 && km > 15) return "That would win most local races. Expect questions.";
  if (km > 100) return "That's an ultramarathon. Bold.";
  if (paceSec > 720) return "That's a walk. A believable one, though.";
  return "";
}

export function storyFilename(title, km) {
  const slug = title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 40);
  return ["fake-run", `${formatDistance(km)}km`, slug].filter(Boolean).join("-") + ".png";
}
