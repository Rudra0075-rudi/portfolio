import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import Orb from "../components/Orb";
import DotField from "../components/DotField";
import { Magnetic, Scramble, Ticker } from "../components/fx";
import { profile } from "../data/profile";
import { reducedMotion } from "../lib/util";

const stack = ["SQL", "Python", "Power BI", "Tableau", "n8n", "Pandas", "Retool", "React", "Gemini", "OpenAI", "Excel", "PyTorch Geometric"];

export default function Hero() {
  const orbRef = useRef(null);
  const copyRef = useRef(null);

  // Gentle parallax: the orb drifts down and the copy fades as you scroll away.
  useEffect(() => {
    if (reducedMotion()) return;
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const y = Math.min(window.scrollY, window.innerHeight);
        if (orbRef.current) orbRef.current.style.transform = `translate3d(0, ${y * 0.22}px, 0) rotate(${y * 0.02}deg)`;
        if (copyRef.current) copyRef.current.style.opacity = String(1 - y / (window.innerHeight * 1.1));
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <>
      <section className="relative isolate overflow-hidden">
        {/* Ambience: drifting colour, then the interactive dot field on top */}
        <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden" aria-hidden="true">
          <div className="aurora aurora-1" />
          <div className="aurora aurora-2" />
          <div className="aurora aurora-3" />
        </div>
        <DotField className="absolute inset-0 -z-10 h-full w-full" />

        <div className="page relative grid min-h-[calc(100svh-4rem)] items-center gap-10 pb-20 pt-8 lg:grid-cols-12 lg:gap-6">
          <div ref={copyRef} className="relative z-10 lg:col-span-7">
            <p className="label rise flex items-center gap-3">
              <span className="text-accent">//</span>
              Data analysis · Automation · Dhaka
            </p>

            <h1 className="mt-7 font-display text-[clamp(2.1rem,4.9vw,4.4rem)] font-light uppercase leading-[0.98] tracking-tight">
              <Scramble auto text="Rudra Joyti" className="block" delay={100} speed={0.6} />
              <Scramble auto text="Maitra Soham" className="grad-text block" delay={400} speed={0.6} />
            </h1>

            <p className="rise mt-8 max-w-xl text-lg text-muted" style={{ animationDelay: "500ms" }}>
              Computer Science graduate from BRAC University. I take data or processes that are a mess
              and turn them into something people can use: SQL and dashboards for the analysis, n8n
              workflows for the repetitive parts, and a plain write-up of what the numbers do and
              don&apos;t say.
            </p>

            <p
              className="rise mt-7 inline-flex items-center gap-3 border border-accent/30 bg-accent/5 px-3 py-2 font-mono text-xs uppercase tracking-[0.12em] text-ink"
              style={{ animationDelay: "650ms" }}
            >
              <span className="relative flex h-2 w-2" aria-hidden="true">
                <span className="ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-70" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
              </span>
              Available · full-time data, BI &amp; automation roles
            </p>

            <div className="rise mt-10 flex flex-wrap items-center gap-3" style={{ animationDelay: "800ms" }}>
              <Magnetic>
                <Link to="/projects" className="btn">
                  <Scramble text="Explore projects" /> <span aria-hidden="true">→</span>
                </Link>
              </Magnetic>
              <Magnetic>
                <a className="btn-ghost" href={`mailto:${profile.email}`}>
                  <Scramble text="Email" />
                </a>
              </Magnetic>
              <Magnetic>
                <a className="btn-ghost" href={profile.github} target="_blank" rel="noreferrer">
                  <Scramble text="GitHub" />
                </a>
              </Magnetic>
              <Magnetic>
                <a className="btn-ghost" href={profile.linkedin} target="_blank" rel="noreferrer">
                  <Scramble text="LinkedIn" />
                </a>
              </Magnetic>
            </div>

            <p className="rise label mt-10 hidden md:block" style={{ animationDelay: "1000ms" }}>
              psst · press <kbd>`</kbd> for a terminal, or click anywhere to make waves
            </p>
          </div>

          {/* Orb with HUD readouts. On phones it sits behind the copy as decoration. */}
          <div className="pointer-events-none absolute -right-24 top-0 w-[22rem] opacity-60 sm:w-[28rem] lg:pointer-events-auto lg:relative lg:right-auto lg:top-auto lg:col-span-5 lg:w-auto lg:opacity-100">
            <div ref={orbRef} className="will-change-transform">
              <div className="rise relative" style={{ animationDelay: "300ms" }}>
                <Orb className="mx-auto w-full lg:-ml-[9%] lg:w-[118%]" />
                <div className="label absolute left-0 top-[8%] hidden lg:block">
                  <span className="text-accent">OBJ-01</span>
                  <br />
                  drag to rotate
                </div>
                <div className="label absolute right-0 top-[14%] hidden text-right lg:block">
                  23.81° N
                  <br />
                  90.41° E
                </div>
                <div className="label absolute bottom-[6%] left-[4%] hidden lg:block">
                  SYS <span className="text-accent">ONLINE</span>
                  <span className="blink text-accent">_</span>
                </div>
              </div>
            </div>
          </div>

          <a
            href="#work"
            className="label absolute bottom-6 left-4 hidden items-center gap-3 transition-colors hover:text-accent sm:left-8 lg:flex"
          >
            <span className="relative inline-block h-10 w-px overflow-hidden bg-rule" aria-hidden="true">
              <span className="float absolute inset-x-0 top-0 h-4 bg-accent" style={{ animationDuration: "2s" }} />
            </span>
            Scroll
          </a>
        </div>
      </section>

      <Ticker items={stack} />
    </>
  );
}
