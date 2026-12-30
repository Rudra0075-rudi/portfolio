import { Link } from "react-router-dom";
import SectionHead from "../components/SectionHead";
import ExternalLink from "../components/ExternalLink";
import { Reveal } from "../components/fx";

// Mean AUROC over the 8 held-out cohorts, from the CoDA-GAT README.
const results = [
  { model: "Best tabular baseline (CatBoost)", auroc: 0.842, best: true },
  { model: "CoDA-GAT, five-seed ensemble", auroc: 0.83 },
  { model: "Same network, feature-permuted graph", auroc: 0.829 },
  { model: "Same network, no edges at all", auroc: 0.827 },
  { model: "CoDA-GAT, mean per seed", auroc: 0.822 },
];

export default function Research() {
  return (
    <section id="research" className="page py-24">
      <SectionHead
        index="02"
        label="Research"
        title="Does a gene network help spot liver fibrosis in patients the model hasn't seen?"
      />

      <div className="mt-12 grid gap-12 lg:grid-cols-12 lg:gap-8">
        <Reveal className="space-y-5 text-muted lg:col-span-6">
          <p className="text-lg text-ink">
            That was the question for my undergraduate thesis at BRAC University, in a team of five.
            Short answer: <span className="text-hot">no</span>, at least not at this data scale.
          </p>
          <p>
            We built CoDA-GAT, a graph attention network over a 72-gene interaction graph, and tested
            it on public gene-expression data from 8 separate patient cohorts. Each cohort was held out
            in turn, so the model was always judged on a study it had never trained on.
          </p>
          <p>
            A gradient-boosted tabular model beat it. Swapping the real gene graph for an empty or
            shuffled one made no real difference either. We reported that as the result, and published
            every run, including the ones that went against us.
          </p>

          <div className="flex flex-wrap gap-x-6 gap-y-2 pt-3 text-ink">
            <Link to="/projects/coda-gat" className="link">
              Full write-up →
            </Link>
            <ExternalLink href="https://github.com/Rudra0075-rudi/CoDA-GAT">Code</ExternalLink>
            <ExternalLink href="https://doi.org/10.5281/zenodo.24470811">Dataset</ExternalLink>
          </div>
        </Reveal>

        <Reveal delay={120} className="lg:col-span-5 lg:col-start-8">
          <div className="border border-rule bg-panel/60 p-5 backdrop-blur-sm md:p-6">
            <p className="label flex justify-between">
              <span>Mean AUROC · 8 held-out cohorts</span>
              <span className="text-hot"><span className="blink">●</span> REC</span>
            </p>
            <ul className="mt-5 space-y-4">
              {results.map((r, i) => (
                <li key={r.model}>
                  <div className="flex items-baseline justify-between gap-4 text-sm">
                    <span className={r.best ? "text-ink" : "text-muted"}>{r.model}</span>
                    <span className={`font-mono tabular-nums ${r.best ? "text-accent" : "text-muted"}`}>
                      {r.auroc.toFixed(3)}
                    </span>
                  </div>
                  {/* Bars are drawn on a 0–1 scale, so the near-tie is visible as a near-tie. */}
                  <div className="mt-2 h-1 bg-rule">
                    <div style={{ width: `${r.auroc * 100}%` }} className="h-full">
                      <div
                        className={`bar h-full ${
                          r.best ? "bg-gradient-to-r from-accent to-accent2 shadow-[0_0_12px_rgb(var(--accent)/0.6)]" : "bg-muted/50"
                        }`}
                        style={{ transitionDelay: `${300 + i * 140}ms` }}
                      />
                    </div>
                  </div>
                </li>
              ))}
            </ul>
            <p className="mt-6 border-t border-rule pt-4 font-mono text-[0.7rem] uppercase tracking-[0.1em] text-faint">
              1,064 samples · 72 genes · 321 STRING edges · leave-one-dataset-out
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
