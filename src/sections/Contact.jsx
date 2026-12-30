import { useState } from "react";
import SectionHead from "../components/SectionHead";
import ExternalLink from "../components/ExternalLink";
import { Card, Magnetic, Reveal, Scramble } from "../components/fx";
import { profile } from "../data/profile";

export default function Contact() {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard blocked; the mailto link still works */
    }
  };

  return (
    <section id="contact" className="page py-24">
      <SectionHead index="05" label="Contact" />

      <Card className="mt-12 overflow-hidden border border-rule bg-panel/60 p-6 md:p-12">
        <div
          className="aurora aurora-1 pointer-events-none !right-[-8rem] !top-[-8rem] !h-80 !w-80"
          aria-hidden="true"
        />
        <div className="relative grid gap-12 lg:grid-cols-12 lg:gap-8">
          <Reveal className="lg:col-span-8">
            <p className="label">
              <span className="text-accent">&gt;</span> open channel
            </p>
            <h2 className="mt-5 font-display text-3xl font-light leading-tight md:text-5xl">
              Hiring for a data, BI or automation role? <span className="grad-text">Let&apos;s talk.</span>
            </h2>
            <a
              href={`mailto:${profile.email}`}
              className="mt-8 inline-block break-all font-mono text-lg text-accent underline decoration-accent/40 underline-offset-8 transition-colors hover:decoration-accent md:text-2xl"
            >
              {profile.email}
            </a>
            <div className="mt-6 flex flex-wrap gap-3">
              <Magnetic>
                <a href={`mailto:${profile.email}`} className="btn">
                  <Scramble text="Send email" /> <span aria-hidden="true">→</span>
                </a>
              </Magnetic>
              <Magnetic>
                <button type="button" onClick={copy} className="btn-ghost">
                  {copied ? "Copied ✓" : <Scramble text="Copy address" />}
                </button>
              </Magnetic>
            </div>
          </Reveal>

          <Reveal delay={120} as="dl" className="lg:col-span-4">
            <div className="border-t border-rule py-4">
              <dt className="label">Phone</dt>
              <dd className="mt-1">
                <a className="link" href={`tel:${profile.phone.replace(/[\s-]/g, "")}`}>
                  {profile.phone}
                </a>
              </dd>
            </div>
            <div className="border-t border-rule py-4">
              <dt className="label">Elsewhere</dt>
              <dd className="mt-1 flex gap-5">
                <ExternalLink href={profile.github}>GitHub</ExternalLink>
                <ExternalLink href={profile.linkedin}>LinkedIn</ExternalLink>
              </dd>
            </div>
            <div className="border-t border-rule py-4">
              <dt className="label">Location</dt>
              <dd className="mt-1">{profile.location}</dd>
            </div>
          </Reveal>
        </div>
      </Card>
    </section>
  );
}
