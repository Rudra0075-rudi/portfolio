import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { DhakaClock, Scramble } from "./fx";

const links = [
  { label: "Projects", to: "/projects" },
  { label: "Research", to: "/#research" },
  { label: "About", to: "/#about" },
  { label: "Contact", to: "/#contact" },
];

const openTerminal = () => window.dispatchEvent(new Event("portfolio:terminal"));

export default function Nav() {
  const { pathname, hash } = useLocation();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const progress = useRef(null);

  useEffect(() => {
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        setScrolled(window.scrollY > 8);
        const max = document.documentElement.scrollHeight - window.innerHeight;
        if (progress.current) progress.current.style.transform = `scaleX(${max > 0 ? window.scrollY / max : 0})`;
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [pathname]);

  useEffect(() => setOpen(false), [pathname, hash]);

  const isActive = (to) => to === "/projects" && pathname.startsWith("/projects");

  return (
    <header
      className={`sticky top-0 z-40 border-b transition-colors ${
        scrolled || open ? "border-rule bg-void/75 backdrop-blur-md" : "border-transparent"
      }`}
    >
      <div
        ref={progress}
        className="absolute inset-x-0 bottom-[-1px] h-px origin-left bg-gradient-to-r from-accent to-accent2 shadow-[0_0_10px_rgb(var(--accent))]"
        style={{ transform: "scaleX(0)" }}
        aria-hidden="true"
      />
      <div className="page flex h-16 items-center justify-between gap-6">
        <Link to="/" className="group flex items-center gap-3">
          <span className="grid h-8 w-8 place-items-center border border-accent font-display text-sm text-accent transition-[background-color,color,transform] duration-300 group-hover:rotate-90 group-hover:bg-accent group-hover:text-void">
            R
          </span>
          <span className="font-mono text-xs uppercase tracking-[0.18em] text-ink">
            <Scramble text="Rudra Maitra" />
          </span>
        </Link>

        <DhakaClock className="hidden text-xs text-faint lg:block" />

        <div className="hidden items-center gap-1 md:flex">
          <nav className="flex items-center gap-1" aria-label="Main">
            {links.map((l, i) => (
              <Link
                key={l.label}
                to={l.to}
                className={`px-3 py-2 font-mono text-xs uppercase tracking-[0.14em] transition-colors hover:text-accent ${
                  isActive(l.to) ? "text-accent" : "text-muted"
                }`}
              >
                <span className="text-faint">0{i + 1}/</span>
                <Scramble text={l.label} />
              </Link>
            ))}
          </nav>
          <button
            type="button"
            onClick={openTerminal}
            className="ml-3 border border-rule px-2.5 py-1.5 font-mono text-xs text-accent transition-colors hover:border-accent hover:bg-accent hover:text-void"
            title="Open terminal ( ` )"
            aria-label="Open terminal"
            data-cursor="Hack"
          >
            &gt;_
          </button>
        </div>

        <div className="flex items-center gap-3 md:hidden">
          <button type="button" onClick={openTerminal} className="font-mono text-xs text-accent" aria-label="Open terminal">
            &gt;_
          </button>
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            className="font-mono text-xs uppercase tracking-[0.16em] text-accent"
            aria-expanded={open}
            aria-controls="mobile-nav"
          >
            [ {open ? "Close" : "Menu"} ]
          </button>
        </div>
      </div>

      {open && (
        <nav id="mobile-nav" className="page flex flex-col pb-5 md:hidden" aria-label="Main">
          {links.map((l, i) => (
            <Link
              key={l.label}
              to={l.to}
              className="rise flex items-baseline gap-4 border-t border-rule py-4"
              style={{ animationDelay: `${i * 60}ms`, animationDuration: "0.5s" }}
            >
              <span className="font-mono text-xs text-accent">0{i + 1}</span>
              <span className="font-display text-2xl font-light">{l.label}</span>
            </Link>
          ))}
          <DhakaClock className="border-t border-rule pt-4 text-xs text-faint" />
        </nav>
      )}
    </header>
  );
}
