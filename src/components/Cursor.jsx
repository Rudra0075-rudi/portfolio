import { useEffect, useRef, useState } from "react";
import { reducedMotion } from "../lib/util";

const INTERACTIVE = "[data-cursor], a, button, input, [role='button']";

/**
 * Dot + trailing ring cursor. Grows over links, and shows a label over anything with
 * data-cursor="View" etc. Only on devices with a mouse, never with reduced motion.
 */
export default function Cursor() {
  const dot = useRef(null);
  const ring = useRef(null);
  const [label, setLabel] = useState("");

  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches || reducedMotion()) return;
    const root = document.documentElement;
    root.classList.add("has-cursor");

    let mx = -100;
    let my = -100;
    let rx = -100;
    let ry = -100;
    let raf;
    let lastLabel = "";

    const move = (e) => {
      mx = e.clientX;
      my = e.clientY;
      if (!root.classList.contains("cursor-visible")) {
        rx = mx;
        ry = my;
        root.classList.add("cursor-visible");
      }
    };
    const over = (e) => {
      const target = e.target.closest?.(INTERACTIVE);
      ring.current?.classList.toggle("is-hover", Boolean(target));
      const next = target?.dataset?.cursor ?? "";
      if (next !== lastLabel) {
        lastLabel = next;
        setLabel(next);
        ring.current?.classList.toggle("has-label", Boolean(next));
      }
    };
    const down = () => ring.current?.classList.add("is-down");
    const up = () => ring.current?.classList.remove("is-down");
    const hide = () => root.classList.remove("cursor-visible");

    const loop = () => {
      rx += (mx - rx) * 0.18;
      ry += (my - ry) * 0.18;
      if (dot.current) dot.current.style.transform = `translate3d(${mx}px, ${my}px, 0) translate(-50%, -50%)`;
      if (ring.current) ring.current.style.transform = `translate3d(${rx}px, ${ry}px, 0) translate(-50%, -50%)`;
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    window.addEventListener("pointermove", move, { passive: true });
    document.addEventListener("pointerover", over);
    window.addEventListener("pointerdown", down);
    window.addEventListener("pointerup", up);
    document.documentElement.addEventListener("pointerleave", hide);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", move);
      document.removeEventListener("pointerover", over);
      window.removeEventListener("pointerdown", down);
      window.removeEventListener("pointerup", up);
      document.documentElement.removeEventListener("pointerleave", hide);
      root.classList.remove("has-cursor", "cursor-visible");
    };
  }, []);

  return (
    <>
      <div ref={dot} className="cursor-dot" aria-hidden="true" />
      <div ref={ring} className="cursor-ring" aria-hidden="true">
        <span>{label}</span>
      </div>
    </>
  );
}
