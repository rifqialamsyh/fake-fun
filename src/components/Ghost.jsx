import { GHOST_BOX, GHOST_PATH } from "../assets/ghostPath.js";

const { x, y, w, h } = GHOST_BOX;

// `eyes` fills the eye holes, for when there is something busy behind them.
const Ghost = ({ eyes, ...props }) => (
  <svg viewBox={`${x} ${y} ${w} ${h}`} fill="currentColor" fillRule="evenodd" aria-hidden="true" {...props}>
    {eyes && <path d="M538 265h160v110H538z" fill={eyes} />}
    <path d={GHOST_PATH} />
  </svg>
);

export default Ghost;
