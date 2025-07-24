// import React, { useEffect } from "react";
// import drawRouteMap from "../services/mapService"; // assumes your function is exported

// const MapCanvas = ({ activity, canvasRef }) => {
//   useEffect(() => {
//     if (!canvasRef.current || !activity) return;
//     const ctx = canvasRef.current.getContext("2d");
//     ctx.clearRect(0, 0, canvasRef.current.width, canvasRef.current.height);
//     drawRouteMap(
//       ctx,
//       canvasRef.current.width,
//       canvasRef.current.height,
//       activity
//     );
//   }, [activity]);

//   return (
//     <canvas
//       ref={canvasRef}
//       width={600}
//       height={600}
//       className="rounded-xl shadow-md bg-black"
//     />
//   );
// };

// export default MapCanvas;
