// Route geometry. Every point is [lat, lng].

const EARTH_M = 6371008.8;
const M_PER_DEG = (Math.PI / 180) * EARTH_M;
const rad = (deg) => (deg * Math.PI) / 180;
const clamp = (n, lo, hi) => Math.min(hi, Math.max(lo, n));

function distanceM([lat1, lng1], [lat2, lng2]) {
  const a =
    Math.sin(rad(lat2 - lat1) / 2) ** 2 +
    Math.cos(rad(lat1)) * Math.cos(rad(lat2)) * Math.sin(rad(lng2 - lng1) / 2) ** 2;
  return 2 * EARTH_M * Math.asin(Math.min(1, Math.sqrt(a)));
}

export function pathKm(path) {
  let total = 0;
  for (let i = 1; i < path.length; i++) total += distanceM(path[i - 1], path[i]);
  return total / 1000;
}

const around = (steps, fn) =>
  Array.from({ length: steps + 1 }, (_, i) => fn((i / steps) * Math.PI * 2));

// Outlines in arbitrary units, x right and y up.
export const SHAPES = {
  loop: around(72, (t) => {
    const r = 1 + 0.18 * Math.sin(2 * t + 0.6) + 0.09 * Math.cos(3 * t);
    return [r * Math.cos(t), 0.8 * r * Math.sin(t)];
  }),
  heart: around(72, (t) => [
    Math.sin(t) ** 3,
    (13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)) / 16,
  ]),
  star: Array.from({ length: 11 }, (_, i) => {
    const r = i % 2 ? 0.45 : 1;
    const t = Math.PI / 2 + (i * Math.PI) / 5;
    return [r * Math.cos(t), r * Math.sin(t)];
  }),
  ghost: [
    ...Array.from({ length: 25 }, (_, i) => {
      const t = Math.PI - (i / 24) * Math.PI;
      return [0.75 * Math.cos(t), 0.3 + 0.75 * Math.sin(t)];
    }),
    ...Array.from({ length: 37 }, (_, i) => {
      const x = 0.75 - (i / 36) * 1.5;
      return [x, -0.85 - 0.18 * Math.abs(Math.sin((i / 36) * Math.PI * 3))];
    }),
    [-0.75, 0.3],
  ],
};

/** Lays a shape around `center`, sized so that its outline is `km` long. */
export function shapePath(name, center, km) {
  const lat0 = clamp(center[0], -75, 75);
  const at = (metres) =>
    SHAPES[name].map(([x, y]) => [
      lat0 + (y * metres) / M_PER_DEG,
      center[1] + (x * metres) / (M_PER_DEG * Math.cos(rad(lat0))),
    ]);
  let size = 1000;
  for (let i = 0; i < 3; i++) size *= km / pathKm(at(size));
  return at(size);
}

/** Fits a path inside a box without distorting it (Web Mercator, north up). */
export function projectToBox(path, box) {
  const flat = path.map(([lat, lng]) => [
    rad(lng),
    -Math.log(Math.tan(Math.PI / 4 + rad(clamp(lat, -85, 85)) / 2)),
  ]);
  let [x0, y0, x1, y1] = [Infinity, Infinity, -Infinity, -Infinity];
  for (const [x, y] of flat) {
    x0 = Math.min(x0, x);
    x1 = Math.max(x1, x);
    y0 = Math.min(y0, y);
    y1 = Math.max(y1, y);
  }
  const span = Math.min(box.w / (x1 - x0 || 1e-12), box.h / (y1 - y0 || 1e-12));
  const dx = box.x + (box.w - (x1 - x0) * span) / 2;
  const dy = box.y + (box.h - (y1 - y0) * span) / 2;
  return flat.map(([x, y]) => [dx + (x - x0) * span, dy + (y - y0) * span]);
}

const ROUTER_URL = "https://routing.openstreetmap.de/routed-foot/route/v1/foot/";
const MAX_LEG_KM = 50;
const ROUTER_GAP_MS = 1100; // the service allows one request per second

let nextSlot = 0;

/** Resolves when it's this caller's turn, so fast tapping stays within the limit. */
export function routerTurn(now = Date.now()) {
  const wait = Math.max(0, nextSlot - now);
  nextSlot = now + wait + ROUTER_GAP_MS;
  return wait ? new Promise((resolve) => setTimeout(resolve, wait)) : Promise.resolve();
}

/** Walking route between two points, following real streets. Throws on failure. */
export async function streetLeg(from, to) {
  if (pathKm([from, to]) > MAX_LEG_KM) throw new Error("Points too far apart");
  const coords = [from, to].map(([lat, lng]) => `${lng.toFixed(5)},${lat.toFixed(5)}`).join(";");
  await routerTurn();
  const res = await fetch(`${ROUTER_URL}${coords}?overview=full&geometries=geojson`, {
    signal: AbortSignal.timeout(8000),
    credentials: "omit",
  });
  if (!res.ok) throw new Error(`Router answered ${res.status}`);
  return parseStreetLeg(await res.json());
}

/** The router is a third party, so its answer is checked before it is used. */
export function parseStreetLeg(data) {
  const coords = data?.routes?.[0]?.geometry?.coordinates;
  if (!Array.isArray(coords) || coords.length < 2 || coords.length > 20000) {
    throw new Error("No street route");
  }
  return coords.map((c) => {
    const [lng, lat] = Array.isArray(c) ? c : [];
    if (!Number.isFinite(lat) || !Number.isFinite(lng)) throw new Error("Bad street route");
    return [lat, lng];
  });
}
