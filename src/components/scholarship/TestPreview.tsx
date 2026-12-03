'use client';
import { useEffect, useState } from 'react';

// A small looping picture of the scholarship test: answer a multiple-choice
// question, write a short function, watch the test cases pass, get a band.
// Illustrative only — the questions are samples, not from the real paper.

const CODE = [
  'def second_largest(nums):',
  '    first = second = None',
  '    for n in nums:',
  '        if first is None or n > first:',
  '            first, second = n, first',
  '        elif n != first and (second is None or n > second):',
  '            second = n',
  '    return second',
];
const SCENES = ['mcq', 'code', 'tests', 'result'] as const;
const DURATION = { mcq: 3200, code: 4200, tests: 2600, result: 3400 };

export default function TestPreview() {
  const [i, setI] = useState(0);
  const [reduced, setReduced] = useState(false);
  const scene = SCENES[i];

  useEffect(() => {
    setReduced(window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  }, []);
  useEffect(() => {
    if (reduced) return;
    const t = setTimeout(() => setI((n) => (n + 1) % SCENES.length), DURATION[scene]);
    return () => clearTimeout(t);
  }, [scene, reduced]);

  return (
    <div className="w-full overflow-hidden rounded-2xl border border-ink/10 bg-white shadow-[0_30px_60px_-30px_rgba(60,40,10,0.45)]" aria-hidden>
      {/* Window bar with the exam clock. */}
      <div className="flex items-center justify-between border-b border-ink/10 bg-cream px-4 py-2.5">
        <div className="flex gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-[#e8a598]" /><span className="h-2.5 w-2.5 rounded-full bg-[#ecc98a]" /><span className="h-2.5 w-2.5 rounded-full bg-[#a9c4a0]" />
        </div>
        <span className="text-xs font-semibold text-muted">Knovate scholarship test</span>
        <span className="rounded-md bg-ink px-2 py-0.5 font-mono text-xs text-cream">{scene === 'mcq' ? '52:10' : scene === 'code' ? '31:45' : scene === 'tests' ? '30:58' : '00:00'}</span>
      </div>

      {/* Section tabs. */}
      <div className="flex gap-1 border-b border-ink/10 px-4 pt-2 text-xs font-semibold">
        <span className={`rounded-t-md px-3 py-1.5 ${scene === 'mcq' ? 'bg-sand text-ink' : 'text-muted'}`}>Aptitude · 40</span>
        <span className={`rounded-t-md px-3 py-1.5 ${scene === 'code' || scene === 'tests' ? 'bg-sand text-ink' : 'text-muted'}`}>Coding · 60</span>
      </div>

      <div className="relative h-[300px] p-5">
        {scene === 'mcq' && (
          <div key="mcq" className="knv-scene">
            <p className="text-xs font-semibold uppercase tracking-wider text-muted">Question 7 of 20</p>
            <p className="mt-2 font-semibold text-ink">A price rises by 20% and then falls by 20%. The final price is…</p>
            <ul className="mt-4 space-y-2 text-sm">
              {['the same as the start', '4% lower than the start', '4% higher than the start', '2% lower than the start'].map((o, k) => (
                <li key={o} className={`flex items-center gap-3 rounded-lg border px-3 py-2 ${k === 1 ? 'knv-pick border-gold bg-gold/10 text-ink' : 'border-ink/10 text-ink/70'}`}>
                  <span className={`flex h-4 w-4 items-center justify-center rounded-full border ${k === 1 ? 'border-gold' : 'border-ink/30'}`}>
                    {k === 1 && <span className="h-2 w-2 rounded-full bg-gold" />}
                  </span>
                  {o}
                </li>
              ))}
            </ul>
          </div>
        )}

        {(scene === 'code' || scene === 'tests') && (
          <div key="code" className="knv-scene">
            <p className="text-sm font-semibold text-ink">Problem 1 · Return the second-largest distinct number</p>
            <pre className="mt-3 overflow-hidden rounded-lg bg-[#2b2620] p-3 font-mono text-[11.5px] leading-[1.55] text-[#f3e7d3]">
              {CODE.map((line, k) => (
                <span
                  key={k}
                  className={`block whitespace-pre ${scene === 'code' ? 'knv-type' : ''}`}
                  style={scene === 'code' ? { animationDelay: `${k * 380}ms` } : undefined}
                >
                  <span className="mr-3 select-none text-[#8a7d6a]">{k + 1}</span>{line}
                </span>
              ))}
            </pre>
            {scene === 'tests' && (
              <ul className="mt-3 flex gap-2 text-xs font-semibold">
                {['Sample 1', 'Sample 2', 'Hidden 1', 'Hidden 2'].map((t, k) => (
                  <li key={t} className="knv-pop flex items-center gap-1.5 rounded-md bg-[#e3eedf] px-2.5 py-1 text-[#35552f]" style={{ animationDelay: `${k * 250}ms` }}>
                    ✓ {t}
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}

        {scene === 'result' && (
          <div key="result" className="knv-scene flex h-full flex-col items-center justify-center text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-muted">Your score</p>
            <p className="mt-1 font-serif text-6xl font-semibold text-ink">82<span className="text-2xl text-muted">/100</span></p>
            <div className="relative mt-5 h-2.5 w-full max-w-[320px] rounded-full bg-sand">
              <span className="knv-grow absolute inset-y-0 left-0 rounded-full bg-gold" style={{ width: '82%' }} />
              {[60, 75, 90].map((m) => <span key={m} className="absolute -top-1 w-0.5 bg-ink/30" style={{ left: `${m}%`, height: 18 }} />)}
            </div>
            <p className="knv-pop mt-6 rounded-full bg-gold px-5 py-2 text-sm font-semibold text-white" style={{ animationDelay: '700ms' }}>
              Merit scholarship · 20% off
            </p>
          </div>
        )}
      </div>

      {/* Progress through the four scenes. */}
      <div className="flex gap-1.5 px-5 pb-4">
        {SCENES.map((s, k) => (
          <span key={s} className={`h-1 flex-1 rounded-full ${k <= i ? 'bg-gold' : 'bg-sand'}`} />
        ))}
      </div>
    </div>
  );
}
