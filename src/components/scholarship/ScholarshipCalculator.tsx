'use client';
import { useState } from 'react';
import Link from 'next/link';
import { slabs } from '@/data/scholarship';
import { courses } from '@/data/courses';
import { afterScholarship, courseFees, inr } from '@/data/pricing';

// "What would I pay?" — pick a program, drag the score, see the band and fee.
// Uses the same fees and bands as checkout, so it never promises a wrong price.
const options = courses.filter((c) => courseFees[c.id]);
const bands = [...slabs].sort((a, b) => a.minPercent - b.minPercent); // 60, 75, 90

export default function ScholarshipCalculator() {
  const [id, setId] = useState(options[0]?.id ?? '');
  const [score, setScore] = useState(80);
  const fee = courseFees[id] ?? 0;
  const band = slabs.find((s) => score >= s.minPercent); // slabs are highest first
  const award = band?.awardPercent ?? 0;
  const pay = afterScholarship(fee, award);
  const next = bands.find((b) => b.minPercent > score);

  return (
    <div className="grid overflow-hidden rounded-3xl bg-white shadow-[0_24px_60px_-30px_rgba(60,40,10,0.35)] lg:grid-cols-[1.2fr_1fr]">
      <div className="p-7 md:p-10">
        <label className="block text-sm font-semibold text-ink" htmlFor="calc-program">Program</label>
        <select
          id="calc-program"
          value={id}
          onChange={(e) => setId(e.target.value)}
          className="mt-2 w-full rounded-xl border border-ink/15 bg-cream px-4 py-3 text-ink focus:border-gold focus:outline-none"
        >
          {options.map((c) => <option key={c.id} value={c.id}>{c.title} — {inr(courseFees[c.id])}</option>)}
        </select>

        <div className="mt-8 flex items-baseline justify-between">
          <label className="text-sm font-semibold text-ink" htmlFor="calc-score">Your test score</label>
          <span className="font-serif text-3xl font-semibold text-ink">{score}<span className="text-lg text-muted"> / 100</span></span>
        </div>
        <input
          id="calc-score"
          type="range"
          min={0}
          max={100}
          value={score}
          onChange={(e) => setScore(Number(e.target.value))}
          className="mt-3 w-full accent-[#c98a3a]"
        />
        {/* The bands, drawn under the slider at their real positions. */}
        <div className="relative mt-2 h-10 text-xs text-muted" aria-hidden>
          {bands.map((b) => (
            <span key={b.minPercent} className="absolute -translate-x-1/2 text-center" style={{ left: `${b.minPercent}%` }}>
              <span className={`mx-auto block h-2 w-0.5 ${score >= b.minPercent ? 'bg-gold' : 'bg-ink/20'}`} />
              <span className={`mt-1 block font-semibold ${score >= b.minPercent ? 'text-gold-dark' : ''}`}>{b.awardPercent}%</span>
            </span>
          ))}
        </div>
        <p className="mt-2 text-sm text-muted">
          {next
            ? <>Score <strong className="text-ink">{next.minPercent}</strong> to reach the {next.awardPercent}% band.</>
            : <>You are in the top band.</>}
        </p>
      </div>

      <div className="flex flex-col justify-center bg-ink p-7 text-cream md:p-10" aria-live="polite">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-gold">{band ? band.label : 'No scholarship at this score'}</p>
        <p className="mt-3 text-sm text-cream/60">You would pay</p>
        <p className="font-serif text-5xl font-semibold transition-all">{inr(pay)}</p>
        {award > 0 ? (
          <p className="mt-2 text-cream/70">
            <span className="line-through">{inr(fee)}</span> · you save <strong className="text-gold">{inr(fee - pay)}</strong> ({award}%)
          </p>
        ) : (
          <p className="mt-2 text-sm text-cream/70">Scholarships start at {bands[0].minPercent}. You can still enrol at the standard fee, with EMI options.</p>
        )}
        <Link href="/scholarship/apply" className="mt-8 self-start rounded-lg bg-gold px-6 py-3 font-semibold text-white hover:bg-gold-dark">
          Take the free test
        </Link>
      </div>
    </div>
  );
}
