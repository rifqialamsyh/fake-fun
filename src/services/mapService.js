// mapService.js
export function drawRouteMap() {
  // export function drawRouteMap(ctx, width, height, activity) {
  //   const location = activity.route || "Unknown Location";
  //   // Background - map style
  //   const gradient = ctx.createLinearGradient(0, 0, width, height);
  //   gradient.addColorStop(0, "#2d3748");
  //   gradient.addColorStop(1, "#1a202c");
  //   ctx.fillStyle = gradient;
  //   ctx.fillRect(0, 0, width, height);
  //   // Draw street grid pattern
  //   ctx.strokeStyle = "#4a5568";
  //   ctx.lineWidth = 1;
  //   const gridSize = 25;
  //   for (let i = 0; i < width; i += gridSize) {
  //     ctx.beginPath();
  //     ctx.moveTo(i, 0);
  //     ctx.lineTo(i, height);
  //     ctx.stroke();
  //   }
  //   for (let i = 0; i < height; i += gridSize) {
  //     ctx.beginPath();
  //     ctx.moveTo(0, i);
  //     ctx.lineTo(width, i);
  //     ctx.stroke();
  //   }
  //   // Add building blocks
  //   ctx.fillStyle = "#2d3748";
  //   for (let i = 0; i < 8; i++) {
  //     const x = Math.random() * (width - 60);
  //     const y = Math.random() * (height - 60);
  //     const w = 30 + Math.random() * 30;
  //     const h = 30 + Math.random() * 30;
  //     ctx.fillRect(x, y, w, h);
  //   }
  //   // Route drawing
  //   ctx.strokeStyle = "#e53e3e";
  //   ctx.lineWidth = 5;
  //   ctx.lineCap = "round";
  //   ctx.lineJoin = "round";
  //   const points = [];
  //   const numPoints = 60;
  //   const centerX = width / 2;
  //   const centerY = height / 2;
  //   const baseRadius = Math.min(width, height) * 0.25;
  //   const routeRadius = baseRadius + (activity.distance || 0) * 8;
  //   for (let i = 0; i < numPoints; i++) {
  //     const angle = (i / numPoints) * Math.PI * 2;
  //     const variation = Math.sin(i * 0.3) * 15 + Math.cos(i * 0.7) * 10;
  //     const x = centerX + Math.cos(angle) * (routeRadius + variation);
  //     const y = centerY + Math.sin(angle) * (routeRadius * 0.8 + variation);
  //     points.push([
  //       Math.max(20, Math.min(width - 20, x)),
  //       Math.max(20, Math.min(height - 20, y)),
  //     ]);
  //   }
  //   // Draw the route
  //   ctx.beginPath();
  //   ctx.moveTo(points[0][0], points[0][1]);
  //   for (let i = 1; i < points.length; i++) {
  //     ctx.lineTo(points[i][0], points[i][1]);
  //   }
  //   ctx.closePath();
  //   ctx.stroke();
  //   // Arrows
  //   ctx.fillStyle = "#e53e3e";
  //   for (let i = 0; i < points.length; i += 15) {
  //     const [x, y] = points[i];
  //     const nextPoint = points[i + 1] || points[0];
  //     const angle = Math.atan2(nextPoint[1] - y, nextPoint[0] - x);
  //     ctx.save();
  //     ctx.translate(x, y);
  //     ctx.rotate(angle);
  //     ctx.beginPath();
  //     ctx.moveTo(-5, -3);
  //     ctx.lineTo(5, 0);
  //     ctx.lineTo(-5, 3);
  //     ctx.closePath();
  //     ctx.fill();
  //     ctx.restore();
  //   }
  //   // Start Point
  //   ctx.fillStyle = "#38a169";
  //   ctx.beginPath();
  //   ctx.arc(points[0][0], points[0][1], 8, 0, 2 * Math.PI);
  //   ctx.fill();
  //   ctx.fillStyle = "#ffffff";
  //   ctx.font = "bold 10px Montserrat";
  //   ctx.textAlign = "center";
  //   ctx.fillText("S", points[0][0], points[0][1] + 3);
  //   // End Point
  //   const endIndex = Math.floor(points.length * 0.95);
  //   ctx.fillStyle = "#e53e3e";
  //   ctx.beginPath();
  //   ctx.arc(points[endIndex][0], points[endIndex][1], 8, 0, 2 * Math.PI);
  //   ctx.fill();
  //   ctx.fillStyle = "#ffffff";
  //   ctx.fillText("F", points[endIndex][0], points[endIndex][1] + 3);
  //   // Location label
  //   ctx.fillStyle = "#ffffff";
  //   ctx.font = "bold 14px Montserrat";
  //   ctx.textAlign = "center";
  //   ctx.fillText(location, width / 2, 25);
}
