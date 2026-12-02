'use client';
import { useState } from 'react';

export interface JourneyStep {
  /** Short marker under the dot, e.g. "Step 1". */
  label: string;
  title: string;
  /** e.g. "19 modules" or "Modules 1–5". */
  meta: string;
  /** What opens below when the step is chosen. */
  items: string[];
  /** The last, highlighted step (job prep). */
  finish?: boolean;
}

// A program told as a path: one dot per stage on a line. Choosing a stage
// shows what it covers underneath. Horizontal on wide screens, vertical on phones.
export default function JourneyTimeline({ steps }: { steps: JourneyStep[] }) {
  const [active, setActive] = useState(0);
  const step = steps[active];

  return (
    <div>
      {/* Wide screens: a horizontal line of stages. */}
      <ol className="relative hidden md:grid" style={{ gridTemplateColumns: `repeat(${steps.length}, minmax(0, 1fr))` }}>
        <span className="absolute left-[calc(50%/var(--n))] right-[calc(50%/var(--n))] top-[22px] h-0.5 bg-gold/30" style={{ ['--n' as string]: steps.length }} aria-hidden />
        <span
          className="absolute left-[calc(50%/var(--n))] top-[22px] h-0.5 bg-gold transition-all duration-500"
          style={{ ['--n' as string]: steps.length, width: `calc(${(active / steps.length) * 100}% )` }}
          aria-hidden
        />
        {steps.map((s, i) => {
          const on = i === active;
          const done = i < active;
          return (
            <li key={s.title} className="relative flex flex-col items-center px-2 text-center">
              <button
                onClick={() => setActive(i)}
                aria-pressed={on}
                className="group flex flex-col items-center focus:outline-none"
              >
                <span
                  className={`relative z-10 flex h-11 w-11 items-center justify-center rounded-full border-2 font-serif text-lg font-semibold transition-all ${
                    on ? 'scale-110 border-gold bg-gold text-white shadow-[0_8px_20px_-6px_rgba(201,138,58,0.8)]'
                      : done ? 'border-gold bg-[#f6e6cf] text-gold-dark'
                        : 'border-gold/40 bg-cream text-gold-dark group-hover:border-gold'
                  } group-focus-visible:ring-2 group-focus-visible:ring-gold group-focus-visible:ring-offset-2`}
                >
                  {s.finish ? '★' : i + 1}
                </span>
                <span className="mt-4 text-xs font-semibold uppercase tracking-[0.15em] text-muted">{s.label}</span>
                <span className={`mt-1 max-w-[180px] text-[15px] font-semibold leading-snug ${on ? 'text-ink' : 'text-ink/70 group-hover:text-ink'}`}>{s.title}</span>
                <span className="mt-1 text-sm text-muted">{s.meta}</span>
              </button>
            </li>
          );
        })}
      </ol>

      {/* Phones: a vertical list of stages. */}
      <ol className="relative space-y-1 border-l-2 border-gold/30 pl-6 md:hidden">
        {steps.map((s, i) => (
          <li key={s.title} className="relative">
            <span className={`absolute -left-[35px] top-3 flex h-6 w-6 items-center justify-center rounded-full text-xs font-bold ${i === active ? 'bg-gold text-white' : 'border-2 border-gold/50 bg-cream text-gold-dark'}`}>
              {s.finish ? '★' : i + 1}
            </span>
            <button onClick={() => setActive(i)} aria-pressed={i === active} className="w-full py-2.5 text-left">
              <span className="block text-xs font-semibold uppercase tracking-[0.15em] text-muted">{s.label}</span>
              <span className="block font-semibold text-ink">{s.title}</span>
              <span className="text-sm text-muted">{s.meta}</span>
            </button>
            {i === active && <Detail step={s} />}
          </li>
        ))}
      </ol>

      {/* Wide screens: the chosen stage's contents. */}
      <div className="hidden md:block">
        <Detail step={step} wide />
      </div>
    </div>
  );
}

function Detail({ step, wide }: { step: JourneyStep; wide?: boolean }) {
  return (
    <div className={`${wide ? 'mt-10 p-8' : 'mb-3 mt-1 p-5'} rounded-2xl bg-white shadow-[0_12px_40px_-20px_rgba(60,40,10,0.3)]`}>
      {wide && (
        <div className="mb-5 flex items-baseline justify-between gap-4">
          <h3 className="font-serif text-2xl font-semibold text-ink">{step.title}</h3>
          <span className="text-sm text-muted">{step.meta}</span>
        </div>
      )}
      <ul className={`grid gap-x-8 gap-y-2.5 text-[15px] text-ink/80 ${wide ? 'sm:grid-cols-2 lg:grid-cols-3' : ''}`}>
        {step.items.map((it, j) => (
          <li key={j} className="flex gap-2.5">
            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" aria-hidden />
            {it}
          </li>
        ))}
      </ul>
    </div>
  );
}
