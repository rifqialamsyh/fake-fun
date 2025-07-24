import { drawRouteMap } from "./mapService";

export function exportStravaStyle(
  canvas,
  activity,
  backgroundImage,
  logo,
  shouldDownload = true,
  routePoints = []
) {
  try {
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Draw background image or fallback to black
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    if (backgroundImage) {
      // Draw background image centered without stretching
      const imgAspect = backgroundImage.width / backgroundImage.height;
      const canvasAspect = canvas.width / canvas.height;
      let drawWidth, drawHeight, offsetX, offsetY;

      if (imgAspect > canvasAspect) {
        // Image is wider than canvas
        drawHeight = canvas.height;
        drawWidth =
          backgroundImage.width * (canvas.height / backgroundImage.height);
        offsetX = (canvas.width - drawWidth) / 2;
        offsetY = 0;
      } else {
        // Image is taller than canvas
        drawWidth = canvas.width;
        drawHeight =
          backgroundImage.height * (canvas.width / backgroundImage.width);
        offsetX = 0;
        offsetY = (canvas.height - drawHeight) / 2;
      }

      ctx.drawImage(backgroundImage, offsetX, offsetY, drawWidth, drawHeight);
      // Overlay a darker semi-transparent layer for a darker effect
      ctx.fillStyle = "rgba(30, 30, 30, 0.65)";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
    } else {
      ctx.fillStyle = "#111";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
    }

    const centerX = canvas.width / 2;
    let currentY = 220;

    // Distance
    ctx.fillStyle = "#fff";
    ctx.font = "bold 32px Montserrat";
    ctx.textAlign = "center";
    ctx.fillText("Distance", centerX, currentY);

    currentY += 60;
    ctx.font = "bold 64px Montserrat";
    ctx.fillText(`${activity.distance} km`, centerX, currentY);

    // Pace
    currentY += 110;
    ctx.font = "bold 32px Montserrat";
    ctx.fillText("Pace", centerX, currentY);

    currentY += 60;
    ctx.font = "bold 64px Montserrat";
    ctx.fillText(`${activity.pace} /km`, centerX, currentY);

    // Time
    currentY += 110;
    ctx.font = "bold 32px Montserrat";
    ctx.fillText("Time", centerX, currentY);

    currentY += 60;
    ctx.font = "bold 64px Montserrat";
    // Format duration
    const durationParts = activity.duration.split(":").map(Number);
    let formattedTime = "";
    if (durationParts.length === 3) {
      const [h, m, s] = durationParts;
      if (h > 0) {
        formattedTime = `${h}h ${m}m ${s}s`;
      } else {
        formattedTime = `${m}m ${s}s`;
      }
    } else if (durationParts.length === 2) {
      const [m, s] = durationParts;
      formattedTime = `${m}m ${s}s`;
    } else {
      formattedTime = activity.duration;
    }
    ctx.fillText(formattedTime, centerX, currentY);

    // --- DRAW ROUTE IN RESERVED AREA ---
    // Reserve area between time and logo
    const routeBoxTop = currentY + 70;
    const logoHeight = 84;
    const routeBoxBottom = canvas.height - 150 - logoHeight; // 120px from bottom
    const routeBoxHeight = routeBoxBottom - routeBoxTop;
    const routeBox = {
      x: canvas.width * 0.28,
      y: routeBoxTop,
      w: canvas.width * 0.44,
      h: routeBoxHeight > 0 ? routeBoxHeight : 100,
    };

    if (routePoints && routePoints.length > 1) {
      // Get bounds
      const lats = routePoints.map((p) => p[0]);
      const lngs = routePoints.map((p) => p[1]);
      const minLat = Math.min(...lats);
      const maxLat = Math.max(...lats);
      const minLng = Math.min(...lngs);
      const maxLng = Math.max(...lngs);

      // Project lat/lng to box
      const points = routePoints.map(([lat, lng]) => {
        const x =
          routeBox.x + ((lng - minLng) / (maxLng - minLng || 1)) * routeBox.w;
        // Invert y so north is up
        const y =
          routeBox.y +
          (1 - (lat - minLat) / (maxLat - minLat || 1)) * routeBox.h;
        return [x, y];
      });

      ctx.save();
      ctx.strokeStyle = "#FF5500";
      ctx.lineWidth = 6;
      ctx.lineJoin = "round";
      ctx.beginPath();
      ctx.moveTo(points[0][0], points[0][1]);
      for (let i = 1; i < points.length; i++) {
        ctx.lineTo(points[i][0], points[i][1]);
      }
      ctx.stroke();
      ctx.restore();
    }

    // --- LOGO ---
    if (logo) {
      if (logo instanceof window.Image && logo.complete) {
        const logoWidth = 204;
        const logoHeight = 84;
        ctx.drawImage(
          logo,
          centerX - logoWidth / 2,
          canvas.height - 120 - logoHeight,
          logoWidth,
          logoHeight
        );
      }
    }

    // --- EXPORT ---
    if (shouldDownload) {
      if (logo && !(logo instanceof window.Image)) {
        const logoImage = new Image();
        logoImage.src = logo;
        logoImage.onload = () => {
          const logoWidth = 204;
          const logoHeight = 84;
          ctx.drawImage(
            logoImage,
            centerX - logoWidth / 2,
            canvas.height - 120 - logoHeight,
            logoWidth,
            logoHeight
          );
          triggerDownload(canvas, activity);
        };
        logoImage.onerror = () => {
          console.error("Failed to load logo.");
          triggerDownload(canvas, activity);
        };
        return;
      }
      triggerDownload(canvas, activity);
    }
  } catch (err) {
    console.error("Export failed:", err);
    alert("Export failed.");
  }
}

function triggerDownload(canvas, activity) {
  const link = document.createElement("a");
  link.download = `strava-story-${activity.route
    .replace(/\s+/g, "-")
    .toLowerCase()}-${Date.now()}.png`;
  link.href = canvas.toDataURL("image/png", 1.0);
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}
