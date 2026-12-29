// Now and then, one or two satellites cross the sky from left to right.
// Each one has a random depth: the closer it is, the bigger, brighter and faster.
import { between, mix, type Range } from "../utils/random.ts";

// From the farthest to the closest.
const WIDTH: Range = [16, 56]; // Pixels.
const SPEED: Range = [28, 100]; // Pixels per second.
const OPACITY: Range = [0.25, 0.55];
const SHIFT: Range = [0.03, 0.25]; // Pixels moved per pixel scrolled, like the stars.

const ASTRONAUT_CHANCE = 0.2;
const TILT: Range = [-40, 40]; // Degrees.
const PAUSE: Range = [5000, 14000]; // Milliseconds with an empty sky.
const MARGIN = 120; // Keeps the biggest one off screen at both ends.

async function cross(sky: HTMLElement, delay: number) {
  const template = sky.querySelector<HTMLTemplateElement>("template")!;
  const satellite = template.content.firstElementChild!.cloneNode(true) as SVGElement;
  const hasAstronaut = Math.random() < ASTRONAUT_CHANCE;
  // The astronaut would be too small to make out on a distant satellite.
  const depth = hasAstronaut ? between([0.6, 1]) : Math.random();
  if (!hasAstronaut) satellite.querySelector(".astronaut")!.remove();
  satellite.style.width = `${mix(WIDTH, depth)}px`;
  satellite.style.opacity = `${mix(OPACITY, depth)}`;
  sky.append(satellite);

  const scrollStart = scrollY;
  const onScroll = () => {
    satellite.style.translate = `0 ${(scrollStart - scrollY) * mix(SHIFT, depth)}px`;
  };
  addEventListener("scroll", onScroll, { passive: true });

  const distance = innerWidth + 2 * MARGIN;
  const top = innerHeight * between([0.12, 0.85]);
  const drift = between([-0.08, 0.08]) * distance;
  const tilt = `rotate(${between(TILT)}deg)`;
  const animation = satellite.animate(
    [
      { transform: `translate(${-MARGIN}px, ${top}px) ${tilt}` },
      { transform: `translate(${distance - MARGIN}px, ${top + drift}px) ${tilt}` },
    ],
    { duration: (distance / mix(SPEED, depth)) * 1000, delay, fill: "both" },
  );
  await animation.finished;
  removeEventListener("scroll", onScroll);
  satellite.remove();
}

export function startSatellites(sky: HTMLElement) {
  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");

  async function launch() {
    if (!reducedMotion.matches) {
      const crossings = [cross(sky, 0)];
      if (Math.random() < 0.4) crossings.push(cross(sky, between([1500, 6000])));
      await Promise.all(crossings);
    }
    setTimeout(launch, between(PAUSE));
  }

  setTimeout(launch, between([1500, 4000]));
}
