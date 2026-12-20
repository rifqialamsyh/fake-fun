import { SHAPES } from "../services/mapService.js";

const ICONS = Object.entries(SHAPES).map(([name, points]) => [
  name,
  points.map(([x, y]) => `${x.toFixed(2)},${(-y).toFixed(2)}`).join(" "),
]);

const tool =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-md bg-white px-3 text-sm font-semibold text-ink shadow-md disabled:text-ink/45";

export default function RouteToolbar({ route, onShape, onLocate }) {
  const empty = route.path.length === 0;
  return (
    <div className="pointer-events-none absolute inset-0 z-[1000] flex flex-col justify-between p-3 [&_button]:pointer-events-auto [&_label]:pointer-events-auto">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div role="group" aria-label="Drop in a shape" className="flex overflow-hidden rounded-md bg-white shadow-md">
          {ICONS.map(([name, points]) => (
            <button
              key={name}
              type="button"
              title={`${name[0].toUpperCase()}${name.slice(1)} route`}
              aria-label={`${name} route`}
              aria-pressed={route.shape?.name === name}
              onClick={() => onShape(name)}
              className="grid size-11 place-content-center -outline-offset-4 aria-pressed:bg-ink aria-pressed:text-white"
            >
              <svg viewBox="-1.35 -1.35 2.7 2.7" className="size-6" aria-hidden="true">
                <polyline
                  points={points}
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="0.22"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          ))}
        </div>
        <div className="flex gap-2">
          <button type="button" className={tool} onClick={route.undo} disabled={empty}>
            Undo
          </button>
          <button type="button" className={tool} onClick={route.clear} disabled={empty}>
            Clear
          </button>
        </div>
      </div>

      {empty && (
        <p className="mx-auto max-w-64 rounded-md bg-ink px-4 py-3 text-center text-sm font-semibold text-white">
          Tap the map to draw a route, or pick a shape above.
        </p>
      )}

      <div className="mr-12 mb-4 flex flex-wrap items-center gap-2">
        <label className={tool}>
          <input
            type="checkbox"
            className="size-4 accent-ink"
            checked={route.followStreets}
            onChange={(e) => route.setFollowStreets(e.target.checked)}
          />
          Follow streets
        </label>
        <button type="button" className={tool} onClick={onLocate}>
          Go to my location
        </button>
      </div>
    </div>
  );
}
