import SectionHead from "../components/SectionHead";
import { Brackets, Reveal } from "../components/fx";
import photo from "../assets/myphoto.webp";

const facts = [
  ["Based in", "Dhaka, Bangladesh"],
  ["Education", "B.Sc. in Computer Science, BRAC University, 2026"],
  ["Freelancing", "Since 2024, alongside the degree"],
  ["Looking for", "Full-time roles in data analysis, BI or automation"],
];

export default function About() {
  return (
    <section id="about" className="page py-24">
      <SectionHead index="03" label="About" />

      <div className="mt-12 grid gap-12 lg:grid-cols-12 lg:gap-10">
        <Reveal className="lg:col-span-4">
          <figure className="group bracket-on relative mx-auto max-w-xs border border-rule bg-panel lg:max-w-none">
            <Brackets />
            <div className="relative aspect-[4/5] overflow-hidden">
              <div
                className="absolute inset-x-0 bottom-0 h-2/3 bg-gradient-to-t from-accent/25 to-transparent"
                aria-hidden="true"
              />
              <img
                src={photo}
                alt="Rudra Joyti Maitra Soham"
                loading="lazy"
                className="absolute inset-x-0 bottom-0 mx-auto h-[94%] w-auto object-contain object-bottom"
              />
            </div>
            <figcaption className="label flex justify-between border-t border-rule px-3 py-2">
              <span>ID · RJMS</span>
              <span className="text-accent">Verified human</span>
            </figcaption>
          </figure>
        </Reveal>

        <Reveal delay={100} className="space-y-5 text-lg lg:col-span-5">
          <p className="font-display text-2xl font-light leading-snug md:text-3xl">
            If something is being done by hand every week, I want to know why, and whether it still
            needs to be.
          </p>
          <p className="text-muted">
            Through my degree I kept a campus ambassador role and paid client work running alongside
            the coursework, and that mix is still how I like to work.
          </p>
          <p className="text-muted">
            The part I enjoy most is when the messy part clicks into something clear: a dashboard that
            answers the actual question, a workflow that gives someone their afternoon back, a finding
            explained plainly to people who don&apos;t want the technical detail. I&apos;d rather
            report the honest result than the flattering one.
          </p>
        </Reveal>

        <Reveal delay={200} as="dl" className="lg:col-span-3">
          {facts.map(([k, v]) => (
            <div key={k} className="border-t border-rule py-4">
              <dt className="label">{k}</dt>
              <dd className="mt-1">{v}</dd>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
