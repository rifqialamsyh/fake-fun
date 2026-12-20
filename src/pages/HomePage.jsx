import { useState } from "react";
import { Link } from "react-router";
import ActivityPreview from "../components/ActivityPreview.jsx";
import Footer from "../components/Footer.jsx";
import Ghost from "../components/Ghost.jsx";
import NavigationBar from "../components/NavigationBar.jsx";
import { formatDistance } from "../controllers/activityController.js";
import { MARATHON_KM } from "../models/activityModel.js";
import { shapePath } from "../services/mapService.js";

const sample = (title, km, paceSec, shape, look) => ({
  activity: { title, km, paceSec },
  path: shapePath(shape, [-6.2, 106.8], km),
  look: { showLogo: false, dim: 0, photo: null, ...look },
});

const SAMPLES = [
  sample("Ran to the fridge", 5.04, 372, "loop", { layout: "centred", background: "black" }),
  sample("Definitely outside", 21.1, 305, "ghost", { layout: "poster", background: "blue" }),
  sample("For my ex", 10, 341, "heart", { layout: "poster", background: "black" }),
];

const STEPS = [
  ["Make a route", "Tap it out on the map, follow real streets, or drop in a heart."],
  ["Choose your numbers", "Set a distance and pace. The time works itself out."],
  ["Save the image", "It's story-sized, with your photo or a transparent background."],
];

/** Track lanes: straight along the bottom, then up round the bend. */
function Lanes() {
  const lanes = Array.from({ length: 6 }, (_, i) => 470 + i * 62);
  const bend = (r) => `M-10 ${170 + r} H980 A${r} ${r} 0 0 0 ${980 + r} 170 V-10`;
  return (
    <svg
      viewBox="0 0 1440 900"
      preserveAspectRatio="xMidYMax slice"
      className="absolute inset-0 h-full w-full"
      aria-hidden="true"
    >
      <path d={`${bend(lanes[0])} H-10 Z`} className="fill-infield" />
      {lanes.map((r) => (
        <path key={r} d={bend(r)} fill="none" stroke="#fff" strokeWidth="4" />
      ))}
    </svg>
  );
}

export default function HomePage() {
  const [km, setKm] = useState(21.1);
  const shown = formatDistance(km);
  // The bigger the claim, the wider the type: 50% to 150% width.
  const stretch = 50 + (km / MARATHON_KM) * 100;

  return (
    <>
      <section className="relative isolate flex min-h-[max(100svh,40rem)] flex-col overflow-hidden bg-track text-white">
        <div className="absolute inset-0 -z-10">
          <Lanes />
        </div>
        <NavigationBar />

        <main className="flex flex-1 flex-col px-5 pt-[4svh] pb-56 md:px-10 md:pb-44">
          <h1 className="font-bold">
            <span className="block text-2xl md:text-4xl">I totally ran</span>
            <span
              className="my-3 block font-track text-[clamp(5.5rem,20vw,18rem)] leading-[0.85] font-extrabold whitespace-nowrap"
              style={{ fontStretch: `${stretch}%` }}
            >
              {shown}
              <span className="ml-[0.15em] text-[0.35em]">km</span>
            </span>
          </h1>

          <div className="mt-6 max-w-md">
            <label htmlFor="km" className="block font-semibold">
              Stretch the truth
            </label>
            <input
              id="km"
              type="range"
              min="1"
              max={MARATHON_KM}
              step="0.1"
              value={km}
              onChange={(e) => setKm(Number(e.target.value))}
              aria-valuetext={`${shown} kilometres`}
              className="mt-2 h-8 w-full"
            />
            <p className="mt-1">Distance you actually ran: 0 km</p>
            <Link to={`/faker?km=${shown}`} className="btn mt-6 bg-flare text-ink">
              Fake this run
            </Link>
          </div>
        </main>

        <div className="jog absolute bottom-[5%] left-[8%] md:left-[42%]">
          <Ghost className="h-36 md:h-52" eyes="var(--color-track)" />
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl items-center gap-12 px-5 py-20 md:px-10 lg:grid-cols-[2fr_3fr] lg:gap-20">
        <div>
          <h2 className="text-3xl font-bold text-balance md:text-4xl">Three steps. That's your workout.</h2>
          <ol className="mt-8 list-decimal space-y-6 pl-6 marker:font-bold marker:text-track">
            {STEPS.map(([name, detail]) => (
              <li key={name} className="pl-2">
                <h3 className="font-bold">{name}</h3>
                <p className="mt-1 max-w-sm">{detail}</p>
              </li>
            ))}
          </ol>
        </div>
        <div className="grid grid-cols-3 gap-3 md:gap-6">
          {SAMPLES.map(({ activity, path, look }) => (
            <ActivityPreview
              key={activity.title}
              activity={activity}
              path={path}
              look={look}
              scale={0.5}
              label={`Example story: ${activity.title}, ${formatDistance(activity.km)} km`}
              className="h-auto w-full"
            />
          ))}
        </div>
      </section>
      <Footer />
    </>
  );
}
