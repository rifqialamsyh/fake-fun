import React, { useRef, useState } from "react";
import CustomizePanel from "./components/CustomizePanel";
import ActivityPreview from "./components/ActivityPreview";
import { exportStravaStyle } from "./services/exportService";
import defaultLogo from "./assets/slogo.png"; // Make sure you have this file

function App() {
  const previewRef = useRef(null);

  const [activity, setActivity] = useState({
    route: "Morning Fun",
    distance: 5,
    pace: "5:30",
    duration: "27:30",
    location: "Jakarta",
    backgroundImage: null,
    showLogo: true, // toggle switch for logo
  });

  const [backgroundImage, setBackgroundImage] = useState(null);
  const canvasRef = useRef(null);

  const handleChange = (updated) => {
    setActivity((prev) => ({ ...prev, ...updated }));
  };

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    const img = new Image();
    img.onload = () => setBackgroundImage(img);
    img.src = URL.createObjectURL(file);
  };

  const handleExport = () => {
    if (previewRef.current) {
      exportStravaStyle(
        previewRef.current, // This should be the canvas element
        activity,
        backgroundImage,
        activity.showLogo ? defaultLogo : null, // <-- FIXED
        true // shouldDownload
      );
    } else {
      console.error("Canvas not found for export!");
    }
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-6 bg-gray-100 min-h-screen">
      <CustomizePanel
        activity={activity}
        onChange={handleChange}
        onImageUpload={handleImageUpload}
        onExport={handleExport}
      />
      <ActivityPreview
        ref={previewRef}
        activity={activity}
        backgroundImage={backgroundImage}
        logo={activity.showLogo ? defaultLogo : null} // <-- FIXED
      />
    </div>
  );
}

export default App;
