import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import ExternalLink from "../components/ExternalLink";
import { Brackets, Card, CountUp, Reveal, Scramble } from "../components/fx";
import NotFound from "./NotFound";
import { categories, getProject, projects } from "../data/projects";

export default function ProjectDetail() {
  const { slug } = useParams();
  const project = getProject(slug);

  useEffect(() => {
    if (!project) return;
    document.title = `${project.shortTitle ?? project.title} — Rudra Joyti Maitra Soham`;
    return () => {
      document.title = "Rudra Joyti Maitra Soham — Data & Automation";
    };
  }, [project]);

  if (!project) return <NotFound />;

  const index = projects.indexOf(project);
  const next = projects[(index + 1) % projects.length];
  const fileNo = String(index + 1).padStart(2, "0");

  return (
    // Keyed so the intro animations and counters replay when moving to the next project.
    <article key={project.slug} className="page pt-10 md:pt-14">
      <Link to="/projects" className="label transition-colors hover:text-accent">
        ← <Scramble text="All projects" />
      </Link>

      <header className="mt-10 max-w-5xl">
        <p className="label rise">
          <span className="text-accent">File {fileNo}/{String(projects.length).padStart(2, "0")}</span> ·{" "}
          {categories[project.category]} · {project.context}
        </p>
        <h1 className="mt-6 font-display text-[clamp(2rem,5.4vw,4.2rem)] font-light leading-[1.05] tracking-tight">
          <Scramble auto text={project.title} speed={1.6} />
        </h1>
        <p className="rise mt-6 max-w-2xl text-xl text-muted" style={{ animationDelay: "200ms" }}>
          {project.summary}
        </p>
      </header>

      {project.figures.length > 0 && (
        <dl className="rise mt-12 grid gap-4 sm:grid-cols-3" style={{ animationDelay: "300ms" }}>
          {project.figures.map((f) => (
            <Card key={f.label} className="group bracket-on border border-rule bg-panel/60 p-5">
              <Brackets />
              <dt className="sr-only">{f.label}</dt>
              <dd className="grad-text font-display text-4xl font-light tracking-tight md:text-5xl">
                <CountUp value={f.value} />
              </dd>
              <dd className="mt-2 font-mono text-xs uppercase tracking-[0.1em] text-faint">{f.label}</dd>
            </Card>
          ))}
        </dl>
      )}

      <div className="mt-16 grid gap-14 lg:grid-cols-12 lg:gap-8">
        <div className="space-y-14 lg:col-span-7">
          <Reveal as="section">
            <h2 className="label">
              <span className="text-accent">01 /</span> The brief
            </h2>
            <p className="mt-4 text-lg">{project.brief}</p>
          </Reveal>

          <Reveal as="section">
            <h2 className="label">
              <span className="text-accent">02 /</span> What I did
            </h2>
            <ol className="mt-4">
              {project.work.map((step, i) => (
                <li
                  key={step}
                  className="grid grid-cols-[2.5rem_1fr] border-t border-rule py-4 transition-colors hover:bg-panel/60"
                >
                  <span className="pt-1 font-mono text-xs text-accent">{String(i + 1).padStart(2, "0")}</span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>
          </Reveal>

          <Reveal as="section" className="border border-hot/40 bg-hot/5 p-5">
            <h2 className="label !text-hot">⚠ Worth knowing</h2>
            <p className="mt-3 text-muted">{project.caveats}</p>
          </Reveal>
        </div>

        <aside className="lg:col-span-4 lg:col-start-9">
          <dl className="border border-rule bg-panel/50 p-5 lg:sticky lg:top-24">
            <div className="pb-4">
              <dt className="label">Built with</dt>
              <dd className="mt-3 flex flex-wrap gap-2">
                {project.stack.map((s) => (
                  <span key={s} className="border border-accent/30 px-2 py-0.5 font-mono text-xs text-accent">
                    {s}
                  </span>
                ))}
              </dd>
            </div>
            <div className="border-t border-rule py-4">
              <dt className="label">Context</dt>
              <dd className="mt-1">{project.context}</dd>
            </div>
            <div className="border-t border-rule pt-4">
              <dt className="label">Links</dt>
              <dd className="mt-2 flex flex-col items-start gap-1">
                {project.links.map((l) => (
                  <ExternalLink key={l.href} href={l.href}>
                    {l.label}
                  </ExternalLink>
                ))}
              </dd>
            </div>
          </dl>
        </aside>
      </div>

      <Card
        as={Link}
        to={`/projects/${next.slug}`}
        data-cursor="Next"
        className="group mt-24 block border border-rule p-6 transition-colors hover:bg-panel/60 md:p-8"
      >
        <Brackets />
        <span className="label">Next file →</span>
        <span className="glitch mt-3 block font-display text-2xl font-light tracking-tight md:text-4xl">
          {next.shortTitle ?? next.title}
        </span>
      </Card>
    </article>
  );
}
