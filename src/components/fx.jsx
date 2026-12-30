import { Fragment, useCallback, useEffect, useRef, useState } from "react";
import { dhakaTime, reducedMotion } from "../lib/util";

const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#%&*+=<>/\\_";

/** Run `fn` now, or once the intro overlay has finished. */
function afterBoot(fn) {
  if (!document.documentElement.classList.contains("booting")) {
    fn();
    return () => {};
  }
  window.addEventListener("portfolio:booted", fn, { once: true });
  return () => window.removeEventListener("portfolio:booted", fn);
}

/**
 * Text that decodes from random glyphs into the real string.
 * Runs on hover, and on mount when `auto` is set. Screen readers get the plain text.
 */
export function Scramble({ text, auto = false, delay = 0, speed = 1, className = "" }) {
  const [shown, setShown] = useState(auto && !reducedMotion() ? "" : text);
  const frame = useRef(0);

  const run = useCallback(() => {
    if (reducedMotion()) return;
    cancelAnimationFrame(frame.current);
    const start = performance.now();
    const duration = Math.max(350, text.length * 38) / speed;
    const tick = (now) => {
      const progress = Math.min(1, (now - start) / duration);
      const settled = Math.floor(progress * text.length);
      let out = "";
      for (let i = 0; i < text.length; i++) {
        const ch = text[i];
        out += i < settled || ch === " " ? ch : GLYPHS[(Math.random() * GLYPHS.length) | 0];
      }
      setShown(out);
      if (progress < 1) frame.current = requestAnimationFrame(tick);
    };
    frame.current = requestAnimationFrame(tick);
  }, [text, speed]);

  useEffect(() => {
    if (!auto) return;
    let timer;
    const stop = afterBoot(() => {
      timer = setTimeout(run, delay);
    });
    return () => {
      stop();
      clearTimeout(timer);
      cancelAnimationFrame(frame.current);
    };
  }, [auto, delay, run]);

  useEffect(() => () => cancelAnimationFrame(frame.current), []);

  return (
    <span className={className} onPointerEnter={run} aria-label={text}>
      <span aria-hidden="true">{shown || " "}</span>
    </span>
  );
}

/**
 * Calls back once when the element scrolls into view.
 * The huge top margin makes everything *above* the viewport count as seen too, so an
 * element can't stay hidden if a fast scroll (or a busy main thread) skips past it.
 */
function useInView(ref, onEnter, margin = "100000px 0px -12% 0px") {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!("IntersectionObserver" in window)) {
      onEnter();
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          onEnter();
          io.disconnect();
        }
      },
      { rootMargin: margin },
    );
    io.observe(el);
    return () => io.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
}

export function Reveal({ as: Tag = "div", className = "", delay = 0, children, ...rest }) {
  const ref = useRef(null);
  useInView(ref, () => ref.current?.classList.add("is-in"));
  return (
    <Tag ref={ref} className={`reveal ${className}`} style={{ transitionDelay: `${delay}ms` }} {...rest}>
      {children}
    </Tag>
  );
}

/** Splits a heading into words that slide up one after another inside a <Reveal>. */
export function SplitWords({ text }) {
  return (
    <span aria-label={text}>
      {text.split(" ").map((word, i) => (
        <Fragment key={i}>
          <span className="w" aria-hidden="true">
            <span style={{ "--i": i }}>{word}</span>
          </span>{" "}
        </Fragment>
      ))}
    </span>
  );
}

/**
 * Counts up the first number inside a string such as "25,595", "72.55%" or "BDT 35.40",
 * keeping the prefix, suffix, decimals and thousands separators.
 */
export function CountUp({ value, className = "" }) {
  const match = value.match(/[\d,]*\.?\d+/);
  const ref = useRef(null);
  const [display, setDisplay] = useState(value);

  useInView(ref, () => {
    if (!match || reducedMotion()) return;
    const raw = match[0];
    const target = parseFloat(raw.replace(/,/g, ""));
    const decimals = raw.includes(".") ? raw.split(".")[1].length : 0;
    const commas = raw.includes(",");
    const [before, after] = [value.slice(0, match.index), value.slice(match.index + raw.length)];
    const format = (n) =>
      n.toLocaleString("en-US", {
        minimumFractionDigits: decimals,
        maximumFractionDigits: decimals,
        useGrouping: commas,
      });
    const start = performance.now();
    const duration = 1400;
    const tick = (now) => {
      const p = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - p, 4);
      setDisplay(before + format(target * eased) + after);
      if (p < 1) requestAnimationFrame(tick);
    };
    setDisplay(before + format(0) + after);
    requestAnimationFrame(tick);
  });

  return (
    <span ref={ref} className={`tabular-nums ${className}`} aria-label={value}>
      <span aria-hidden="true">{display}</span>
    </span>
  );
}

