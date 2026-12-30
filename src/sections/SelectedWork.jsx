import { Link } from "react-router-dom";
import SectionHead from "../components/SectionHead";
import { Brackets, Card, CountUp, Reveal } from "../components/fx";
import { categories, projects } from "../data/projects";

const featured = projects.filter((p) => p.featured);

export default function SelectedWork() {
  return (
    <section id="work" className="page py-24">
      <SectionHead
        index="01"
        label="Selected work"
        title="Things I've built and analysed lately."
        aside={
          <Link to="/projects" className="font-mono text-xs uppercase tracking-[0.12em] text-accent hover:underline">
            All {projects.length} projects →
          </Link>
        }
      />

      <div className="mt-12 grid gap-4 md:grid-cols-2">
        {featured.map((p, i) => {
          const figure = p.figures[0];
          return (
            <Reveal key={p.slug} delay={i * 90}>
              <Card
                as={Link}
                tilt
                to={`/projects/${p.slug}`}
                data-cursor="View"
                className="group flex h-full flex-col border border-rule bg-panel/60 p-6 backdrop-blur-sm transition-colors hover:bg-panel md:p-8"
              >
                <Brackets />
                <div className="flex items-start justify-between gap-4">
                  <p className="label">
                    <span className="text-accent">{String(i + 1).padStart(2, "0")}</span> · {categories[p.category]} · {p.context}
                  </p>
                  <span
                    aria-hidden="true"
                    className="font-mono text-accent transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  >
                    ↗
                  </span>
                </div>

                {figure && (
                  <div className="mt-10">
                    <CountUp value={figure.value} className="grad-text font-display text-5xl font-light tracking-tight md:text-6xl" />
                    <div className="mt-2 font-mono text-xs uppercase tracking-[0.12em] text-faint">{figure.label}</div>
                  </div>
                )}

                <h3 className="glitch mt-10 font-display text-xl font-normal leading-snug md:text-2xl">{p.title}</h3>
                <p className="mt-3 text-muted">{p.summary}</p>
                <p className="mt-auto pt-6 font-mono text-xs text-faint">{p.stack.join("  ·  ")}</p>
              </Card>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
