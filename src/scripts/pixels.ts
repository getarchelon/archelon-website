// Pixel effects for the whole page (loaded by Base.astro):
//  - [data-pixel-in] and section headings resolve out of blocks, sweeping left to right,
//    each block flashing the accent as it clears;
//  - screenshots sharpen from a coarse mosaic as they scroll into view;
//  - the bar's progress line grows in whole blocks.
// With reduced motion, everything simply shows.

const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
const css = (name: string) => getComputedStyle(document.documentElement).getPropertyValue(name).trim();
const STEP = 33; // ms per frame: ~30 a second, stepped like the hero

// ---- headings ---------------------------------------------------------------------
function pixelIn(el: HTMLElement) {
  const r = el.getBoundingClientRect();
  if (reduce || r.width === 0) { el.classList.add("px-on"); return; }
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const cell = Math.max(6, Math.round(r.height / 14));
  const cols = Math.ceil(r.width / cell), rows = Math.ceil(r.height / cell);
  const c = document.createElement("canvas");
  c.className = "pixel-veil";
  c.setAttribute("aria-hidden", "true");
  c.width = Math.ceil(r.width * dpr); c.height = Math.ceil(r.height * dpr);
  const x = c.getContext("2d")!;
  x.scale(dpr, dpr);
  const bg = css("--bg") || "#09090b", accent = css("--accent") || "#e11d48";
  x.fillStyle = bg;
  x.fillRect(0, 0, r.width, r.height);
  el.appendChild(c);
  el.classList.add("px-on");
  // Left to right with some scatter, in ~28 batches.
  const cells: { i: number; j: number; k: number }[] = [];
  for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) cells.push({ i, j, k: i / cols + Math.random() * 0.45 });
  cells.sort((a, b) => a.k - b.k);
  const batches = 28, per = Math.ceil(cells.length / batches);
  let b = 0;
  const tick = () => {
    const prev = cells.slice((b - 1) * per, b * per);
    for (const p of prev) x.clearRect(p.i * cell, p.j * cell, cell, cell);
    const now = cells.slice(b * per, (b + 1) * per);
    x.fillStyle = accent;
    for (const p of now) x.fillRect(p.i * cell, p.j * cell, cell, cell);
    b++;
    if (b <= batches) setTimeout(tick, STEP);
    else c.remove();
  };
  setTimeout(tick, STEP);
}

const headings = [
  ...document.querySelectorAll<HTMLElement>("[data-pixel-in]"),
  ...document.querySelectorAll<HTMLElement>(".section h2"),
];
headings.forEach((h) => h.setAttribute("data-pixel-in", ""));
const hio = new IntersectionObserver(
  (entries) => entries.forEach((e) => {
    if (!e.isIntersecting) return;
    hio.unobserve(e.target);
    // Wait for the web font, so the veil matches the text's final size.
    document.fonts.ready.then(() => pixelIn(e.target as HTMLElement));
  }),
  { rootMargin: "0px 0px -10% 0px" },
);
headings.forEach((h) => hio.observe(h));

// ---- screenshots ----------------------------------------------------------------
function mosaic(frame: HTMLElement, img: HTMLImageElement) {
  if (reduce) return;
  const r = frame.getBoundingClientRect();
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const c = document.createElement("canvas");
  c.className = "mosaic";
  c.setAttribute("aria-hidden", "true");
  c.width = Math.ceil(r.width * dpr); c.height = Math.ceil(r.height * dpr);
  const x = c.getContext("2d")!;
  const small = document.createElement("canvas");
  const sx = small.getContext("2d")!;
  const ratio = r.height / r.width;
  const draw = (w: number) => {
    small.width = w; small.height = Math.max(1, Math.round(w * ratio));
    sx.drawImage(img, 0, 0, small.width, small.height);
    x.imageSmoothingEnabled = false;
    x.drawImage(small, 0, 0, c.width, c.height);
  };
  const widths = [12, 24, 48, 96, 192];
  draw(widths[0]);
  frame.appendChild(c);
  let k = 1;
  const tick = () => {
    if (k < widths.length) { draw(widths[k++]); setTimeout(tick, 90); }
    else { c.classList.add("out"); setTimeout(() => c.remove(), 260); }
  };
  setTimeout(tick, 120);
}

const sio = new IntersectionObserver(
  (entries) => entries.forEach((e) => {
    if (!e.isIntersecting) return;
    sio.unobserve(e.target);
    const frame = e.target as HTMLElement;
    const img = frame.querySelector("img");
    if (!img) return;
    const go = () => mosaic(frame, img);
    if (img.complete && img.naturalWidth) img.decode().then(go, go);
    else img.addEventListener("load", go, { once: true });
  }),
  { threshold: 0.2 },
);
document.querySelectorAll<HTMLElement>(".shot .frame").forEach((f) => sio.observe(f));

// ---- progress --------------------------------------------------------------------
const bar = document.querySelector<HTMLElement>(".progress span");
if (bar) {
  const update = () => {
    const max = document.documentElement.scrollHeight - innerHeight;
    const p = max > 0 ? Math.min(1, scrollY / max) : 0;
    bar.style.width = `${Math.floor((p * innerWidth) / 6) * 6}px`;
  };
  addEventListener("scroll", update, { passive: true });
  addEventListener("resize", update);
  update();
}
