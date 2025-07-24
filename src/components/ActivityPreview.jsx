import React, { useRef, useEffect, useState, forwardRef } from "react";
import { exportStravaStyle } from "../services/exportService";

const ActivityPreview = forwardRef(
  ({ activity, backgroundImage, logo }, ref) => {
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
          false // false to skip auto download
        );
      }
    }, [activity, backgroundImage, logoImage]);

    return (
      <div className="bg-gray-100 p-4 rounded shadow">
        <h2 className="text-lg font-semibold mb-2 text-black">Preview</h2>
        <canvas ref={canvasRef} className="border rounded w-full" />
      </div>
    );
  }
);

export default ActivityPreview;
