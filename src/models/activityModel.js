export const MIN_KM = 0.1;
export const MAX_KM = 500;
export const MARATHON_KM = 42.2;

export const DEFAULT_TITLE = "Morning run";
export const DEFAULT_KM = 5;
export const DEFAULT_PACE_SEC = 330; // 5:30 /km

const TITLES = [
  "Morning run",
  "Evening jog",
  "Weekend long run",
  "Recovery run",
  "Tempo run",
  "Easy run",
  "Ran to the fridge",
  "Chased by a cat",
  "Late for the KRL",
  "Definitely outside",
];
const DISTANCES = [3.21, 5.04, 7.5, 8.13, 10.02, 12.6, 16.24, 21.1];

const pick = (list) => list[Math.floor(Math.random() * list.length)];

export function randomActivity() {
  return {
    title: pick(TITLES),
    km: pick(DISTANCES),
    paceSec: 270 + Math.floor(Math.random() * 150), // 4:30 to 6:59
  };
}
