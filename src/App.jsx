import React, { useState, useRef, useEffect } from "react";
import {
  Download,
  Play,
  RotateCcw,
  MapPin,
  Clock,
  Zap,
  TrendingUp,
  Settings,
} from "lucide-react";

import logo from "./assets/slogo.png";

const RunningActivityApp = () => {
  const [activity, setActivity] = useState({
    distance: 5.2,
    duration: "28:45",
    pace: "5:32",
    calories: 412,
    elevation: 45,
    heartRate: 156,
    date: new Date().toLocaleDateString(),
    route: "Morning Run",
    location: "Tebet, Jakarta",
  });

  const [isGenerating, setIsGenerating] = useState(false);
  const [showCustomize, setShowCustomize] = useState(false);
  const [backgroundImage, setBackgroundImage] = useState(null);
  const [imageFile, setImageFile] = useState(null);
  const canvasRef = useRef(null);
  const mapCanvasRef = useRef(null);
  const fileInputRef = useRef(null);

  // Auto-calculate duration when distance or pace changes
  useEffect(() => {
    try {
      const [paceMin, paceSec] = activity.pace.split(":").map(Number);
      if (isNaN(paceMin) || isNaN(paceSec)) return;

      const paceInMinutes = paceMin + (paceSec || 0) / 60;
      const totalMinutes = activity.distance * paceInMinutes;
      const hours = Math.floor(totalMinutes / 60);
      const minutes = Math.floor(totalMinutes % 60);
      const seconds = Math.floor((totalMinutes % 1) * 60);

      const newDuration =
        hours > 0
          ? `${hours}:${minutes.toString().padStart(2, "0")}:${seconds
              .toString()
              .padStart(2, "0")}`
          : `${minutes}:${seconds.toString().padStart(2, "0")}`;

      if (newDuration !== activity.duration) {
        setActivity((prev) => ({ ...prev, duration: newDuration }));
      }
    } catch (error) {
      console.error("Error calculating duration:", error);
    }
  }, [activity.distance, activity.pace]);

  // Auto-calculate calories when distance changes
  useEffect(() => {
    try {
      const newCalories = Math.round(
        activity.distance * 65 + Math.random() * 20
      );
      if (newCalories !== activity.calories && !isNaN(newCalories)) {
        setActivity((prev) => ({ ...prev, calories: newCalories }));
      }
    } catch (error) {
      console.error("Error calculating calories:", error);
    }
  }, [activity.distance]);

  const generateRandomActivity = () => {
    setIsGenerating(true);

    setTimeout(() => {
      const distances = [3.2, 5.0, 5.2, 8.1, 10.0, 13.1, 16.2, 21.1];
      const locations = [
        "Tebet, Jakarta",
        "Senayan, Jakarta",
        "Kemang, Jakarta",
        "Menteng, Jakarta",
        "Kelapa Gading, Jakarta",
        "PIK, Jakarta",
        "Pondok Indah, Jakarta",
        "Serpong, Tangerang",
        "BSD City, Tangerang",
        "Bogor City Center",
        "Depok Town Square",
        "Bekasi Timur",
      ];

      const routes = [
        "Morning Run",
        "Evening Jog",
        "Weekend Long Run",
        "Speed Training",
        "Recovery Run",
        "Hill Workout",
        "Interval Training",
        "Easy Run",
        "Tempo Run",
        "Fartlek Session",
      ];

      const distance = distances[Math.floor(Math.random() * distances.length)];
      const paceMinutes = Math.floor(Math.random() * 3) + 4; // 4-6 minutes
      const paceSeconds = Math.floor(Math.random() * 60);

      setActivity({
        distance: distance,
        pace: `${paceMinutes}:${paceSeconds.toString().padStart(2, "0")}`,
        calories: Math.floor(distance * 65 + Math.random() * 30),
        elevation: Math.floor(Math.random() * 150) + 10,
        heartRate: Math.floor(Math.random() * 40) + 140,
        date: new Date().toLocaleDateString(),
        route: routes[Math.floor(Math.random() * routes.length)],
        location: locations[Math.floor(Math.random() * locations.length)],
        duration: "0:00", // Will be auto-calculated
      });

      setIsGenerating(false);
    }, 1500);
  };

  const drawRouteMap = (ctx, width, height, location) => {
    // Background - map style
    const gradient = ctx.createLinearGradient(0, 0, width, height);
    gradient.addColorStop(0, "#2d3748");
    gradient.addColorStop(1, "#1a202c");
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, width, height);

    // Draw street grid pattern based on location
    ctx.strokeStyle = "#4a5568";
    ctx.lineWidth = 1;

    // Create a realistic street pattern
    const gridSize = 25;
    for (let i = 0; i < width; i += gridSize) {
      ctx.beginPath();
      ctx.moveTo(i, 0);
      ctx.lineTo(i, height);
      ctx.stroke();
    }
    for (let i = 0; i < height; i += gridSize) {
      ctx.beginPath();
      ctx.moveTo(0, i);
      ctx.lineTo(width, i);
      ctx.stroke();
    }

    // Add some "buildings" blocks
    ctx.fillStyle = "#2d3748";
    for (let i = 0; i < 8; i++) {
      const x = Math.random() * (width - 60);
      const y = Math.random() * (height - 60);
      const w = 30 + Math.random() * 30;
      const h = 30 + Math.random() * 30;
      ctx.fillRect(x, y, w, h);
    }

    // Generate route path - circular with variations
    ctx.strokeStyle = "#e53e3e";
    ctx.lineWidth = 5;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";

    const points = [];
    const numPoints = 60;
    const centerX = width / 2;
    const centerY = height / 2;
    const baseRadius = Math.min(width, height) * 0.25;

    // Create route based on distance (longer routes = bigger circles)
    const routeRadius = baseRadius + activity.distance * 8;

    for (let i = 0; i < numPoints; i++) {
      const angle = (i / numPoints) * Math.PI * 2;
      const variation = Math.sin(i * 0.3) * 15 + Math.cos(i * 0.7) * 10;
      const x = centerX + Math.cos(angle) * (routeRadius + variation);
      const y = centerY + Math.sin(angle) * (routeRadius * 0.8 + variation);

      // Keep points within bounds
      points.push([
        Math.max(20, Math.min(width - 20, x)),
        Math.max(20, Math.min(height - 20, y)),
      ]);
    }

    // Draw the route
    ctx.beginPath();
    ctx.moveTo(points[0][0], points[0][1]);
    for (let i = 1; i < points.length; i++) {
      ctx.lineTo(points[i][0], points[i][1]);
    }
    ctx.closePath();
    ctx.stroke();

    // Add route direction arrows
    ctx.fillStyle = "#e53e3e";
    for (let i = 0; i < points.length; i += 15) {
      const [x, y] = points[i];
      const nextPoint = points[i + 1] || points[0];
      const angle = Math.atan2(nextPoint[1] - y, nextPoint[0] - x);

      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(angle);
      ctx.beginPath();
      ctx.moveTo(-5, -3);
      ctx.lineTo(5, 0);
      ctx.lineTo(-5, 3);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }

    // Start point (green)
    ctx.fillStyle = "#38a169";
    ctx.beginPath();
    ctx.arc(points[0][0], points[0][1], 8, 0, 2 * Math.PI);
    ctx.fill();
    ctx.fillStyle = "#ffffff";
    ctx.font = "bold 10px Montserrat";
    ctx.textAlign = "center";
    ctx.fillText("S", points[0][0], points[0][1] + 3);

    // End point (red) - slightly offset from start for visibility
    const endIndex = Math.floor(points.length * 0.95);
    ctx.fillStyle = "#e53e3e";
    ctx.beginPath();
    ctx.arc(points[endIndex][0], points[endIndex][1], 8, 0, 2 * Math.PI);
    ctx.fill();
    ctx.fillStyle = "#ffffff";
    ctx.fillText("F", points[endIndex][0], points[endIndex][1] + 3);

    // Add location label
    ctx.fillStyle = "#ffffff";
    ctx.font = "bold 14px Montserrat";
    ctx.textAlign = "center";
    ctx.fillText(location, width / 2, 25);
  };

  const exportActivity = () => {
    try {
      const canvas = canvasRef.current;
      if (!canvas) {
        console.error("Canvas not found");
        return;
      }

      const ctx = canvas.getContext("2d");
      if (!ctx) {
        console.error("Cannot get canvas context");
        return;
      }

      // Set canvas size for high quality export
      canvas.width = 800;
      canvas.height = 1200;

      // Background gradient
      const gradient = ctx.createLinearGradient(0, 0, 0, canvas.height);
      gradient.addColorStop(0, "#1a365d");
      gradient.addColorStop(0.5, "#2d3748");
      gradient.addColorStop(1, "#1a202c");
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Header
      ctx.fillStyle = "#ffffff";
      ctx.font = "bold 36px Montserrat";
      ctx.textAlign = "center";
      ctx.fillText("🏃‍♂️ Running Activity", canvas.width / 2, 60);

      ctx.font = "20px Montserrat";
      ctx.fillStyle = "#a0aec0";
      ctx.fillText(activity.date, canvas.width / 2, 95);

      // Route name with background
      ctx.fillStyle = "#4299e1";
      ctx.fillRect(50, 115, canvas.width - 100, 50);
      ctx.fillStyle = "#ffffff";
      ctx.font = "bold 28px Montserrat";
      ctx.fillText(activity.route, canvas.width / 2, 145);

      // Location
      ctx.fillStyle = "#a0aec0";
      ctx.font = "18px Montserrat";
      ctx.fillText(`📍 ${activity.location}`, canvas.width / 2, 185);

      // Map area with route
      const mapX = 50;
      const mapY = 210;
      const mapWidth = canvas.width - 100;
      const mapHeight = 350;

      // Map border
      ctx.strokeStyle = "#4a5568";
      ctx.lineWidth = 3;
      ctx.strokeRect(mapX, mapY, mapWidth, mapHeight);

      ctx.save();
      ctx.translate(mapX, mapY);
      ctx.rect(0, 0, mapWidth, mapHeight);
      ctx.clip();
      drawRouteMap(ctx, mapWidth, mapHeight, activity.location);
      ctx.restore();

      // Stats section with better spacing
      const statsStartY = 600;

      // Main stats (Distance and Time) - larger
      ctx.fillStyle = "#ffffff";
      ctx.font = "bold 72px Montserrat";
      ctx.textAlign = "center";
      ctx.fillText(activity.distance.toFixed(1), canvas.width / 4, statsStartY);
      ctx.font = "96px Montserrat";
      ctx.fillStyle = "#a0aec0";
      ctx.fillText("DISTANCE (KM)", canvas.width / 4, statsStartY + 30);

      ctx.fillStyle = "#ffffff";
      ctx.font = "bold 72px Montserrat";
      ctx.fillText(activity.duration, (canvas.width / 4) * 3, statsStartY);
      ctx.font = "96px Montserrat";
      ctx.fillStyle = "#a0aec0";
      ctx.fillText("TIME", (canvas.width / 4) * 3, statsStartY + 30), "s";

      // Secondary stats
      const secondRowY = statsStartY + 120;

      // Pace
      ctx.fillStyle = "#4299e1";
      ctx.font = "bold 72px Montserrat";
      ctx.fillText(activity.pace, canvas.width / 4, secondRowY);
      ctx.font = "96px Montserrat";
      ctx.fillStyle = "#a0aec0";
      ctx.fillText("AVG PACE (MIN/KM)", canvas.width / 4, secondRowY + 30);

      // Calories
      ctx.fillStyle = "#ed8936";
      ctx.font = "bold 72px Montserrat";
      ctx.fillText(
        `🔥 ${activity.calories}`,
        (canvas.width / 4) * 3,
        secondRowY
      );
      ctx.font = "24px Montserrat";
      ctx.fillStyle = "#a0aec0";
      ctx.fillText("CALORIES", (canvas.width / 4) * 3, secondRowY + 30);

      // Third row stats
      const thirdRowY = secondRowY + 120;

      // Heart Rate
      ctx.fillStyle = "#e53e3e";
      ctx.font = "bold 42px Montserrat";
      ctx.fillText(`❤️ ${activity.heartRate}`, canvas.width / 4, thirdRowY);
      ctx.font = "16px Montserrat";
      ctx.fillStyle = "#a0aec0";
      ctx.fillText("AVG HEART RATE (BPM)", canvas.width / 4, thirdRowY + 30);

      // Elevation
      ctx.fillStyle = "#38a169";
      ctx.font = "bold 42px Montserrat";
      ctx.fillText(
        `⛰️ ${activity.elevation}m`,
        (canvas.width / 4) * 3,
        thirdRowY
      );
      ctx.font = "16px Montserrat";
      ctx.fillStyle = "#a0aec0";
      ctx.fillText("ELEVATION GAIN", (canvas.width / 4) * 3, thirdRowY + 30);

      // Footer with app branding
      ctx.fillStyle = "#718096";
      ctx.font = "16px Montserrat";
      ctx.textAlign = "center";
      ctx.fillText(
        "Generated by Running Activity Tracker",
        canvas.width / 2,
        canvas.height - 40
      );
      ctx.fillText(
        "Keep running, keep improving! 🏃‍♂️💪",
        canvas.width / 2,
        canvas.height - 20
      );

      // Wait a moment for rendering to complete
      setTimeout(() => {
        try {
          // Download the image
          const link = document.createElement("a");
          link.download = `running-${activity.route
            .replace(/\s+/g, "-")
            .toLowerCase()}-${activity.date.replace(/\//g, "-")}.png`;
          link.href = canvas.toDataURL("image/png", 1.0);
          document.body.appendChild(link);
          link.click();
          document.body.removeChild(link);
        } catch (downloadError) {
          console.error("Error downloading image:", downloadError);
          alert("Download failed. Please try again.");
        }
      }, 100);
    } catch (error) {
      console.error("Error exporting activity:", error);
      alert("Export failed. Please try again.");
    }
  };

  const handleInputChange = (field, value) => {
    setActivity((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleImageUpload = (event) => {
    const file = event.target.files[0];
    if (file) {
      setImageFile(file);
      const reader = new FileReader();
      reader.onload = (e) => {
        const img = new Image();
        img.onload = () => {
          setBackgroundImage(img);
        };
        img.src = e.target.result;
      };
      reader.readAsDataURL(file);
    }
  };

  const removeBackgroundImage = () => {
    setBackgroundImage(null);
    setImageFile(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const drawChessBackground = (ctx, width, height) => {
    const squareSize = 30;
    for (let row = 0; row < Math.ceil(height / squareSize); row++) {
      for (let col = 0; col < Math.ceil(width / squareSize); col++) {
        ctx.fillStyle = (row + col) % 2 === 0 ? "#ffffff" : "#000000";
        ctx.fillRect(
          col * squareSize,
          row * squareSize,
          squareSize,
          squareSize
        );
      }
    }
  };

  const drawRouteShape = (ctx, centerX, centerY, size) => {
    ctx.strokeStyle = "#ff4500";
    ctx.lineWidth = 6;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";

    ctx.beginPath();

    // Extended, more detailed path (added more points, and longer vertically)
    const routePoints = [
      [centerX - size * 0.2, centerY + size * 0.5],
      [centerX - size * 0.3, centerY + size * 0.3],
      [centerX - size * 0.4, centerY + size * 0.1],
      [centerX - size * 0.3, centerY],
      [centerX - size * 0.2, centerY - size * 0.2],
      [centerX - size * 0.1, centerY - size * 0.4],
      [centerX, centerY - size * 0.6],
      [centerX + size * 0.2, centerY - size * 0.5],
      [centerX + size * 0.3, centerY - size * 0.3],
      [centerX + size * 0.4, centerY - size * 0.1],
      [centerX + size * 0.3, centerY + size * 0.1],
      [centerX + size * 0.2, centerY + size * 0.3],
      [centerX, centerY + size * 0.5],
      [centerX - size * 0.1, centerY + size * 0.4],
      [centerX - size * 0.2, centerY + size * 0.5],
      [centerX - size * 0.3, centerY + size * 0.3],
      [centerX - size * 0.4, centerY + size * 0.1],
      [centerX + size * 0.3, centerY - size * 0.3],
      [centerX + size * 0.4, centerY - size * 0.1],
      [centerX + size * 0.3, centerY + size * 0.1],
      [centerX + size * 0.2, centerY + size * 0.3],
      [centerX - size * 0.2, centerY + size * 0.5], // closing the loop
    ];

    ctx.moveTo(...routePoints[0]);
    for (let i = 1; i < routePoints.length; i++) {
      ctx.lineTo(...routePoints[i]);
    }

    ctx.stroke();
  };

  const exportStravaStyle = () => {
    try {
      const canvas = canvasRef.current;
      if (!canvas) {
        console.error("Canvas not found");
        return;
      }

      const ctx = canvas.getContext("2d");
      if (!ctx) {
        console.error("Cannot get canvas context");
        return;
      }

      // Set canvas size to match the reference (Instagram story format)
      canvas.width = 600;
      canvas.height = 1067; // 9:16 aspect ratio

      if (backgroundImage) {
        // Draw background image (cover style)
        const imgAspect = backgroundImage.width / backgroundImage.height;
        const canvasAspect = canvas.width / canvas.height;

        let drawWidth,
          drawHeight,
          offsetX = 0,
          offsetY = 0;

        if (imgAspect > canvasAspect) {
          drawHeight = canvas.height;
          drawWidth = drawHeight * imgAspect;
          offsetX = (canvas.width - drawWidth) / 2;
        } else {
          drawWidth = canvas.width;
          drawHeight = drawWidth / imgAspect;
          offsetY = (canvas.height - drawHeight) / 2;
        }

        ctx.drawImage(backgroundImage, offsetX, offsetY, drawWidth, drawHeight);
      } else {
        // Chess pattern background (default when no image)
        drawChessBackground(ctx, canvas.width, canvas.height);
      }

      // Add dark overlay for better text visibility
      ctx.fillStyle = "rgba(0, 0, 0, 0.4)";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      const centerX = canvas.width / 2;
      let currentY = 200;

      // Distance
      ctx.fillStyle = "#ffffff";
      ctx.font = "bold 32px Montserrat";
      ctx.textAlign = "center";
      ctx.fillText("Distance", centerX, currentY);

      currentY += 70;
      ctx.font = "bold 64px Montserrat";
      ctx.fillText(`${activity.distance} km`, centerX, currentY);

      // Pace
      currentY += 100;
      ctx.font = "bold 32px Montserrat";
      ctx.fillText("Pace", centerX, currentY);

      currentY += 70;
      ctx.font = "bold 64px Montserrat";
      ctx.fillText(`${activity.pace} /km`, centerX, currentY);

      // Time
      currentY += 100;
      ctx.font = "bold 32px Montserrat";
      ctx.fillText("Time", centerX, currentY);

      currentY += 70;
      ctx.font = "bold 64px Montserrat";
      // Convert "mm:ss" or "hh:mm:ss" into "25m 23s" format
      let [min, sec] = activity.duration.split(":");
      let formattedTime = "";

      if (activity.duration.split(":").length === 3) {
        const [hr, m, s] = activity.duration.split(":");
        formattedTime = `${parseInt(hr)}h ${parseInt(m)}m ${parseInt(s)}s`;
      } else {
        formattedTime = `${parseInt(min)}m ${parseInt(sec)}s`;
      }

      ctx.fillText(formattedTime, centerX, currentY);

      // Route visualization
      currentY += 120;
      drawRouteShape(ctx, centerX, currentY, 80);

      // STRAVA branding at bottom
      // ctx.fillStyle = "#ffffff";
      // ctx.font = "bold 48px Montserrat";
      // ctx.textAlign = "center";
      // ctx.fillText("STRAVA", centerX, canvas.height - 60);
      const logoImage = new Image();
      logoImage.src = logo;

      logoImage.onload = () => {
        const logoWidth = 204;
        const logoHeight = 84;
        ctx.drawImage(
          logoImage,
          centerX - logoWidth / 2,
          canvas.height - 150,
          logoWidth,
          logoHeight
        );

        // Trigger the download after logo is drawn
        setTimeout(() => {
          try {
            const link = document.createElement("a");
            link.download = `strava-story-${activity.route
              .replace(/\s+/g, "-")
              .toLowerCase()}-${Date.now()}.png`;
            link.href = canvas.toDataURL("image/png", 1.0);
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
          } catch (downloadError) {
            console.error(
              "Error downloading Strava style image:",
              downloadError
            );
            alert("Download failed. Please try again.");
          }
        }, 100);
      };

      logoImage.onerror = () => {
        console.error("Failed to load logo image.");
      };

      // Wait a moment for rendering to complete
      setTimeout(() => {
        try {
          // Download the image
          const link = document.createElement("a");
          link.download = `strava-story-${activity.route
            .replace(/\s+/g, "-")
            .toLowerCase()}-${Date.now()}.png`;
          link.href = canvas.toDataURL("image/png", 1.0);
          document.body.appendChild(link);
          link.click();
          document.body.removeChild(link);
        } catch (downloadError) {
          console.error("Error downloading Strava style image:", downloadError);
          alert("Download failed. Please try again.");
        }
      }, 100);
    } catch (error) {
      console.error("Error exporting Strava style:", error);
      alert("Export failed. Please try again.");
    }
  };

  const formatPaceInput = (value) => {
    // Auto-format pace input (e.g., "530" becomes "5:30")
    const numbers = value.replace(/[^\d]/g, "");
    if (numbers.length >= 3) {
      const minutes = numbers.slice(0, -2);
      const seconds = numbers.slice(-2);
      return `${minutes}:${seconds}`;
    }
    return value;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 p-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-5xl font-bold text-white mb-2">
            🏃‍♂️ Running Activity Tracker
          </h1>
          <p className="text-slate-300 text-lg">
            Create realistic running activities with customizable routes and
            auto-calculated stats
          </p>
        </div>

        {/* Control Panel */}
        <div className="bg-slate-800/60 backdrop-blur-sm rounded-xl p-6 mb-8 border border-slate-600">
          <div className="flex flex-wrap gap-4 justify-center mb-4">
            <button
              onClick={generateRandomActivity}
              disabled={isGenerating}
              className="flex items-center gap-2 bg-green-600 hover:bg-green-700 disabled:bg-green-800 text-white px-8 py-4 rounded-lg font-semibold transition-all transform hover:scale-105 shadow-lg"
            >
              {isGenerating ? (
                <RotateCcw className="w-5 h-5 animate-spin" />
              ) : (
                <Play className="w-5 h-5" />
              )}
              {isGenerating
                ? "Generating Activity..."
                : "Generate Random Activity"}
            </button>

            <button
              onClick={() => setShowCustomize(!showCustomize)}
              className="flex items-center gap-2 bg-purple-600 hover:bg-purple-700 text-white px-8 py-4 rounded-lg font-semibold transition-all transform hover:scale-105 shadow-lg"
            >
              <Settings className="w-5 h-5" />
              {showCustomize ? "Hide" : "Show"} Customization
            </button>

            <button
              onClick={() => fileInputRef.current?.click()}
              className="flex items-center gap-2 bg-orange-600 hover:bg-orange-700 text-white px-8 py-4 rounded-lg font-semibold transition-all transform hover:scale-105 shadow-lg"
            >
              📷 Upload Background Photo
            </button>
          </div>

          <div className="flex flex-wrap gap-4 justify-center">
            <button
              onClick={exportActivity}
              className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-lg font-semibold transition-all transform hover:scale-105 shadow-lg"
            >
              <Download className="w-5 h-5" />
              Export Full Activity
            </button>

            <button
              onClick={exportStravaStyle}
              className="flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white px-8 py-4 rounded-lg font-semibold transition-all transform hover:scale-105 shadow-lg"
            >
              📱 Export Strava Style
            </button>
          </div>

          {/* Hidden file input */}
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleImageUpload}
            style={{ display: "none" }}
          />

          {/* Background image preview */}
          {backgroundImage && (
            <div className="mt-4 p-4 bg-slate-700/50 rounded-lg">
              <div className="flex items-center justify-between mb-2">
                <span className="text-white font-medium">
                  Background Photo:
                </span>
                <button
                  onClick={removeBackgroundImage}
                  className="text-red-400 hover:text-red-300 font-medium"
                >
                  Remove
                </button>
              </div>
              <img
                src={backgroundImage.src}
                alt="Background"
                className="w-32 h-32 object-cover rounded-lg"
              />
            </div>
          )}
        </div>

        {/* Customization Panel */}
        {showCustomize && (
          <div className="bg-slate-800/60 backdrop-blur-sm rounded-xl p-6 mb-8 border border-slate-600">
            <h3 className="text-xl font-bold text-white mb-4">
              🎛️ Customize Your Activity
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">
                  Route Name
                </label>
                <input
                  type="text"
                  value={activity.route}
                  onChange={(e) => handleInputChange("route", e.target.value)}
                  className="w-full bg-slate-700 border border-slate-600 rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="e.g., Morning Run"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">
                  Location (City, Area)
                </label>
                <input
                  type="text"
                  value={activity.location}
                  onChange={(e) =>
                    handleInputChange("location", e.target.value)
                  }
                  className="w-full bg-slate-700 border border-slate-600 rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="e.g., Tebet, Jakarta"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">
                  Distance (km)
                </label>
                <input
                  type="number"
                  step="0.1"
                  min="0.1"
                  max="100"
                  value={activity.distance}
                  onChange={(e) =>
                    handleInputChange(
                      "distance",
                      parseFloat(e.target.value) || 0.1
                    )
                  }
                  className="w-full bg-slate-700 border border-slate-600 rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">
                  Average Pace (min:sec per km)
                </label>
                <input
                  type="text"
                  value={activity.pace}
                  onChange={(e) =>
                    handleInputChange("pace", formatPaceInput(e.target.value))
                  }
                  className="w-full bg-slate-700 border border-slate-600 rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="e.g., 5:30"
                />
                <p className="text-xs text-slate-400 mt-1">
                  Time will auto-calculate based on distance × pace
                </p>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">
                  Heart Rate (BPM)
                </label>
                <input
                  type="number"
                  min="60"
                  max="220"
                  value={activity.heartRate}
                  onChange={(e) =>
                    handleInputChange(
                      "heartRate",
                      parseInt(e.target.value) || 120
                    )
                  }
                  className="w-full bg-slate-700 border border-slate-600 rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">
                  Elevation Gain (m)
                </label>
                <input
                  type="number"
                  min="0"
                  max="2000"
                  value={activity.elevation}
                  onChange={(e) =>
                    handleInputChange(
                      "elevation",
                      parseInt(e.target.value) || 0
                    )
                  }
                  className="w-full bg-slate-700 border border-slate-600 rounded-lg px-4 py-3 text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
            </div>
          </div>
        )}

        {/* Activity Preview */}
        <div className="bg-slate-800/60 backdrop-blur-sm rounded-xl p-8 border border-slate-600">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-white mb-3">
              {activity.route}
            </h2>
            <div className="flex items-center justify-center gap-2 text-slate-300 mb-2 text-lg">
              <MapPin className="w-5 h-5" />
              <span>{activity.location}</span>
            </div>
            <p className="text-slate-400">{activity.date}</p>
          </div>

          {/* Live Route Preview */}
          <div className="bg-slate-900 rounded-lg mb-8 overflow-hidden border-2 border-slate-700">
            <canvas
              ref={mapCanvasRef}
              width={800}
              height={300}
              className="w-full h-auto"
              style={{
                background: "linear-gradient(135deg, #2d3748, #1a202c)",
                display: "block",
              }}
            />
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            <div className="text-center bg-slate-700/50 rounded-lg p-4">
              <div className="text-4xl font-bold text-blue-400 mb-2">
                {activity.distance}
              </div>
              <div className="text-sm text-slate-400 uppercase tracking-wide">
                Distance (km)
              </div>
            </div>

            <div className="text-center bg-slate-700/50 rounded-lg p-4">
              <div className="text-3xl font-bold text-green-400 mb-2 flex items-center justify-center gap-1">
                <Clock className="w-6 h-6" />
                {activity.duration}
              </div>
              <div className="text-sm text-slate-400 uppercase tracking-wide">
                Time
              </div>
            </div>

            <div className="text-center bg-slate-700/50 rounded-lg p-4">
              <div className="text-3xl font-bold text-purple-400 mb-2">
                {activity.pace}
              </div>
              <div className="text-sm text-slate-400 uppercase tracking-wide">
                Avg Pace
              </div>
            </div>

            <div className="text-center bg-slate-700/50 rounded-lg p-4">
              <div className="text-3xl font-bold text-orange-400 mb-2 flex items-center justify-center gap-1">
                <Zap className="w-6 h-6" />
                {activity.calories}
              </div>
              <div className="text-sm text-slate-400 uppercase tracking-wide">
                Calories
              </div>
            </div>

            <div className="text-center bg-slate-700/50 rounded-lg p-4">
              <div className="text-3xl font-bold text-red-400 mb-2">
                ❤️ {activity.heartRate}
              </div>
              <div className="text-sm text-slate-400 uppercase tracking-wide">
                Heart Rate
              </div>
            </div>

            <div className="text-center bg-slate-700/50 rounded-lg p-4">
              <div className="text-3xl font-bold text-green-500 mb-2 flex items-center justify-center gap-1">
                <TrendingUp className="w-6 h-6" />
                {activity.elevation}m
              </div>
              <div className="text-sm text-slate-400 uppercase tracking-wide">
                Elevation
              </div>
            </div>
          </div>
        </div>

        {/* Hidden canvases for export */}
        <canvas ref={canvasRef} style={{ display: "none" }} />
      </div>
    </div>
  );
};

export default RunningActivityApp;
