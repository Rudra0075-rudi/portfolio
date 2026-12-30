import { useEffect, useState } from "react";
import { markBooted } from "../lib/theme";

const LINES = [
  "init rudra.portfolio --build 2026",
  "mount modules: sql · python · bi · n8n",
  "load 11 projects from github.com/Rudra0075-rudi",
  "calibrate orb",
  "open uplink: dhaka ↔ you",
];
const DURATION = 1700;

/**
 * Short terminal-style intro that opens like a shutter. Once per session; any click or
 * key skips it. main.jsx decides whether it runs by adding html.booting.
 */
export default function Boot() {
  const [active, setActive] = useState(() => document.documentElement.classList.contains("booting"));
  const [pct, setPct] = useState(0);
  const [leaving, setLeaving] = useState(false);

  useEffect(() => {
    if (!active) return;
    let raf;
    let done = false;
    let closeTimer;
    const start = performance.now();

    const finish = () => {
      if (done) return;
      done = true;
      cancelAnimationFrame(raf);
      setPct(100);
      setLeaving(true);
      markBooted();
      // Let the page start animating as the shutter opens.
      document.documentElement.classList.remove("booting");
      window.dispatchEvent(new Event("portfolio:booted"));
      closeTimer = setTimeout(() => setActive(false), 850);
    };

    const tick = (now) => {
      const p = Math.min(1, (now - start) / DURATION);
      setPct(Math.round((1 - Math.pow(1 - p, 2)) * 100));
      if (p < 1) raf = requestAnimationFrame(tick);
      else setTimeout(finish, 180);
    };
    raf = requestAnimationFrame(tick);

    window.addEventListener("pointerdown", finish);
    window.addEventListener("keydown", finish);
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(closeTimer);
      window.removeEventListener("pointerdown", finish);
      window.removeEventListener("keydown", finish);
    };
  }, [active]);

  if (!active) return null;

  const shownLines = Math.min(LINES.length, Math.floor((pct / 100) * (LINES.length + 0.6)) + 1);

  return (
    <div className={`fixed inset-0 z-[80] ${leaving ? "boot-leaving pointer-events-none" : ""}`} role="status" aria-label="Loading">
      <div className="boot-half boot-top absolute inset-x-0 top-0 h-1/2 border-b border-accent/30 bg-void" />
      <div className="boot-half boot-bottom absolute inset-x-0 bottom-0 h-1/2 bg-void" />

      <div className="boot-content absolute inset-0 grid place-items-center px-6">
        <div className="w-full max-w-lg font-mono text-xs text-muted sm:text-sm">
          {LINES.slice(0, shownLines).map((line, i) => {
            const finished = i < shownLines - 1 || pct === 100;
            return (
              <p key={line} className="flex justify-between gap-4 py-0.5">
                <span>
                  <span className="text-accent">&gt;</span> {line}
                  {!finished && <span className="blink text-accent">_</span>}
                </span>
                {finished && <span className="text-accent2">[ok]</span>}
              </p>
            );
          })}

          <div className="mt-6 flex items-center gap-4">
            <div className="h-px flex-1 bg-rule">
              <div
                className="h-px bg-gradient-to-r from-accent to-accent2 shadow-[0_0_12px_rgb(var(--accent))]"
                style={{ width: `${pct}%` }}
              />
            </div>
            <span className="w-10 text-right tabular-nums text-ink">{pct}%</span>
          </div>
          <p className="mt-6 text-center text-[0.65rem] uppercase tracking-[0.2em] text-faint">click anywhere to skip</p>
        </div>
      </div>
    </div>
  );
}
