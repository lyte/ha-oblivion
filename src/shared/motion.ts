type Tick = (now: Date) => void;

const listeners = new Set<Tick>();
let raf = 0;
let hidden = typeof document !== "undefined" ? document.hidden : false;
let reduced =
  typeof window !== "undefined" &&
  window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

function loop() {
  raf = 0;
  if (hidden || listeners.size === 0) return;
  const now = new Date();
  for (const fn of listeners) fn(now);
  raf = requestAnimationFrame(loop);
}

function ensure() {
  if (!raf && !hidden && listeners.size) raf = requestAnimationFrame(loop);
}

if (typeof document !== "undefined") {
  document.addEventListener("visibilitychange", () => {
    hidden = document.hidden;
    if (!hidden) ensure();
  });
  window.matchMedia?.("(prefers-reduced-motion: reduce)").addEventListener?.("change", (ev) => {
    reduced = ev.matches;
  });
}

export function prefersReducedMotion(): boolean {
  return reduced;
}

export function subscribeClock(fn: Tick): () => void {
  listeners.add(fn);
  ensure();
  fn(new Date());
  return () => {
    listeners.delete(fn);
  };
}

export function animationsPaused(lite: boolean): boolean {
  return lite || reduced || hidden;
}
