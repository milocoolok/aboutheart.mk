<script>
const rainTexts = [];
const maxRain = 200; // number of rain texts

// Function to create a rain text particle
function createRainText() {
  return {
    x: Math.random() * ww,
    y: Math.random() * -wh, // start above the view
    speed: 1 + Math.random() * 3, // falling speed
    text: loverName, // your text
    fontSize: 14 + Math.random() * 16,
    opacity: 0.2 + Math.random() * 0.8,
  };
}

// Initialize rain texts
for (let i = 0; i < maxRain; i++) {
  rainTexts.push(createRainText());
}

function drawRain() {
  ctx.font = '14px "微软雅黑"';
  ctx.textBaseline = 'top';

  for (let i = 0; i < rainTexts.length; i++) {
    const t = rainTexts[i];

    ctx.globalAlpha = t.opacity;
    ctx.fillStyle = "#fff"; // white rain drops
    ctx.fillText(t.text, t.x, t.y);

    // Update position
    t.y += t.speed;

    // Reset if off screen
    if (t.y > wh) {
      Object.assign(t, createRainText()); // recreate at top
    }
  }
}

// Call drawRain inside your main animation loop
function mainLoop() {
  ctx.clearRect(0, 0, ww, wh);

  // Existing heart and particles rendering
  for (let i = 0; i < hearts.length; i++) {
    hearts[i].update();
    hearts[i].draw(i);
  }

  // Draw rain text
  drawRain();

  requestAnimationFrame(mainLoop);
}

mainLoop();
</script>