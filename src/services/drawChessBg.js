export function drawChessBg(ctx, width, height) {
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
  drawChessBackground(ctx, width, height);
}