/**
 * A card with a cursor-following spotlight and lit border. With `tilt`, it also leans
 * towards the cursor in 3D. Pass `as={Link}` to make the whole card a link.
 */
export function Card({ as: Tag = "div", tilt = false, className = "", children, ...rest }) {
  const ref = useRef(null);

  const onMove = (e) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    const x = e.clientX - r.left;
    const y = e.clientY - r.top;
    el.style.setProperty("--mx", `${x}px`);
    el.style.setProperty("--my", `${y}px`);
    if (tilt && e.pointerType === "mouse" && !reducedMotion()) {
      const rx = (y / r.height - 0.5) * -7;
      const ry = (x / r.width - 0.5) * 9;
      el.classList.add("is-tilting");
      el.style.transform = `perspective(1000px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-4px)`;
    }
  };

  const onLeave = () => {
    const el = ref.current;
    if (!el || !tilt) return;
    el.classList.remove("is-tilting");
    el.style.transform = "";
  };

  return (
    <Tag
      ref={ref}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      className={`spot ${tilt ? "tilt" : ""} ${className}`}
      {...rest}
    >
      {children}
    </Tag>
  );
}

/** Wraps a button or link so it leans towards the cursor. */
export function Magnetic({ children, strength = 0.28, className = "" }) {
  const ref = useRef(null);
  const move = (e) => {
    if (e.pointerType !== "mouse" || reducedMotion()) return;
    const r = ref.current.getBoundingClientRect();
    const dx = e.clientX - (r.left + r.width / 2);
    const dy = e.clientY - (r.top + r.height / 2);
    ref.current.style.transform = `translate(${dx * strength}px, ${dy * strength}px)`;
  };
  const leave = () => {
    ref.current.style.transform = "";
  };
  return (
    <span ref={ref} onPointerMove={move} onPointerLeave={leave} className={`magnetic inline-block ${className}`}>
      {children}
    </span>
  );
}

export function Brackets() {
  return (
    <span aria-hidden="true" className="pointer-events-none">
      <span className="bracket bracket-tl" />
      <span className="bracket bracket-tr" />
      <span className="bracket bracket-bl" />
      <span className="bracket bracket-br" />
    </span>
  );
}

export function DhakaClock({ className = "" }) {
  const [time, setTime] = useState(dhakaTime);
  useEffect(() => {
    const id = setInterval(() => setTime(dhakaTime()), 1000);
    return () => clearInterval(id);
  }, []);
  return (
    <span className={`font-mono tabular-nums ${className}`} title="Local time in Dhaka">
      DHK {time}
    </span>
  );
}

/** Marquee that speeds up, follows scroll direction and leans when you scroll fast. */
export function Ticker({ items }) {
  const track = useRef(null);

  useEffect(() => {
    if (reducedMotion()) return;
    let x = 0;
    let last = performance.now();
    let lastY = window.scrollY;
    let boost = 0;
    let dir = 1;
    let raf;
    const tick = (now) => {
      const el = track.current;
      if (!el) return;
      const dt = Math.min(64, now - last);
      last = now;
      const y = window.scrollY;
      const dy = y - lastY;
      lastY = y;
      if (dy !== 0) dir = dy > 0 ? 1 : -1;
      boost = boost * 0.9 + Math.min(80, Math.abs(dy)) * 0.5;
      x -= (0.045 + boost * 0.012) * dir * dt;
      const half = el.scrollWidth / 2;
      if (x <= -half) x += half;
      if (x > 0) x -= half;
      const skew = Math.max(-10, Math.min(10, boost * 0.12 * dir));
      el.style.transform = `translate3d(${x}px,0,0) skewX(${-skew}deg)`;
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  const row = items.map((item) => (
    <span key={item} className="flex items-center gap-8 px-4">
      {item}
      <span className="text-accent" aria-hidden="true">
        ✦
      </span>
    </span>
  ));

  return (
    <div className="overflow-hidden border-y border-rule bg-panel/40 py-4" aria-label={items.join(", ")}>
      <div
        ref={track}
        className="flex w-max font-display text-lg font-light uppercase tracking-wide text-muted will-change-transform md:text-2xl"
        aria-hidden="true"
      >
        {row}
        {row}
      </div>
    </div>
  );
}
