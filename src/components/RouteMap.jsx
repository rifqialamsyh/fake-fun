import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { useEffect, useEffectEvent, useImperativeHandle, useRef } from "react";
import { ROUTE_COLOR } from "../services/exportService.js";

const JAKARTA = [-6.2, 106.8167];

/** A thin wrapper around Leaflet. `fit` keeps the whole path in view as it changes. */
export default function RouteMap({ ref, path, fit, onAddPoint }) {
  const nodeRef = useRef(null);
  const mapRef = useRef(null);
  const layersRef = useRef(null);

  const handleClick = useEffectEvent((e) => {
    const { lat, lng } = e.latlng.wrap();
    onAddPoint([lat, lng]);
  });

  useEffect(() => {
    const map = L.map(nodeRef.current, { center: JAKARTA, zoom: 14, zoomControl: false });
    L.control.zoom({ position: "bottomright" }).addTo(map);
    L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
      maxZoom: 19,
      attribution:
        '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a>, routing by <a href="https://routing.openstreetmap.de/about.html" target="_blank" rel="noopener">FOSSGIS</a>',
    }).addTo(map);
    layersRef.current = {
      casing: L.polyline([], { color: "#fff", weight: 9, interactive: false }).addTo(map),
      line: L.polyline([], { color: ROUTE_COLOR, weight: 5, interactive: false }).addTo(map),
      dots: L.layerGroup().addTo(map),
    };
    map.on("click", (e) => handleClick(e));
    mapRef.current = map;

    const observer = new ResizeObserver(() => map.invalidateSize({ pan: false }));
    observer.observe(nodeRef.current);
    return () => {
      observer.disconnect();
      map.remove();
    };
  }, []);

  useEffect(() => {
    const { casing, line, dots } = layersRef.current;
    casing.setLatLngs(path);
    line.setLatLngs(path);
    dots.clearLayers();
    const ends = path.length > 1 ? [path[0], path.at(-1)] : path;
    for (const [i, point] of ends.entries()) {
      L.circleMarker(point, {
        radius: 6,
        weight: 3,
        color: i === ends.length - 1 ? ROUTE_COLOR : "#0F2447",
        fillColor: "#fff",
        fillOpacity: 1,
        interactive: false,
      }).addTo(dots);
    }
    if (fit && path.length > 1) {
      // Leaves room for the toolbar along the top.
      mapRef.current.fitBounds(line.getBounds(), {
        paddingTopLeft: [32, 84],
        paddingBottomRight: [32, 72],
        animate: false,
      });
    }
  }, [path, fit]);

  useImperativeHandle(
    ref,
    () => ({
      getCenter() {
        const { lat, lng } = mapRef.current.getCenter().wrap();
        return [lat, lng];
      },
      moveTo: (point) => mapRef.current.setView(point, 15),
    }),
    [],
  );

  return (
    <div
      ref={nodeRef}
      role="application"
      aria-label="Route map. Click to add points, or use the shape buttons."
      className="route-map h-full w-full"
    />
  );
}
