import { useEffect } from "react";
import { Link, useSearchParams } from "react-router-dom";
import ExternalLink from "../components/ExternalLink";
import { Brackets, Card, CountUp, Reveal, Scramble } from "../components/fx";
import { categories, projects } from "../data/projects";

const filters = [
  ["all", "All", projects.length],
  ...Object.entries(categories).map(([key, label]) => [
    key,
    label,
    projects.filter((p) => p.category === key).length,
  ]),
];

export default function Projects() {
  const [params, setParams] = useSearchParams();
  const active = categories[params.get("type")] ? params.get("type") : "all";
  const shown = active === "all" ? projects : projects.filter((p) => p.category === active);

  useEffect(() => {
    document.title = "Projects — Rudra Joyti Maitra Soham";
    return () => {
      document.title = "Rudra Joyti Maitra Soham — Data & Automation";
    };
  }, []);

  const choose = (key) => setParams(key === "all" ? {} : { type: key }, { replace: true });

  return (
    <div className="page pt-10 md:pt-16">
      <header className="grid gap-8 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-8">
          <p className="label rise">
            <span className="text-accent">//</span> Archive · {projects.length} entries
          </p>
          <h1 className="mt-6 font-display text-[clamp(2.4rem,7vw,5.2rem)] font-light uppercase leading-[0.98] tracking-tight">
            <Scramble auto text="All the" className="block" speed={0.7} />
            <Scramble auto text="projects" className="grad-text block" delay={250} speed={0.7} />
          </h1>
        </div>
        <p className="rise text-muted lg:col-span-4 lg:self-end" style={{ animationDelay: "300ms" }}>
          Everything public on my GitHub. Data and automation work comes first, since that&apos;s what
          I&apos;m looking to do next. Coursework, team and client projects are labelled, and each page
          has a note on what the project doesn&apos;t do yet.
        </p>
      </header>

      <div className="mt-12 flex flex-wrap gap-2" role="group" aria-label="Filter projects">
        {filters.map(([key, label, count]) => (
          <button
            key={key}
            type="button"
            onClick={() => choose(key)}
            aria-pressed={active === key}
            className={`border px-3 py-2 font-mono text-xs uppercase tracking-[0.12em] transition-colors ${
              active === key
                ? "border-accent bg-accent text-void"
                : "border-rule text-muted hover:border-accent hover:text-accent"
            }`}
          >
            {label} <span className="opacity-60">[{count}]</span>
          </button>
        ))}
      </div>

      <div className="mt-8 grid gap-4 md:grid-cols-2">
        {shown.map((p, i) => (
          <Reveal key={`${active}-${p.slug}`} delay={(i % 2) * 80}>
            <Card
              as="article"
              className="group flex h-full flex-col border border-rule bg-panel/50 p-6 transition-colors hover:bg-panel md:p-8"
            >
              <Brackets />
              <p className="label">
                <span className="text-accent">{categories[p.category]}</span> · {p.context}
              </p>
              <h2 className="glitch mt-4 font-display text-2xl font-normal leading-snug">
                <Link to={`/projects/${p.slug}`} data-cursor="Open" className="after:absolute after:inset-0">
                  {p.shortTitle ?? p.title}
                </Link>
              </h2>
              <p className="mt-3 text-muted">{p.summary}</p>

              {p.figures.length > 0 && (
                <dl className="mt-6 grid grid-cols-3 gap-4 border-t border-rule pt-5">
                  {p.figures.slice(0, 3).map((f) => (
                    <div key={f.label}>
                      <dt className="sr-only">{f.label}</dt>
                      <dd className="font-display text-xl font-light tracking-tight text-accent md:text-2xl">
                        <CountUp value={f.value} />
                      </dd>
                      <dd className="mt-1 text-xs leading-snug text-faint">{f.label}</dd>
                    </div>
                  ))}
                </dl>
              )}

              <p className="mt-6 font-mono text-xs text-faint">{p.stack.join("  ·  ")}</p>

              <div className="relative z-10 mt-auto flex flex-wrap gap-x-6 gap-y-2 pt-6 font-mono text-xs uppercase tracking-[0.1em]">
                <Link to={`/projects/${p.slug}`} className="text-accent hover:underline">
                  Open file →
                </Link>
                {p.links.map((l) => (
                  <ExternalLink key={l.href} href={l.href} className="text-muted">
                    {l.label}
                  </ExternalLink>
                ))}
              </div>
            </Card>
          </Reveal>
        ))}
      </div>
    </div>
  );
}
