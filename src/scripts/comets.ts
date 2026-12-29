// Every so often a comet falls diagonally and fades out. As with the satellites,
// a random depth sets its size, brightness and speed.
import { between, mix, type Range } from "../utils/random.ts";

// From the farthest to the closest.
const TAIL: Range = [60, 200]; // Pixels.
const THICKNESS: Range = [1, 3];
const SPEED: Range = [180, 480]; // Pixels per second.
const OPACITY: Range = [0.2, 0.5];

const SPARK_SIZE: Range = [2, 6]; // Pixels.
const SPARK_GAP = 22; // Pixels between the squares left behind.

const ANGLE: Range = [15, 40]; // Degrees below the horizon.
const PAUSE: Range = [9000, 24000]; // Milliseconds between comets.

async function fall(sky: HTMLElement) {
  const depth = Math.random();
  const tail = mix(TAIL, depth);
  const comet = document.createElement("div");
  comet.className = "comet";
  comet.style.width = `${tail}px`;
  comet.style.height = `${mix(THICKNESS, depth)}px`;

  const toRight = Math.random() < 0.5;
  const slope = between(ANGLE);
  const angle = toRight ? slope : 180 - slope;
  const radians = (angle * Math.PI) / 180;
  const distance = Math.max(innerWidth, innerHeight) * between([0.4, 0.7]);
  const side = innerWidth * between([0, 0.4]);
  // The comet turns around its head, at the right end of the element.
  const x = (toRight ? side : innerWidth - side) - tail;
  const y = innerHeight * between([0.05, 0.4]);
  const dx = Math.cos(radians) * distance;
  const dy = Math.sin(radians) * distance;
  const at = (progress: number) =>
    `translate(${x + dx * progress}px, ${y + dy * progress}px) rotate(${angle}deg)`;

  const opacity = mix(OPACITY, depth);
  const duration = (distance / mix(SPEED, depth)) * 1000;

  // Squares that come off the head along the way, drift a little and fade out.
  const sparks: Promise<void>[] = [];
  for (let progress = 0.12; progress < 0.75; progress += SPARK_GAP / distance) {
    const spark = document.createElement("div");
    spark.className = "spark";
    spark.style.width = spark.style.height = `${mix(SPARK_SIZE, depth) * between([0.5, 1])}px`;
    const left = x + tail + dx * progress + between([-6, 6]);
    const top = y + dy * progress + between([-6, 6]);
    const drift = `translate(${left + between([-14, 14])}px, ${top + between([4, 24])}px)`;
    sky.append(spark);
    const fading = spark.animate(
      [
        { transform: `translate(${left}px, ${top}px)`, opacity: opacity * 0.8 },
        { transform: drift, opacity: 0 },
      ],
      { duration: between([700, 1600]), delay: progress * duration },
    );
    sparks.push(fading.finished.then(() => spark.remove()));
  }

  sky.append(comet);
  const animation = comet.animate(
    [
      { transform: at(0), opacity: 0 },
      { transform: at(0.25), opacity, offset: 0.25 },
      { transform: at(0.6), opacity, offset: 0.6 },
      { transform: at(1), opacity: 0 },
    ],
    { duration, fill: "both" },
  );
  await animation.finished;
  comet.remove();
  await Promise.all(sparks);
}

export function startComets(sky: HTMLElement) {
  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");

  async function launch() {
    if (!reducedMotion.matches) await fall(sky);
    setTimeout(launch, between(PAUSE));
  }

  setTimeout(launch, between([4000, 9000]));
}
