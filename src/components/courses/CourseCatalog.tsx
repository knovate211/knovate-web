'use client';
import Image from 'next/image';
import Link from 'next/link';
import { useMemo, useState } from 'react';
import { catalog, categoryTabs, CatalogCourse, Level } from '@/data/catalog';
import { slabs } from '@/data/scholarship';
import { ArrowRight, BriefcaseIcon, CapIcon, StarIcon } from '@/components/home/Icons';

// The /programs catalog.
// No prices, no sidebar: with nine programs, one row of filters is enough.

const levels: Level[] = ['Beginner', 'Intermediate', 'Advanced'];
const FEATURED = 'full-stack';
// Full Stack Development is a bundle of these four programs (src/data/syllabus.ts).
const bundle = ['java-development', 'frontend', 'sql', 'genai'];

function Pill({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      onClick={onClick}
      aria-pressed={active}
      className={`shrink-0 rounded-full px-4 py-2 text-sm font-medium transition-colors ${
        active ? 'bg-ink text-cream' : 'border border-ink/10 bg-white text-ink/80 hover:border-gold/50'
      }`}
    >
      {children}
    </button>
  );
}

function Icon({ c, size = 48 }: { c: CatalogCourse; size?: number }) {
  return c.image
    ? <Image src={c.image} alt="" width={size} height={size} className="object-contain" style={{ width: size, height: size }} />
    : <span className="text-xl font-bold text-ink">{c.logo}</span>;
}

