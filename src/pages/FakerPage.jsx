import React, { useRef, useState } from "react";
import CustomizePanel from "../components/CustomizePanel";
import ActivityPreview from "../components/ActivityPreview";
import RouteMap from "../components/RouteMap";
import Footer from "../components/Footer";
import { exportStravaStyle } from "../services/exportService";
import defaultLogo from "../assets/slogo.png";

// Helper to calculate duration in mm:ss from distance and pace
function calculateDuration(distance, pace) {
  if (!distance || !pace) return "";
  const [min, sec] = pace.split(":").map(Number);
  if (isNaN(min) || isNaN(sec)) return "";
  const totalSeconds = Math.round(distance * (min * 60 + sec));
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  return [
    hours.toString().padStart(2, "0"),
    minutes.toString().padStart(2, "0"),
    seconds.toString().padStart(2, "0"),
  ].join(":");
}

function App() {
  const previewRef = useRef(null);

  const [activity, setActivity] = useState({
    route: "Morning Fun",
    distance: 5,
    pace: "5:30",
    duration: "27:30",
    location: "Jakarta",
    backgroundImage: null,
    showLogo: true,
  });

  const [backgroundImage, setBackgroundImage] = useState(null);
  const [routePoints, setRoutePoints] = useState([]); // <--- NEW

  const handleChange = (updated) => {
    let next = { ...activity, ...updated };
    // Always recalculate duration when distance or pace changes
    if ("distance" in updated || "pace" in updated) {
      next.duration = calculateDuration(next.distance, next.pace);
    }
    setActivity(next);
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
        previewRef.current,
        activity,
        backgroundImage,
        activity.showLogo ? defaultLogo : null,
        true
      );
    } else {
      console.error("Canvas not found for export!");
    }
  };

  return (
    <div className="bg-white flex flex-col">
      <a href="/" className="text-white bg-black p-2 rounded m-4 text-center">
        Back to Home
      </a>
      <div className="min-h-screen p-6 flex flex-col gap-4 md:flex-row">
        <RouteMap points={routePoints} setPoints={setRoutePoints} />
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
          logo={activity.showLogo ? defaultLogo : null}
          routePoints={routePoints}
        />
      </div>
      <Footer />
    </div>
  );
}

export default App;
