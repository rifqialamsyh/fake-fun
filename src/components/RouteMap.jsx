import React from "react";
import { MapContainer, TileLayer, Polyline, useMapEvents } from "react-leaflet";
import "leaflet/dist/leaflet.css";

const ORANGE = "#FF5500";
const DEFAULT_POSITION = [-6.2, 106.8167]; // Jakarta, Indonesia

function ClickHandler({ onAddPoint }) {
  useMapEvents({
    click(e) {
      onAddPoint([e.latlng.lat, e.latlng.lng]);
    },
  });
  return null;
}

export default function RouteMap({ points, setPoints }) {
  return (
    <div className="h-auto w-1/2 relative">
      <MapContainer
        center={points.length ? points[0] : DEFAULT_POSITION}
        zoom={13}
        className="h-full w-full"
      >
        <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
        <ClickHandler onAddPoint={(latlng) => setPoints([...points, latlng])} />
        {points.length > 1 && (
          <Polyline positions={points} color={ORANGE} weight={5} />
        )}
      </MapContainer>
      <button
        className="absolute top-4 right-4 z-[1000] px-4 py-2 bg-black text-white rounded"
        onClick={() => setPoints([])}
      >
        Clear Route
      </button>
    </div>
  );
}
