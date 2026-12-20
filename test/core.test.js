import assert from "node:assert/strict";
import { test } from "node:test";
import {
  formatClock,
  formatDistance,
  formatDuration,
  formatPace,
  parseDistance,
  parsePace,
  storyFilename,
} from "../src/controllers/activityController.js";
import { EMPTY_ROUTE, legsPath, routeReducer } from "../src/hooks/routeReducer.js";
import {
  parseStreetLeg,
  pathKm,
  projectToBox,
  routerTurn,
  SHAPES,
  shapePath,
} from "../src/services/mapService.js";

const JAKARTA = [-6.2, 106.8167];

test("distance accepts dots and commas, rejects junk", () => {
  assert.equal(parseDistance("5"), 5);
  assert.equal(parseDistance(" 5,25 "), 5.25);
  assert.equal(parseDistance("500"), 500);
  for (const bad of ["", "0", "-3", "501", "1e2", "abc", "5.2.1", null, undefined, "<b>"]) {
    assert.equal(parseDistance(bad), null, String(bad));
  }
});

test("pace accepts m:ss, rejects junk", () => {
  assert.equal(parsePace("5:30"), 330);
  for (const bad of ["", "5", "5:60", "5:3", "0:30", "45:00", "a:bc"]) {
    assert.equal(parsePace(bad), null, bad);
  }
});

test("time is distance times pace", () => {
  assert.equal(formatDuration(5, 330), "27m 30s");
  assert.equal(formatClock(5, 330), "27:30");
  assert.equal(formatDuration(21.1, 360), "2h 6m 36s");
  assert.equal(formatClock(10, 361), "1:00:10");
  assert.equal(formatPace(365), "6:05");
  assert.equal(formatDistance(5.1), "5.1");
});

test("filenames are safe", () => {
  assert.equal(storyFilename("../Morning Run! 🏃", 5), "fake-run-5km-morning-run.png");
  assert.equal(storyFilename("", 5), "fake-run-5km.png");
});

test("path length matches a known distance", () => {
  // One degree of latitude is about 111.2 km.
  assert.ok(Math.abs(pathKm([[0, 0], [1, 0]]) - 111.195) < 0.01);
  assert.equal(pathKm([]), 0);
});

test("every shape comes out at the requested length", () => {
  for (const name of Object.keys(SHAPES)) {
    for (const km of [0.1, 5, 42.2, 500]) {
      const got = pathKm(shapePath(name, JAKARTA, km));
      assert.ok(Math.abs(got - km) / km < 0.001, `${name} ${km} -> ${got}`);
    }
  }
});

test("projection keeps proportions and stays in the box", () => {
  const box = { x: 100, y: 50, w: 400, h: 400 };
  // Twice as wide as it is tall on the ground (near the equator).
  const pts = projectToBox([[0, 0], [0, 0.02], [0.01, 0.02], [0.01, 0]], box);
  const xs = pts.map((p) => p[0]);
  const ys = pts.map((p) => p[1]);
  const w = Math.max(...xs) - Math.min(...xs);
  const h = Math.max(...ys) - Math.min(...ys);
  assert.ok(Math.abs(w / h - 2) < 0.01);
  assert.ok(Math.min(...xs) >= 99.99 && Math.max(...xs) <= 500.01);
  assert.ok(pts[2][1] < pts[1][1], "north is up");
});

test("router answers are validated", () => {
  const wrap = (coordinates) => ({ routes: [{ geometry: { coordinates } }] });
  assert.deepEqual(parseStreetLeg(wrap([[106, -6], [107, -7]])), [[-6, 106], [-7, 107]]);
  for (const bad of [null, {}, wrap([]), wrap([[1, 2]]), wrap([["x", 2], [3, 4]]), wrap([null, null])]) {
    assert.throws(() => parseStreetLeg(bad));
  }
});

test("drawing, snapping and undoing keep the line in one piece", () => {
  let s = routeReducer(EMPTY_ROUTE, { type: "start", id: 1, point: [0, 0] });
  s = routeReducer(s, { type: "add", id: 2, point: [0, 1] });
  s = routeReducer(s, { type: "add", id: 3, point: [0, 2] });
  s = routeReducer(s, { type: "snap", id: 2, points: [[0.1, 0], [0.1, 0.5], [0.1, 1]] });
  assert.deepEqual(legsPath(s.legs), [[0.1, 0], [0.1, 0.5], [0.1, 1], [0, 2]]);
  const before = s;
  s = routeReducer(s, { type: "snap", id: 99, points: [[9, 9], [9, 9]] });
  assert.equal(s, before, "late answers for removed legs are ignored");
  s = routeReducer(s, { type: "undo" });
  assert.equal(legsPath(s.legs).length, 3);
  assert.deepEqual(routeReducer(s, { type: "clear" }), EMPTY_ROUTE);
});

test("drawing continues from a shape", () => {
  let s = routeReducer(EMPTY_ROUTE, { type: "shape", name: "heart", center: JAKARTA });
  const path = shapePath("heart", JAKARTA, 5);
  s = routeReducer(s, { type: "add", id: 1, point: [0, 0], path });
  assert.equal(s.shape, null);
  assert.equal(legsPath(s.legs).length, path.length + 1);
});

test("street requests are spaced at least a second apart", async () => {
  const start = Date.now();
  await Promise.all([routerTurn(), routerTurn()]);
  assert.ok(Date.now() - start >= 1000);
});
