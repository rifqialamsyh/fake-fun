import { useMemo, useRef, useState } from "react";
import { Link, useSearchParams } from "react-router";
import ActivityPreview from "../components/ActivityPreview.jsx";
import CustomizePanel from "../components/CustomizePanel.jsx";
import NavigationBar from "../components/NavigationBar.jsx";
import RouteMap from "../components/RouteMap.jsx";
import RouteToolbar from "../components/RouteToolbar.jsx";
import {
  believability,
  formatDistance,
  formatDuration,
  formatPace,
  parseDistance,
  parsePace,
  storyFilename,
} from "../controllers/activityController.js";
import { useRoute } from "../hooks/useRoute.js";
import {
  DEFAULT_KM,
  DEFAULT_PACE_SEC,
  DEFAULT_TITLE,
  MAX_KM,
  MIN_KM,
  randomActivity,
} from "../models/activityModel.js";
import { canShareImages, saveFile, storyFile } from "../services/exportService.js";
import { SHAPES } from "../services/mapService.js";
import { loadPhoto } from "../services/photoService.js";

const CAN_SHARE = canShareImages();

export default function FakerPage() {
  const [params] = useSearchParams();
  const mapRef = useRef(null);
  const canvasRef = useRef(null);
  const panelRef = useRef(null);
  const photoRequest = useRef(0);

  // `form` is what was typed. `typed` is the last version of it that made sense.
  const [typed, setTyped] = useState(() => ({
    km: parseDistance(params.get("km")) ?? DEFAULT_KM,
    paceSec: DEFAULT_PACE_SEC,
  }));
  const [form, setForm] = useState(() => ({
    title: DEFAULT_TITLE,
    distance: formatDistance(typed.km),
    pace: formatPace(typed.paceSec),
  }));
  const [matchRoute, setMatchRoute] = useState(true);
  const [look, setLook] = useState({
    layout: "centred",
    background: "black",
    photo: null,
    dim: 45,
    showLogo: true,
  });
  const [photoError, setPhotoError] = useState("");
  const [status, setStatus] = useState("");
  const [mapNote, setMapNote] = useState("");

  const route = useRoute(typed.km);
  const { drawnKm, path } = route;

  // A drawn route sets the distance until someone types their own.
  const fromRoute = matchRoute && drawnKm !== null;
  const km = fromRoute ? drawnKm : typed.km;
  const { paceSec } = typed;
  const title = form.title.trim();
  const activity = useMemo(() => ({ title, km, paceSec }), [title, km, paceSec]);

  const errors = {
    distance:
      !fromRoute && parseDistance(form.distance) === null
        ? `Enter a number from ${MIN_KM} to ${MAX_KM}, like 5.2`
        : "",
    pace: parsePace(form.pace) === null ? "Enter minutes and seconds, like 5:30" : "",
  };

  function changeDistance(text) {
    setForm((f) => ({ ...f, distance: text }));
    setMatchRoute(false);
    const next = parseDistance(text);
    if (next !== null) setTyped((t) => ({ ...t, km: next }));
  }

  function changePace(text) {
    setForm((f) => ({ ...f, pace: text }));
    const next = parsePace(text);
    if (next !== null) setTyped((t) => ({ ...t, paceSec: next }));
  }

  function dropShape(name) {
    // Keep the distance on screen when swapping a drawn route for a shape.
    if (fromRoute) changeDistance(formatDistance(km));
    setMatchRoute(true);
    route.setShape(name, mapRef.current.getCenter());
  }

  function randomize() {
    const next = randomActivity();
    setTyped({ km: next.km, paceSec: next.paceSec });
    setForm({
      title: next.title,
      distance: formatDistance(next.km),
      pace: formatPace(next.paceSec),
    });
    setMatchRoute(true);
    const names = Object.keys(SHAPES);
    route.setShape(names[Math.floor(Math.random() * names.length)], mapRef.current.getCenter());
  }

  async function choosePhoto(file) {
    const request = ++photoRequest.current;
    setPhotoError("");
    try {
      const photo = await loadPhoto(file);
      if (request === photoRequest.current) setLook((l) => ({ ...l, photo, background: "photo" }));
    } catch (err) {
      if (request === photoRequest.current) setPhotoError(err.message);
    }
  }

  function locate() {
    setMapNote("");
    if (!navigator.geolocation) return setMapNote("This browser can't share your location.");
    navigator.geolocation.getCurrentPosition(
      ({ coords }) => mapRef.current?.moveTo([coords.latitude, coords.longitude]),
      () => setMapNote("Location is blocked or unavailable. Drag the map instead."),
      { timeout: 10_000 },
    );
  }

  async function finish(share) {
    if (errors.distance || errors.pace) {
      setStatus("Fix the highlighted number first.");
      panelRef.current.querySelector('[aria-invalid="true"]')?.focus();
      return;
    }
    try {
      const file = await storyFile(canvasRef.current, storyFilename(title, km));
      if (share) {
        await navigator.share({ files: [file] });
        setStatus("");
      } else {
        saveFile(file);
        setStatus("Image saved. Nice run.");
      }
    } catch (err) {
      if (err.name === "AbortError") return; // share sheet dismissed
      setStatus(share ? "Sharing didn't work. Save the image instead." : `${err.message}. Try again.`);
    }
  }

  const note =
    mapNote ||
    (route.pending && "Finding streets…") ||
    (route.streetsFailed && "No street route there, so that part is a straight line.");

  return (
    <div className="flex flex-col lg:h-dvh lg:min-h-[36rem]">
      <title>Make a run | Fake Fun</title>
      <NavigationBar className="shrink-0 bg-infield md:px-5" />

      <main className="grid min-h-0 flex-1 lg:grid-cols-[22rem_minmax(0,1fr)_minmax(18rem,26rem)]">
        <section aria-label="Route" className="relative isolate h-[55dvh] min-h-96 lg:order-2 lg:h-auto lg:min-h-0">
          <RouteMap ref={mapRef} path={path} fit={route.shape !== null} onAddPoint={route.addPoint} />
          <RouteToolbar route={route} onShape={dropShape} onLocate={locate} />
          <p
            role="status"
            className="pointer-events-none absolute inset-x-3 top-32 z-[1000] mx-auto w-fit rounded-md bg-ink px-4 py-2 text-sm font-semibold text-white empty:hidden sm:top-18"
          >
            {note || null}
          </p>
        </section>

        <section ref={panelRef} aria-label="Details" className="lg:order-1 lg:overflow-y-auto">
          <CustomizePanel
            form={fromRoute ? { ...form, distance: formatDistance(km) } : form}
            errors={errors}
            duration={formatDuration(km, paceSec)}
            comment={believability(km, paceSec)}
            routeKm={drawnKm !== null && !matchRoute ? formatDistance(drawnKm) : null}
            look={look}
            photoError={photoError}
            onTitle={(value) => setForm((f) => ({ ...f, title: value }))}
            onDistance={changeDistance}
            onPace={changePace}
            onUseRouteDistance={() => setMatchRoute(true)}
            onLook={(change) => setLook((l) => ({ ...l, ...change }))}
            onPhoto={choosePhoto}
            onRandomize={randomize}
          />
        </section>

        <section
          aria-label="Story"
          className="flex min-h-0 flex-col items-center justify-center gap-5 bg-track p-5 text-white max-lg:pb-28 lg:order-3"
        >
          <ActivityPreview
            ref={canvasRef}
            activity={activity}
            path={path}
            look={look}
            label={`Story preview: ${title || "Run"}, ${formatDistance(km)} km`}
            className={`aspect-[9/16] w-full max-w-80 lg:h-auto lg:min-h-0 lg:w-auto lg:max-w-full lg:shrink ${look.background === "clear" ? "checkerboard" : ""}`}
          />
          <div className="max-lg:fixed max-lg:inset-x-0 max-lg:bottom-0 max-lg:z-10 max-lg:bg-infield max-lg:p-3 lg:w-full lg:max-w-80">
            <div className="flex gap-3">
              <button type="button" className="btn flex-1 bg-flare text-ink" onClick={() => finish(false)}>
                Save image
              </button>
              {CAN_SHARE && (
                <button type="button" className="btn flex-1 bg-white text-ink" onClick={() => finish(true)}>
                  Share
                </button>
              )}
            </div>
            <p className="pt-2 text-center text-xs">
              By saving or sharing, you agree to the{" "}
              <Link to="/termsofservice" target="_blank" className="font-semibold underline underline-offset-2">
                Terms of Service
              </Link>
              .
            </p>
            <p role="status" className="pt-2 text-center text-sm font-semibold max-lg:empty:hidden lg:min-h-7">
              {status || null}
            </p>
          </div>
        </section>
      </main>
    </div>
  );
}
