// A route is either a preset shape or a list of hand-drawn legs.
// The first leg is the starting point; each later leg starts where the last one ended.
export const EMPTY_ROUTE = { legs: [], shape: null };

export const legsPath = (legs) => legs.flatMap((leg, i) => (i ? leg.points.slice(1) : leg.points));

export function routeReducer(state, action) {
  switch (action.type) {
    case "start":
      return { legs: [{ id: action.id, points: [action.point] }], shape: null };
    case "add": {
      // `path` is what's on screen now, so drawing can continue from a preset shape.
      const legs = state.shape ? [{ id: `${action.id}-shape`, points: action.path }] : state.legs;
      const from = legs.at(-1).points.at(-1);
      return { legs: [...legs, { id: action.id, points: [from, action.point] }], shape: null };
    }
    case "snap": {
      const i = state.legs.findIndex((leg) => leg.id === action.id);
      if (i < 1) return state; // undone or cleared while the request was running
      const legs = [...state.legs];
      legs[i] = { ...legs[i], points: action.points };
      // Pull the neighbours onto the street too, so the line stays in one piece.
      const prev = legs[i - 1];
      legs[i - 1] = { ...prev, points: [...prev.points.slice(0, -1), action.points[0]] };
      const next = legs[i + 1];
      if (next) {
        legs[i + 1] = { ...next, points: [action.points.at(-1), ...next.points.slice(1)] };
      }
      return { ...state, legs };
    }
    case "shape":
      return { legs: [], shape: { name: action.name, center: action.center } };
    case "undo":
      return state.shape ? EMPTY_ROUTE : { ...state, legs: state.legs.slice(0, -1) };
    case "clear":
      return EMPTY_ROUTE;
    default:
      return state;
  }
}