function Card({ c }: { c: CatalogCourse }) {
  const extra = c.tags.length - 3;
  return (
    <Link
      href={`/programs/${c.slug}`}
      className="group flex flex-col rounded-2xl border border-ink/5 bg-white p-6 shadow-[0_4px_20px_rgba(60,40,10,0.05)] transition hover:-translate-y-0.5 hover:border-gold/40 hover:shadow-[0_16px_40px_-12px_rgba(60,40,10,0.2)]"
    >
      <div className="flex items-start justify-between">
        <span className={`flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br ${c.thumb} p-2`}>
          <span className="flex h-full w-full items-center justify-center rounded-xl bg-white/95"><Icon c={c} size={36} /></span>
        </span>
        <span className="rounded-full bg-sand px-3 py-1 text-xs font-medium text-ink/70">{c.category}</span>
      </div>
      <h3 className="mt-5 font-serif text-xl font-semibold leading-snug text-ink">{c.title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-muted">{c.tagline}</p>
      <div className="mt-4 flex flex-wrap gap-1.5">
        {c.tags.slice(0, 3).map((t) => (
          <span key={t} className="rounded-md bg-[#f6efe3] px-2 py-1 text-xs text-ink/70">{t}</span>
        ))}
        {extra > 0 && <span className="rounded-md px-2 py-1 text-xs text-muted">+{extra} more</span>}
      </div>
      <div className="mt-auto flex items-center justify-between border-t border-ink/5 pt-4 text-sm">
        <span className="text-muted">{c.level} · {c.duration}</span>
        <span className="inline-flex items-center gap-1.5 font-semibold text-gold-dark">
          View program <ArrowRight width={14} height={14} className="transition-transform group-hover:translate-x-1" />
        </span>
      </div>
    </Link>
  );
}

function Featured({ c }: { c: CatalogCourse }) {
  const parts = bundle.map((s) => catalog.find((x) => x.slug === s)).filter(Boolean) as CatalogCourse[];
  return (
    <Link
      href={`/programs/${c.slug}`}
      className="group flex flex-col gap-5 rounded-2xl bg-ink px-6 py-5 text-cream md:flex-row md:items-center md:gap-8 md:px-8"
    >
      <div className="min-w-0 flex-1">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-gold">Career track · {parts.length} programs in one</p>
        <h2 className="mt-1 font-serif text-2xl font-semibold">{c.title}</h2>
        <p className="mt-1 text-sm text-cream/60">{c.level} · {c.duration}</p>
      </div>
      <ul className="flex flex-wrap gap-2">
        {parts.map((p) => (
          <li key={p.slug} className="flex items-center gap-2 rounded-full bg-white/10 py-1 pl-1 pr-3 text-sm">
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white"><Icon c={p} size={18} /></span>
            {p.title.replace(' & Forward Deployed Engineering', '')}
          </li>
        ))}
      </ul>
      <span className="inline-flex shrink-0 items-center gap-2 self-start rounded-lg bg-gold px-5 py-2.5 font-semibold text-white transition-colors group-hover:bg-gold-dark md:self-auto">
        View track <ArrowRight />
      </span>
    </Link>
  );
}

export default function CourseCatalog() {
  const [draft, setDraft] = useState('');
  const [query, setQuery] = useState('');
  const [cat, setCat] = useState<string | null>(null);
  const [lv, setLv] = useState<Level | null>(null);

  const filtering = !!(query || cat || lv);
  const q = query.toLowerCase();
  const results = useMemo(() => catalog.filter((c) =>
    (!cat || c.category === cat) &&
    (!lv || c.level === lv) &&
    (!q || c.title.toLowerCase().includes(q) || c.category.toLowerCase().includes(q) || c.tags.some((t) => t.toLowerCase().includes(q)))
  ), [cat, lv, q]);
  const featured = catalog.find((c) => c.slug === FEATURED)!;
  const grid = results;
  const reset = () => { setCat(null); setLv(null); setQuery(''); setDraft(''); };

  return (
    <>
      {/* Hero: no photo needed; three facts that answer "why here". */}
      <section className="bg-gradient-to-b from-[#f7efe2] to-[#faf6ef]">
        <div className="mx-auto grid max-w-[1360px] items-center gap-10 px-5 py-12 md:px-10 lg:grid-cols-[1.3fr_1fr] lg:py-16">
          <div>
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-gold-dark">Our programs</p>
            <h1 className="font-serif text-4xl font-bold leading-[1.1] tracking-tight text-ink md:text-[52px]">
              Find the program that<br className="hidden md:block" /> fits your next step.
            </h1>
            <p className="mt-5 max-w-[520px] text-[17px] leading-relaxed text-muted">
              {catalog.length} mentor-led programs with live classes, real projects and placement support.
            </p>
            <form onSubmit={(e) => { e.preventDefault(); setQuery(draft.trim()); }} className="mt-7 flex max-w-[560px] overflow-hidden rounded-xl border border-ink/10 bg-white shadow-sm focus-within:border-gold">
              <label className="flex flex-1 items-center gap-3 px-4">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="shrink-0 text-ink/50" aria-hidden><circle cx="11" cy="11" r="7" /><path d="m20 20-4-4" /></svg>
                <span className="sr-only">Search programs</span>
                <input
                  value={draft}
                  onChange={(e) => { setDraft(e.target.value); setQuery(e.target.value.trim()); }}
                  placeholder="Search by program or skill (e.g. Java, React, SQL)"
                  className="w-full bg-transparent py-3.5 text-[15px] text-ink outline-none placeholder:text-muted"
                />
              </label>
              <button className="bg-gold px-6 font-semibold text-white hover:bg-gold-dark">Search</button>
            </form>
          </div>
          <ul className="grid gap-3 sm:grid-cols-3 lg:grid-cols-1">
            {[
              { Icon: CapIcon, t: `${catalog.length} programs`, d: 'Development, Data & AI, Marketing and Testing' },
              { Icon: BriefcaseIcon, t: 'Placement support', d: 'Resume reviews, mock interviews, referrals' },
              { Icon: StarIcon, t: `Up to ${slabs[0].awardPercent}% scholarship`, d: 'One free 60-minute test decides it' },
            ].map(({ Icon: I, t, d }) => (
              <li key={t} className="flex items-center gap-4 rounded-2xl bg-white/80 p-4 shadow-[0_8px_30px_rgba(60,40,10,0.06)]">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#f6e6cf] text-gold-dark"><I width={20} height={20} /></span>
                <span>
                  <span className="block font-semibold text-ink">{t}</span>
                  <span className="text-sm text-muted">{d}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <div className="mx-auto max-w-[1360px] px-5 pb-16 md:px-10">
        {/* One row of filters: category and level. */}
        <div className="sticky top-[72px] z-10 -mx-5 border-b border-ink/5 bg-[#faf6ef]/95 px-5 py-4 backdrop-blur md:-mx-10 md:px-10">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
            <div className="-mx-1 flex gap-2 overflow-x-auto px-1">
              <Pill active={!cat} onClick={() => setCat(null)}>All</Pill>
              {categoryTabs.map((t) => (
                <Pill key={t.label} active={cat === t.label} onClick={() => setCat(cat === t.label ? null : t.label)}>
                  {t.label} <span className="ml-1 opacity-60">{catalog.filter((c) => c.category === t.label).length}</span>
                </Pill>
              ))}
            </div>
            <div className="flex items-center gap-2">
              <span className="text-sm text-muted">Level</span>
              <select
                value={lv ?? ''}
                onChange={(e) => setLv((e.target.value || null) as Level | null)}
                className="rounded-full border border-ink/10 bg-white px-4 py-2 text-sm text-ink"
              >
                <option value="">Any level</option>
                {levels.map((l) => <option key={l} value={l}>{l}</option>)}
              </select>
            </div>
            <p className="ml-auto text-sm text-muted" aria-live="polite">
              {results.length} {results.length === 1 ? 'program' : 'programs'}
              {filtering && <button onClick={reset} className="ml-3 font-semibold text-gold-dark hover:underline">Clear</button>}
            </p>
          </div>
        </div>

        {grid.length ? (
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {grid.map((c) => <Card key={c.slug} c={c} />)}
          </div>
        ) : (
          <div className="mt-8 rounded-2xl bg-white p-10 text-center">
            <p className="font-semibold text-ink">No programs match that.</p>
            <p className="mt-1 text-sm text-muted">Try another skill, or talk to an advisor and we&apos;ll point you to the right one.</p>
            <button onClick={reset} className="mt-4 font-semibold text-gold-dark hover:underline">Show all programs</button>
          </div>
        )}

        {!filtering && <div className="mt-10"><Featured c={featured} /></div>}

        {/* For people who cannot decide. */}
        <div className="mt-14 flex flex-col items-start justify-between gap-6 rounded-3xl border border-gold/30 bg-[#f6e6cf]/60 p-7 md:flex-row md:items-center md:p-10">
          <div>
            <h2 className="font-serif text-2xl font-semibold text-ink md:text-3xl">Not sure where to start?</h2>
            <p className="mt-2 max-w-xl text-muted">
              Tell an advisor about your background and goal, and they&apos;ll suggest a program. Or take the free
              scholarship test and save up to {slabs[0].awardPercent}% on whichever you choose.
            </p>
          </div>
          <div className="flex shrink-0 flex-wrap gap-3">
            <Link href="/contact" className="rounded-lg bg-gold px-5 py-3 font-semibold text-white hover:bg-gold-dark">Talk to an advisor</Link>
            <Link href="/scholarship" className="rounded-lg border border-ink/15 bg-white px-5 py-3 font-semibold text-ink hover:bg-sand">Take the test</Link>
          </div>
        </div>
      </div>
    </>
  );
}
