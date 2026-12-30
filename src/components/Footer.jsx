import { useEffect, useState } from "react";
import { profile } from "../data/profile";
import { applyTheme, currentTheme, themes } from "../lib/theme";

export default function Footer() {
  const [active, setActive] = useState(currentTheme);

  useEffect(() => {
    const onTheme = (e) => setActive(e.detail);
    window.addEventListener("portfolio:theme", onTheme);
    return () => window.removeEventListener("portfolio:theme", onTheme);
  }, []);

  return (
    <footer className="mt-24 border-t border-rule">
      <div className="page flex flex-col gap-6 py-8 font-mono text-xs uppercase tracking-[0.12em] text-faint md:flex-row md:items-center md:justify-between">
        <p>
          © {new Date().getFullYear()} {profile.name}
        </p>

        <div className="flex items-center gap-3" role="group" aria-label="Accent colour">
          <span>Accent</span>
          {Object.entries(themes).map(([key, t]) => (
            <button
              key={key}
              type="button"
              onClick={() => applyTheme(key)}
              aria-pressed={active === key}
              aria-label={`${t.label} accent`}
              title={t.label}
              data-cursor={t.label}
              className={`h-5 w-5 rounded-full transition-transform hover:scale-125 ${
                active === key ? "ring-2 ring-ink ring-offset-2 ring-offset-void" : ""
              }`}
              style={{ background: `linear-gradient(135deg, rgb(${t.accent}), rgb(${t.accent2}))` }}
            />
          ))}
        </div>

        <p>
          Press <kbd>`</kbd> for a terminal ·{" "}
          <a className="link" href={`${profile.github}/portfolio`} target="_blank" rel="noreferrer">
            Source
          </a>
        </p>
      </div>
    </footer>
  );
}
