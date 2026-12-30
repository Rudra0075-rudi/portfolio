import { Reveal, Scramble, SplitWords } from "./fx";

// Section opener: index + label on a rule with an accent tick, then a heading whose
// words slide up one after another.
export default function SectionHead({ index, label, title, aside }) {
  return (
    <Reveal>
      <div className="relative border-t border-rule pt-4">
        <span className="absolute -top-px left-0 h-px w-16 bg-gradient-to-r from-accent to-accent2" aria-hidden="true" />
        <div className="flex items-baseline justify-between gap-4">
          <p className="label">
            {index && <span className="text-accent">[{index}] </span>}
            <Scramble text={label} />
          </p>
          {aside}
        </div>
      </div>
      {title && (
        <h2 className="mt-8 max-w-4xl font-display text-3xl font-light leading-[1.15] tracking-tight md:text-5xl">
          <SplitWords text={title} />
        </h2>
      )}
    </Reveal>
  );
}
