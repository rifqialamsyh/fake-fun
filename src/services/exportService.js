import {
  formatClock,
  formatDistance,
  formatDuration,
  formatPace,
} from "../controllers/activityController.js";
import { GHOST_BOX, GHOST_PATH } from "../assets/ghostPath.js";
import { projectToBox } from "./mapService.js";

export const STORY_W = 1080;
export const STORY_H = 1920;
export const ROUTE_COLOR = "#FF5500";
export const FILLS = { black: "#111111", blue: "#2F62B5" };

const FONT = '"Montserrat Variable", Montserrat, system-ui, sans-serif';

/** Canvas text silently falls back to a system font unless the webfont is loaded first. */
export const loadStoryFont = (text = "") =>
  Promise.all(
    [600, 700].map((weight) => document.fonts.load(`${weight} 40px ${FONT}`, `0123456789km/:${text}`)),
  ).catch(() => {});

function text(ctx, value, x, y, { size, weight = 700, maxWidth = 840 }) {
  let px = size;
  const setFont = () => (ctx.font = `${weight} ${px}px ${FONT}`);
  setFont();
  while (ctx.measureText(value).width > maxWidth && px > size * 0.6) {
    px -= 2;
    setFont();
  }
  let out = value;
  while (out.length > 1 && ctx.measureText(out).width > maxWidth) {
    out = `${out.replace(/…$/, "").slice(0, -1).trimEnd()}…`;
  }
  ctx.fillText(out, x, y);
}

function route(ctx, path, box, color) {
  if (path.length < 2) return;
  ctx.strokeStyle = color;
  ctx.lineWidth = 13;
  ctx.lineJoin = "round";
  ctx.lineCap = "round";
  ctx.beginPath();
  for (const [x, y] of projectToBox(path, box)) ctx.lineTo(x, y);
  ctx.stroke();
}

/** The ghost and the name, side by side. `x` is the left edge, or the middle when centred. */
function brand(ctx, x, y, centred) {
  const height = 92;
  const scale = height / GHOST_BOX.h;
  const ghostW = GHOST_BOX.w * scale;
  ctx.save();
  ctx.font = `700 50px ${FONT}`;
  const left = centred ? x - (ghostW + 20 + ctx.measureText("Fake Fun").width) / 2 : x;
  ctx.textAlign = "left";
  ctx.fillText("Fake Fun", left + ghostW + 20, y + 64);
  ctx.translate(left, y);
  ctx.scale(scale, scale);
  ctx.translate(-GHOST_BOX.x, -GHOST_BOX.y);
  ctx.fill(new Path2D(GHOST_PATH), "evenodd");
  ctx.restore();
}

function background(ctx, { background: kind, photo, dim }) {
  ctx.clearRect(0, 0, STORY_W, STORY_H);
  if (kind === "clear") return;
  ctx.fillStyle = FILLS[kind] ?? FILLS.black;
  ctx.fillRect(0, 0, STORY_W, STORY_H);
  if (kind === "photo" && photo) {
    const scale = Math.max(STORY_W / photo.width, STORY_H / photo.height);
    const w = photo.width * scale;
    const h = photo.height * scale;
    ctx.drawImage(photo, (STORY_W - w) / 2, (STORY_H - h) / 2, w, h);
    ctx.fillStyle = `rgba(0, 0, 0, ${dim / 100})`;
    ctx.fillRect(0, 0, STORY_W, STORY_H);
  }
}

// Text stays clear of the top and bottom ~14%, where Instagram puts its own controls.
function centred(ctx, { title, km, paceSec }, path, showLogo, color) {
  const x = STORY_W / 2;
  const hasRoute = path.length > 1;
  let y = hasRoute ? 300 : 480;
  ctx.textAlign = "center";
  if (title) text(ctx, title, x, y, { size: 52, weight: 600 });
  y += 140;
  for (const [label, value] of [
    ["Distance", `${formatDistance(km)} km`],
    ["Pace", `${formatPace(paceSec)} /km`],
    ["Time", formatDuration(km, paceSec)],
  ]) {
    text(ctx, label, x, y, { size: 44, weight: 600 });
    text(ctx, value, x, y + 108, { size: 108 });
    y += 245;
  }
  route(ctx, path, { x: 290, y: 1130, w: 500, h: 400 }, color);
  if (showLogo) brand(ctx, x, hasRoute ? 1600 : 1420, true);
}

function poster(ctx, { title, km, paceSec }, path, showLogo, color) {
  ctx.textAlign = "left";
  if (showLogo) brand(ctx, 110, 260, false);
  route(ctx, path, { x: 130, y: 440, w: 820, h: 800 }, color);
  if (title) text(ctx, title, 110, 1400, { size: 68 });
  for (const [x, label, value] of [
    [110, "Distance", `${formatDistance(km)} km`],
    [405, "Pace", `${formatPace(paceSec)} /km`],
    [740, "Time", formatClock(km, paceSec)],
  ]) {
    text(ctx, label, x, 1500, { size: 34, weight: 600, maxWidth: 270 });
    text(ctx, value, x, 1566, { size: 56, maxWidth: 270 });
  }
}

/** Draws the whole story. The preview and the saved file both come from here. */
export function drawStory(canvas, { activity, path, look }) {
  const ctx = canvas.getContext("2d");
  ctx.save();
  ctx.scale(canvas.width / STORY_W, canvas.height / STORY_H);
  background(ctx, look);
  ctx.fillStyle = "#FFFFFF";
  const layout = look.layout === "poster" ? poster : centred;
  // Orange on blue is hard to see, so that one gets a white route.
  const color = look.background === "blue" ? "#FFFFFF" : ROUTE_COLOR;
  layout(ctx, activity, path, look.showLogo, color);
  ctx.restore();
}

export function storyFile(canvas, filename) {
  return new Promise((resolve, reject) => {
    canvas.toBlob(
      (blob) =>
        blob
          ? resolve(new File([blob], filename, { type: "image/png" }))
          : reject(new Error("The browser couldn't create the image")),
      "image/png",
    );
  });
}

export function saveFile(file) {
  const url = URL.createObjectURL(file);
  const link = document.createElement("a");
  link.href = url;
  link.download = file.name;
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 10_000);
}

export function canShareImages() {
  try {
    const probe = new File([""], "probe.png", { type: "image/png" });
    return Boolean(navigator.canShare?.({ files: [probe] }));
  } catch {
    return false;
  }
}
