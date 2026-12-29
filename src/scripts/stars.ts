// A still field of pixel stars. Nothing moves on its own: scrolling shifts the
// stars slightly, the bigger ones more, which gives the field its depth.

const WIDTH = 5120; // The field covers screens up to this size.
const HEIGHT = 2880;
const COUNT = 2600;
const COLORS = ["226 232 240", "226 232 240", "226 232 240", "147 197 253", "251 191 120", "244 114 152"];

// Seeded, so that the sky stays the same from one page to the next.
function createRandom(seed: number) {
  return () => {
    seed = (seed * 48271) % 2147483647;
    return seed / 2147483647;
  };
}

const random = createRandom(2104);
const stars = Array.from({ length: COUNT }, () => {
  const depth = random() ** 4; // Mostly far away: small, dim and slow.
  return {
    x: random() * WIDTH,
    y: random() * HEIGHT,
    size: 1 + depth * 2,
    shift: 0.03 + depth * 0.15, // Pixels moved per pixel scrolled.
    color: `rgb(${COLORS[Math.floor(random() * COLORS.length)]} / ${0.2 + depth * 0.6})`,
  };
});

export function startStars(canvas: HTMLCanvasElement) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
  let frame = 0;

  function draw() {
    frame = 0;
    const scroll = reducedMotion.matches ? 0 : scrollY;
    ctx!.clearRect(0, 0, innerWidth, innerHeight);
    for (const star of stars) {
      if (star.x > innerWidth) continue;
      const y = (((star.y - scroll * star.shift) % HEIGHT) + HEIGHT) % HEIGHT;
      if (y > innerHeight) continue;
      ctx!.fillStyle = star.color;
      ctx!.fillRect(star.x, y, star.size, star.size);
    }
  }

  function requestDraw() {
    frame ||= requestAnimationFrame(draw);
  }

  function resize() {
    const scale = Math.min(devicePixelRatio, 2);
    canvas.width = Math.round(innerWidth * scale);
    canvas.height = Math.round(innerHeight * scale);
    ctx!.scale(scale, scale);
    draw();
  }

  addEventListener("resize", resize);
  addEventListener("scroll", requestDraw, { passive: true });
  reducedMotion.addEventListener("change", requestDraw);
  resize();
}
