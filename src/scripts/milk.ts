// Milk effect for the hero: drips hang from the top edge, drops fall, and the
// pool at the bottom moves like liquid. Plain canvas, no library.
const MILK = '#fbf6ea'; // same as the page background, so the pool flows into the page

interface Drip { x: number; max: number; len: number; width: number; speed: number; wait: number; releases: boolean }
interface Drop { x: number; y: number; vx: number; vy: number; r: number; main: boolean }

export function startMilk(canvas: HTMLCanvasElement) {
  const ctx = canvas.getContext('2d')!;
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const GAP = 10; // pixels between surface points
  let W = 0, H = 0, level = 0, time = 0;
  let height: number[] = [], speed: number[] = [];
  let drips: Drip[] = [], drops: Drop[] = [];
  let playing = true, onScreen = true, frame = 0, last = 0, spare = 0;

  function resize() {
    const box = canvas.getBoundingClientRect();
    if (!box.width || (box.width === W && box.height === H)) return;
    const ratio = Math.min(devicePixelRatio || 1, 2);
    W = box.width; H = box.height;
    canvas.width = W * ratio; canvas.height = H * ratio;
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    const small = W < 768;
    level = H - (small ? 42 : 62);
    height = Array(Math.ceil(W / GAP) + 2).fill(0);
    speed = height.map(() => 0);
    drops = [];
    // The dripping ones stay clear of the headline.
    const active = small ? [0.035, 0.9, 0.97] : [0.025, 0.5, 0.57, 0.9, 0.965];
    const resting = small ? [0.16, 0.3, 0.52, 0.72] : [0.09, 0.15, 0.24, 0.32, 0.4, 0.66, 0.74, 0.82];
    drips = [
      ...active.map((x, i) => ({ x: x * W, max: (small ? 34 : 58) + (i % 3) * 16, len: 20 + i * 9, width: 8 + (i % 2) * 3, speed: 11 + (i % 3) * 5, wait: 0, releases: true })),
      ...resting.map((x, i) => ({ x: x * W, max: 0, len: 12 + ((i * 7) % 4) * 6, width: 7 + (i % 3) * 3, speed: 0, wait: 0, releases: false })),
    ];
    draw();
  }

  const surface = (x: number) =>
    level + (height[Math.max(0, Math.min(height.length - 1, Math.round(x / GAP)))] ?? 0)
    + Math.sin(x * 0.008 + time * 0.9) * 7 + Math.sin(x * 0.017 - time * 0.6) * 4;

  function push(x: number, force: number) {
    const c = Math.round(x / GAP);
    for (let i = -2; i <= 2; i++) if (speed[c + i] !== undefined) speed[c + i] += force * (1 - Math.abs(i) / 3);
  }

  function step(dt: number) {
    time += dt;
    for (const d of drips) {
      if (!d.releases) continue;
      if (d.wait > 0) { d.wait -= dt; continue; }
      d.len += d.speed * dt;
      if (d.len >= d.max) {
        drops.push({ x: d.x, y: d.len + d.width, vx: 0, vy: 20, r: d.width * 0.8, main: true });
        d.len = d.max * 0.35;
        d.wait = 0.6 + Math.random() * 1.6;
      }
    }
    for (const p of drops) { p.vy += 900 * dt; p.x += p.vx * dt; p.y += p.vy * dt; }
    const splashes: Drop[] = [];
    drops = drops.filter((p) => {
      if (p.y < surface(p.x) || p.vy < 0) return true;
      push(p.x, p.main ? 210 : 25);
      if (p.main) for (let i = 0; i < 9; i++) splashes.push({
        x: p.x, y: surface(p.x) - 3, vx: (Math.random() - 0.5) * 230, vy: -130 - Math.random() * 230, r: 1.5 + Math.random() * 3.2, main: false,
      });
      return false;
    });
    drops.push(...splashes);
    for (let i = 0; i < height.length; i++) {
      const left = height[i - 1] ?? height[i], right = height[i + 1] ?? height[i];
      speed[i] += ((left + right - 2 * height[i]) * 420 - height[i] * 16) * dt;
      speed[i] *= 1 - 1.5 * dt;
    }
    for (let i = 0; i < height.length; i++) height[i] += speed[i] * dt;
  }

  function pool(offset: number, phase: number) {
    ctx.beginPath(); ctx.moveTo(0, H + 1);
    for (let i = 0; i < height.length; i++) {
      const x = i * GAP;
      ctx.lineTo(x, phase ? level + offset + Math.sin(x * 0.006 + time * 0.7 + phase) * 11 + height[i] * 0.4 : surface(x));
    }
    ctx.lineTo(W + GAP, H + 1); ctx.fill();
  }

  function draw() {
    ctx.clearRect(0, 0, W, H);
    ctx.fillStyle = MILK;
    ctx.globalAlpha = 0.32; pool(-14, 2);
    ctx.globalAlpha = 1; pool(0, 0);
    ctx.fillRect(0, 0, W, 6);
    for (const d of drips) {
      const w = d.width, flare = w * 2.4, tip = 6 + d.len;
      ctx.beginPath();
      ctx.moveTo(d.x - flare, 5);
      ctx.quadraticCurveTo(d.x - w * 0.6, 6, d.x - w * 0.55, Math.min(tip, 20));
      ctx.lineTo(d.x - w * 0.6, tip);
      ctx.arc(d.x, tip, w * 0.6, Math.PI, 0, true);
      ctx.lineTo(d.x + w * 0.55, Math.min(tip, 20));
      ctx.quadraticCurveTo(d.x + w * 0.6, 6, d.x + flare, 5);
      ctx.fill();
    }
    for (const p of drops) {
      const stretch = p.main ? Math.min(p.vy / 420, 1.5) : 0.2;
      ctx.beginPath();
      ctx.moveTo(p.x, p.y - p.r * (1 + stretch * 1.6));
      ctx.bezierCurveTo(p.x + p.r * 0.5, p.y - p.r, p.x + p.r, p.y - p.r * 0.4, p.x + p.r, p.y);
      ctx.arc(p.x, p.y, p.r, 0, Math.PI);
      ctx.bezierCurveTo(p.x - p.r, p.y - p.r * 0.4, p.x - p.r * 0.5, p.y - p.r, p.x, p.y - p.r * (1 + stretch * 1.6));
      ctx.fill();
    }
  }

  function loop(now: number) {
    spare += Math.min((now - last) / 1000, 0.05); last = now;
    while (spare >= 1 / 120) { step(1 / 120); spare -= 1 / 120; }
    draw();
    frame = requestAnimationFrame(loop);
  }
  function update() {
    cancelAnimationFrame(frame);
    if (playing && onScreen && !document.hidden) { last = performance.now(); frame = requestAnimationFrame(loop); }
  }

  playing = !still;
  new ResizeObserver(resize).observe(canvas);
  new IntersectionObserver(([e]) => { onScreen = e.isIntersecting; update(); }).observe(canvas);
  document.addEventListener('visibilitychange', update);
  // Moving the mouse near the pool stirs it.
  canvas.parentElement!.addEventListener('pointermove', (e) => {
    if (e.pointerType !== 'mouse' || !playing) return;
    const box = canvas.getBoundingClientRect(), y = e.clientY - box.top;
    if (y > level - 45) push(e.clientX - box.left, Math.min(Math.abs(e.movementX), 25) * 1.6);
  });
  resize(); update();
  return (on: boolean) => { playing = on; update(); };
}
