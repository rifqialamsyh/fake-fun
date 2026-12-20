import { useMemo, useReducer, useRef, useState } from "react";
import { pathKm, shapePath, streetLeg } from "../services/mapService.js";
import { EMPTY_ROUTE, legsPath, routeReducer } from "./routeReducer.js";

/** The route on the map. `km` sizes preset shapes, so they grow as the distance changes. */
export function useRoute(km) {
  const [route, dispatch] = useReducer(routeReducer, EMPTY_ROUTE);
  const [followStreets, setFollowStreets] = useState(false);
  const [pending, setPending] = useState(0);
  const [streetsFailed, setStreetsFailed] = useState(false);
  const nextId = useRef(0);

  const { legs, shape } = route;
  const path = useMemo(
    () => (shape ? shapePath(shape.name, shape.center, km) : legsPath(legs)),
    [shape, legs, km],
  );

  async function addPoint(point) {
    const id = ++nextId.current;
    if (!path.length) return dispatch({ type: "start", id, point });
    dispatch({ type: "add", id, point, path }); // straight line now, streets when they arrive
    if (!followStreets) return;
    setPending((n) => n + 1);
    try {
      dispatch({ type: "snap", id, points: await streetLeg(path.at(-1), point) });
      setStreetsFailed(false);
    } catch {
      setStreetsFailed(true);
    } finally {
      setPending((n) => n - 1);
    }
  }

  return {
    path,
    shape,
    drawnKm: !shape && path.length > 1 ? pathKm(path) : null,
    followStreets,
    setFollowStreets(on) {
      setStreetsFailed(false);
      setFollowStreets(on);
    },
    pending: pending > 0,
    streetsFailed,
    addPoint,
    setShape: (name, center) => dispatch({ type: "shape", name, center }),
    undo: () => dispatch({ type: "undo" }),
    clear: () => dispatch({ type: "clear" }),
  };
}
