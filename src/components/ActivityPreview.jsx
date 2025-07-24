import React, { useRef, useEffect, useState, forwardRef } from "react";
import { exportStravaStyle } from "../services/exportService";

const ActivityPreview = forwardRef(
  ({ activity, backgroundImage, logo, routePoints }, ref) => {
    const canvasRef = useRef(null);
    const [logoImage, setLogoImage] = useState(null);

    // Expose the canvas to parent via ref
    React.useImperativeHandle(ref, () => canvasRef.current);

    useEffect(() => {
      if (logo) {
        const img = new window.Image();
        img.src = logo;
        img.onload = () => setLogoImage(img);
        img.onerror = () => setLogoImage(null);
      } else {
        setLogoImage(null);
      }
    }, [logo]);

    useEffect(() => {
      if (activity && canvasRef.current) {
        exportStravaStyle(
          canvasRef.current,
          activity,
          backgroundImage,
          logoImage,
          false, // false to skip auto download
          routePoints // <--- PASS ROUTE POINTS
        );
      }
    }, [activity, backgroundImage, logoImage, routePoints]);

    return (
      <div
        className="bg-white p-4 rounded shadow max-w-full overflow-auto align-middle"
        // style={{ boxSizing: "border-box", maxWidth: 400 }}
      >
        <h2 className="text-lg font-semibold mb-2 text-white bg-black p-2 rounded">
          Preview
        </h2>
        <div style={{ width: "100%", maxWidth: 360, margin: "0 auto" }}>
          <canvas
            ref={canvasRef}
            className="border rounded w-full h-auto"
            style={{
              display: "block",
              width: "100%",
              height: "auto",
              maxWidth: "100%",
            }}
            width={600}
            height={1067}
          />
        </div>
      </div>
    );
  }
);

export default ActivityPreview;
