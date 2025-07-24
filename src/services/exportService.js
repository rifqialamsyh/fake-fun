import { drawRouteMap } from "./mapService";

export function exportStravaStyle(
  canvas,
  activity,
  backgroundImage,
  logo,
  shouldDownload = true
) {
  try {
    if (!canvas) {
      console.error("Canvas not found");
      return;
    }

    const ctx = canvas.getContext("2d");
    if (!ctx) {
      console.error("Cannot get canvas context");
      return;
    }

    canvas.width = 600;
    canvas.height = 1067;

    if (backgroundImage) {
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
      ctx.fillStyle = "#ccc";
      ctx.fillRect(0, 0, canvas.width, canvas.height);
    }

    ctx.fillStyle = "rgba(0, 0, 0, 0.4)";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    drawRouteMap(ctx, canvas.width, canvas.height, activity); // remove logo param

    const centerX = canvas.width / 2;
    let currentY = 200;

    ctx.fillStyle = "#ffffff";
    ctx.font = "bold 32px Montserrat";
    ctx.textAlign = "center";
    ctx.fillText("Distance", centerX, currentY);

    currentY += 70;
    ctx.font = "bold 64px Montserrat";
    ctx.fillText(`${activity.distance} km`, centerX, currentY);

    currentY += 100;
    ctx.font = "bold 32px Montserrat";
    ctx.fillText("Pace", centerX, currentY);

    currentY += 70;
    ctx.font = "bold 64px Montserrat";
    ctx.fillText(`${activity.pace} /km`, centerX, currentY);

    currentY += 100;
    ctx.font = "bold 32px Montserrat";
    ctx.fillText("Time", centerX, currentY);

    currentY += 70;
    ctx.font = "bold 64px Montserrat";

    // Format duration to handle different cases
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

    // Logo handling
    if (logo) {
      // If logo is already an Image object and loaded, draw it
      if (logo instanceof window.Image && logo.complete) {
        const logoWidth = 204;
        const logoHeight = 84;
        ctx.drawImage(
          logo,
          centerX - logoWidth / 2,
          canvas.height - 150,
          logoWidth,
          logoHeight
        );
      }
    }

    if (shouldDownload) {
      if (logo && !(logo instanceof window.Image)) {
        // If exporting and logo is a URL, load and draw before download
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
