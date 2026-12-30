import { useEffect, useRef, useState } from "react";

const VIEWER_SRC = "https://unpkg.com/@splinetool/viewer@1.12.98/build/spline-viewer.js";
const SCENE = "https://prod.spline.design/iLWLKnDPZD-9ka17/scene.splinecode";

function loadViewerScript() {
  if (document.querySelector('script[data-spline-script="true"]')) return;
  const script = document.createElement("script");
  script.type = "module";
  script.src = VIEWER_SRC;
  script.dataset.splineScript = "true";
  document.head.appendChild(script);
}

/** Rotating HUD rings drawn around the orb. */
function Rings() {
  return (
    <svg viewBox="0 0 400 400" className="absolute inset-0 h-full w-full" fill="none" aria-hidden="true">
      <g className="spin-slow" style={{ transformOrigin: "200px 200px" }}>
        <circle cx="200" cy="200" r="190" stroke="rgb(var(--accent) / 0.22)" strokeWidth="0.6" strokeDasharray="2 6" />
        <path d="M200 10 A190 190 0 0 1 334 66" stroke="rgb(var(--accent))" strokeWidth="1.2" />
        <circle cx="334" cy="66" r="2.5" fill="rgb(var(--accent))" />
      </g>
      <g className="spin-slower" style={{ transformOrigin: "200px 200px" }}>
        <circle cx="200" cy="200" r="168" stroke="rgb(var(--ink) / 0.08)" strokeWidth="0.6" />
        <path d="M32 200 A168 168 0 0 1 60 107" stroke="rgb(var(--hot) / 0.8)" strokeWidth="1.2" />
        {Array.from({ length: 36 }, (_, i) => {
          const a = (i * 10 * Math.PI) / 180;
          const r1 = 168;
          const r2 = i % 3 === 0 ? 160 : 164;
          return (
            <line
              key={i}
              x1={200 + r1 * Math.cos(a)}
              y1={200 + r1 * Math.sin(a)}
              x2={200 + r2 * Math.cos(a)}
              y2={200 + r2 * Math.sin(a)}
              stroke="rgb(var(--ink) / 0.18)"
              strokeWidth="0.6"
            />
          );
        })}
      </g>
    </svg>
  );
}

/**
 * The Spline orb from the original site, framed with HUD rings.
 * Phones and reduced-motion visitors get a CSS orb instead of the 3D scene.
 */
export default function Orb({ className = "" }) {
  const mountRef = useRef(null);
  const [use3d] = useState(
    () =>
      window.matchMedia("(min-width: 1024px)").matches &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    if (!use3d || !mountRef.current) return;
    loadViewerScript();
    const viewer = document.createElement("spline-viewer");
    viewer.setAttribute("url", SCENE);
    viewer.setAttribute("loading", "eager");
    viewer.setAttribute("background", "transparent");
    viewer.style.width = "100%";
    viewer.style.height = "100%";
    viewer.style.display = "block";
    const onLoad = () => setLoaded(true);
    viewer.addEventListener("load-complete", onLoad);
    // If the event never arrives, still hand over to the 3D scene after a while.
    const fallback = setTimeout(onLoad, 6000);
    const mount = mountRef.current;
    mount.replaceChildren(viewer);
    return () => {
      clearTimeout(fallback);
      viewer.removeEventListener("load-complete", onLoad);
      mount.replaceChildren();
    };
  }, [use3d]);

  return (
    <div className={`relative aspect-square ${className}`}>
      {/* Halo so the dark orb reads as a lit object */}
      <div className="absolute inset-[18%] rounded-full bg-accent/20 blur-3xl" aria-hidden="true" />
      <Rings />

      <div
        className={`css-orb float absolute inset-[24%] transition-opacity duration-700 ${
          use3d && loaded ? "opacity-0" : "opacity-100"
        }`}
        aria-hidden="true"
      />

      {use3d && (
        <div
          ref={mountRef}
          className={`absolute -inset-[6%] transition-opacity duration-1000 ${loaded ? "opacity-100" : "opacity-0"}`}
          // The scene frames its orb low and to the right; pull it back to the ring centre.
          style={{ transform: "translate(-8.5%, -15%)", filter: "hue-rotate(var(--orb-hue))" }}
        />
      )}
    </div>
  );
}
