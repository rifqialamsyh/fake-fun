import { useId } from "react";
import { PHOTO_TYPES } from "../services/photoService.js";

const DISTANCES = [
  ["5", "5 km"],
  ["10", "10 km"],
  ["21.1", "Half"],
  ["42.2", "Full"],
];
const LAYOUTS = [
  ["centred", "Centred"],
  ["poster", "Big route"],
];
const BACKGROUNDS = [
  ["black", "Black"],
  ["blue", "Blue"],
  ["clear", "Transparent"],
];

function Field({ label, error, hint, children, ...input }) {
  const id = useId();
  const note = error || hint;
  return (
    <div>
      <label htmlFor={id} className="mb-1.5 block text-sm font-semibold">
        {label}
      </label>
      <input
        id={id}
        type="text"
        autoComplete="off"
        className="field"
        aria-invalid={Boolean(error)}
        aria-describedby={note ? `${id}-note` : undefined}
        {...input}
      />
      {note && (
        <p id={`${id}-note`} className={`mt-1.5 text-sm ${error ? "font-semibold text-alarm" : ""}`}>
          {note}
        </p>
      )}
      {children}
    </div>
  );
}

function Choices({ legend, name, options, value, onChange, children }) {
  return (
    <fieldset>
      <legend className="mb-1.5 text-sm font-semibold">{legend}</legend>
      <div className="flex flex-wrap gap-2">
        {options.map(([option, label]) => (
          <label key={option} className="choice">
            <input
              type="radio"
              name={name}
              className="sr-only"
              checked={value === option}
              onChange={() => onChange(option)}
            />
            {label}
          </label>
        ))}
        {children}
      </div>
    </fieldset>
  );
}

export default function CustomizePanel({
  form,
  errors,
  duration,
  comment,
  routeKm,
  look,
  photoError,
  onTitle,
  onDistance,
  onPace,
  onUseRouteDistance,
  onLook,
  onPhoto,
  onRandomize,
}) {
  return (
    <form className="space-y-6 p-5" onSubmit={(e) => e.preventDefault()} noValidate>
      <div className="flex items-center justify-between gap-3">
        <h1 className="text-xl font-bold">Your run</h1>
        <button type="button" className="choice" onClick={onRandomize}>
          Make one up for me
        </button>
      </div>

      <Field
        label="Name"
        value={form.title}
        maxLength={60}
        placeholder="Leave empty to hide it"
        onChange={(e) => onTitle(e.target.value)}
      />

      <Field
        label="Distance (km)"
        name="distance"
        inputMode="decimal"
        value={form.distance}
        error={errors.distance}
        onChange={(e) => onDistance(e.target.value)}
      >
        <div className="mt-2 flex flex-wrap gap-2">
          {DISTANCES.map(([value, label]) => (
            <button key={value} type="button" className="choice" onClick={() => onDistance(value)}>
              {label}
            </button>
          ))}
        </div>
        {routeKm && (
          <button
            type="button"
            className="mt-3 text-sm font-semibold text-track underline underline-offset-4"
            onClick={onUseRouteDistance}
          >
            Use the drawn distance, {routeKm} km
          </button>
        )}
      </Field>

      <Field
        label="Pace (min:sec per km)"
        name="pace"
        value={form.pace}
        error={errors.pace}
        onChange={(e) => onPace(e.target.value)}
      />

      <p>
        Time: <output className="font-bold">{duration}</output>
        {comment && <span className="mt-1 block text-sm">{comment}</span>}
      </p>

      <hr className="border-mist" />

      <Choices
        legend="Layout"
        name="layout"
        options={LAYOUTS}
        value={look.layout}
        onChange={(layout) => onLook({ layout })}
      />

      <div>
        <Choices
          legend="Background"
          name="background"
          options={look.photo ? [...BACKGROUNDS, ["photo", "Photo"]] : BACKGROUNDS}
          value={look.background}
          onChange={(background) => onLook({ background })}
        >
          <label className="choice">
            <input
              type="file"
              className="sr-only"
              accept={PHOTO_TYPES.join(",")}
              onChange={(e) => {
                const [file] = e.target.files;
                e.target.value = ""; // so the same file can be picked again
                if (file) onPhoto(file);
              }}
            />
            {look.photo ? "Change photo" : "Add a photo"}
          </label>
        </Choices>
        {photoError && (
          <p role="alert" className="mt-2 text-sm font-semibold text-alarm">
            {photoError}
          </p>
        )}
        {look.background === "photo" && (
          <label className="mt-4 block text-sm font-semibold">
            Darken photo
            <input
              type="range"
              min="0"
              max="80"
              value={look.dim}
              onChange={(e) => onLook({ dim: Number(e.target.value) })}
              className="mt-1 h-8 w-full"
            />
          </label>
        )}
        <p className="mt-2 text-sm">Photos stay on your device.</p>
      </div>

      <label className="flex min-h-11 items-center gap-3 text-sm font-semibold">
        <input
          type="checkbox"
          className="size-5 accent-ink"
          checked={look.showLogo}
          onChange={(e) => onLook({ showLogo: e.target.checked })}
        />
        Show Fake Fun logo
      </label>
    </form>
  );
}
