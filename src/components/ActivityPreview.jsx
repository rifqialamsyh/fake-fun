import { useEffect, useImperativeHandle, useRef, useState } from "react";
import { drawStory, loadStoryFont, STORY_H, STORY_W } from "../services/exportService.js";

/** The story itself. `scale` shrinks the canvas for places that only show a thumbnail. */
export default function ActivityPreview({ ref, activity, path, look, scale = 1, label, className = "" }) {
  const canvasRef = useRef(null);
  const [fontReady, setFontReady] = useState(null);
  const { title } = activity;

  useImperativeHandle(ref, () => canvasRef.current, []);

  useEffect(() => {
    let stale = false;
    // A new object each time, so a title that needs extra glyphs is drawn again.
    loadStoryFont(title).then(() => !stale && setFontReady({}));
    return () => {
      stale = true;
    };
  }, [title]);

  useEffect(() => {
    if (fontReady) drawStory(canvasRef.current, { activity, path, look });
  }, [fontReady, activity, path, look]);

  return (
    <canvas
      ref={canvasRef}
      width={STORY_W * scale}
      height={STORY_H * scale}
      role="img"
      aria-label={label}
      className={className}
    />
  );
}
