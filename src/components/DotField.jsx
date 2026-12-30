import { useEffect, useRef } from "react";
import { reducedMotion } from "../lib/util";

const readRgb = (name) =>
  getComputedStyle(document.documentElement).getPropertyValue(name).trim().split(/\s+/).map(Number);

/**
 * A field of tiny squares that ripples slowly, lights up and parts around the cursor,
 * and sends a shockwave out from wherever you click. Pauses when off screen.
 */
export default function DotField({ className = "" }) {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas.getContext("2d");
    const still = reducedMotion();
    let w = 0;
    let h = 0;
    let dots = [];
    let raf = 0;
    let visible = true;
    const mouse = { x: -9999, y: -9999 };
    const ripples = [];
    let accent = readRgb("--accent");
    let accent2 = readRgb("--accent-2");

    const resize = () => {
      const r = canvas.getBoundingClientRect();
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      w = r.width;
      h = r.height;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const gap = w < 640 ? 26 : 30;
      dots = [];
      for (let y = gap / 2; y < h; y += gap) for (let x = gap / 2; x < w; x += gap) dots.push({ x, y });
      if (still) draw(0);
    };

    const draw = (t) => {
      ctx.clearRect(0, 0, w, h);
      for (let i = ripples.length - 1; i >= 0; i--) if (t - ripples[i].t0 > 1600) ripples.splice(i, 1);

      for (const d of dots) {
        const dx = d.x - mouse.x;
        const dy = d.y - mouse.y;
        const dist = Math.hypot(dx, dy) || 1;
        const near = Math.max(0, 1 - dist / 170);

        let wave = 0;
        let px = d.x;
        let py = d.y;
        if (!still) {
          wave = (Math.sin(d.x * 0.011 + d.y * 0.007 - t * 0.0011) + 1) / 2;
          const push = near * near * 14;
          px += (dx / dist) * push;
          py += (dy / dist) * push;
        }

        let ring = 0;
        for (const r of ripples) {
          const age = t - r.t0;
          const radius = age * 0.55;
          const rdx = d.x - r.x;
          const rdy = d.y - r.y;
          const rd = Math.hypot(rdx, rdy) || 1;
          const band = Math.max(0, 1 - Math.abs(rd - radius) / 36) * (1 - age / 1600);
          if (band > 0) {
            ring = Math.max(ring, band);
            px += (rdx / rd) * band * 8;
            py += (rdy / rd) * band * 8;
          }
        }

        const glow = Math.max(near, ring);
        const alpha = 0.08 + wave * 0.12 + glow * 0.75;
        const size = 1.2 + glow * 1.8;
        const c = ring > near ? accent2 : accent;
        ctx.fillStyle =
          glow > 0.02 ? `rgba(${c[0]},${c[1]},${c[2]},${alpha})` : `rgba(233,240,245,${alpha})`;
        ctx.fillRect(px - size / 2, py - size / 2, size, size);
      }
    };

    const loop = (t) => {
      draw(t);
      if (visible) raf = requestAnimationFrame(loop);
    };
    const start = () => {
      cancelAnimationFrame(raf);
      if (!still && visible && !document.hidden) raf = requestAnimationFrame(loop);
    };

    const onMove = (e) => {
      const r = canvas.getBoundingClientRect();
      mouse.x = e.clientX - r.left;
      mouse.y = e.clientY - r.top;
    };
    const onLeave = () => {
      mouse.x = mouse.y = -9999;
    };
    const onClick = (e) => {
      const r = canvas.getBoundingClientRect();
      if (e.clientY > r.bottom || e.clientY < r.top) return;
      ripples.push({ x: e.clientX - r.left, y: e.clientY - r.top, t0: performance.now() });
    };
    const onTheme = () => {
      accent = readRgb("--accent");
      accent2 = readRgb("--accent-2");
      if (still) draw(0);
    };

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      start();
    });
    io.observe(canvas);
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    resize();
    start();

    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    window.addEventListener("pointerdown", onClick);
    window.addEventListener("portfolio:theme", onTheme);
    document.addEventListener("visibilitychange", start);

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
      window.removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("pointerdown", onClick);
      window.removeEventListener("portfolio:theme", onTheme);
      document.removeEventListener("visibilitychange", start);
    };
  }, []);

  return <canvas ref={ref} className={`pointer-events-none ${className}`} aria-hidden="true" />;
}
