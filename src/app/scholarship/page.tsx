import type { Metadata } from 'next';
import Section, { Eyebrow, Heading } from '@/components/Section';
import Button from '@/components/Button';
import FAQ from '@/components/FAQ';
import AwardSlabs from '@/components/scholarship/AwardSlabs';
import HowItWorks from '@/components/scholarship/HowItWorks';
import TestFormatCard from '@/components/scholarship/TestFormatCard';
import TestPreview from '@/components/scholarship/TestPreview';
import ScholarshipCalculator from '@/components/scholarship/ScholarshipCalculator';
import { eligibility, faqs, slabs, testFormat } from '@/data/scholarship';
import { site } from '@/data/site';

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000';

export const metadata: Metadata = {
  title: 'Scholarship',
  description: `Earn up to ${slabs[0].awardPercent}% off any Knovate career track. Sit a ${testFormat.durationMinutes}-minute test of aptitude and live coding — free to apply, result the same day.`,
  alternates: { canonical: '/scholarship' },
  openGraph: {
    title: `Knovate Scholarship — up to ${slabs[0].awardPercent}% off your program`,
    description: `A ${testFormat.durationMinutes}-minute test decides it. Free to apply, no documents, result the same day.`,
    url: `${siteUrl}/scholarship`,
  },
};

// Structured data so the programme is eligible for rich results. Kept in step
// with data/scholarship.ts rather than hand-written.
const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map((f) => ({
    '@type': 'Question',
    name: f.q,
    acceptedAnswer: { '@type': 'Answer', text: f.a },
  })),
};

export default function ScholarshipPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* Hero — the offer on the left, a looping picture of the test on the right. */}
      <section className="bg-gradient-to-b from-[#f7efe2] to-[#faf6ef]">
        <div className="mx-auto grid max-w-content items-center gap-12 px-5 py-14 md:px-8 lg:grid-cols-[1fr_1fr] lg:py-20">
          <div>
            <Eyebrow>Knovate Scholarship</Eyebrow>
            <h1 className="font-serif text-4xl font-semibold leading-[1.08] text-ink md:text-[56px]">
              Let your ability decide what you pay
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted">
              Sit one {testFormat.durationMinutes}-minute test — aptitude, programming fundamentals and
              two coding problems. Score well and up to{' '}
              <strong className="text-ink">{slabs[0].awardPercent}% of your program fee</strong> is
              covered. No documents, no application fee, no income proof.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button href="/scholarship/apply" className="px-7 py-3 text-base">
                Apply for a scholarship
              </Button>
              <Button href="#calculator" variant="outline" className="px-7 py-3 text-base">
                What would I pay?
              </Button>
            </div>
            <dl className="mt-9 grid max-w-md grid-cols-3 gap-4 border-t border-ink/10 pt-6">
              {[
                ['Free', 'to apply'],
                [`${testFormat.durationMinutes} min`, 'one sitting'],
                ['Same day', 'result'],
              ].map(([n, l]) => (
                <div key={l}>
                  <dt className="sr-only">{l}</dt>
                  <dd className="font-serif text-2xl font-semibold text-gold-dark">{n}</dd>
                  <dd className="text-sm text-muted">{l}</dd>
                </div>
              ))}
            </dl>
          </div>
          <TestPreview />
        </div>
      </section>

      <Section id="awards" className="!pt-14">
        <div className="mb-10 text-center">
          <Eyebrow>What you can earn</Eyebrow>
          <Heading>Three bands, decided by your score</Heading>
          <p className="mx-auto mt-3 max-w-xl text-muted">
            The paper is out of {testFormat.totalMarks}. Where you land decides the band — there is
            no interview, no panel and no quota.
          </p>
        </div>
        <AwardSlabs />
      </Section>

      <Section id="calculator" className="scroll-mt-24 !pt-0">
        <div className="mb-8 text-center">
          <Eyebrow>Try it</Eyebrow>
          <Heading>What would you pay?</Heading>
          <p className="mx-auto mt-3 max-w-xl text-muted">
            Pick a program and drag the score. These are the real fees and bands used at checkout.
          </p>
        </div>
        <ScholarshipCalculator />
      </Section>

      <Section id="how" className="bg-sand/40">
        <div className="mb-10 text-center">
          <Eyebrow>How it works</Eyebrow>
          <Heading>Applied to enrolled, in one afternoon</Heading>
        </div>
        <HowItWorks />
      </Section>

      <Section id="format">
        <div className="grid items-start gap-10 lg:grid-cols-2">
          <div>
            <Eyebrow>The test</Eyebrow>
            <Heading>Exactly what you will be asked</Heading>
            <p className="mt-4 leading-relaxed text-muted">
              It is the same testing platform our placement drives run on — a real code editor, real
              test cases, and a clock that runs on our servers rather than in your browser.
            </p>
            <p className="mt-4 leading-relaxed text-muted">
              You are applying to <em>learn</em> the subject, so we do not examine you on it. The
              questions cover reasoning, arithmetic and programming basics that any beginner can
              prepare for in an evening.
            </p>
            <div className="mt-7">
              <Button href="/scholarship/apply">Apply now</Button>
            </div>
          </div>
          <TestFormatCard />
        </div>
      </Section>

      {/* How to prepare — topics and a few sample questions. */}
      <Section className="bg-ink text-cream">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.3fr]">
          <div>
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-gold">How to prepare</p>
            <h2 className="font-serif text-3xl font-semibold leading-tight md:text-4xl">Ready in an evening</h2>
            <p className="mt-4 leading-relaxed text-[#d9cfbd]">
              The test checks how you think, not what you have already studied. Brush up on these and
              you will recognise every question type.
            </p>
            <div className="mt-8 space-y-6">
              {[
                ['Aptitude', ['Percentages, ratios and averages', 'Number series and patterns', 'Logical reasoning and puzzles']],
                ['Programming basics', ['Variables, loops and conditions', 'Arrays and strings', 'Writing and calling functions']],
              ].map(([t, items]) => (
                <div key={t as string}>
                  <h3 className="font-semibold text-gold">{t}</h3>
                  <ul className="mt-2 space-y-1.5 text-[15px] text-cream/85">
                    {(items as string[]).map((i) => (
                      <li key={i} className="flex gap-2.5"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" aria-hidden />{i}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
          <div>
            <p className="text-sm font-semibold text-cream/60">Sample questions — the same style as the real paper</p>
            <div className="mt-4 space-y-4">
              {[
                { tag: 'Aptitude', q: 'A price rises by 20% and then falls by 20%. How does the final price compare with the start?', a: '4% lower. 100 → 120 → 96.' },
                { tag: 'Reasoning', q: 'What comes next: 2, 6, 12, 20, 30, …?', a: '42. The gaps grow by 2 each time: 4, 6, 8, 10, 12.' },
                { tag: 'Coding', q: 'Write a function that returns the second-largest distinct number in a list, or nothing if there is none.', a: 'Track the largest and second-largest in one pass. Watch for repeats and lists with one item.' },
              ].map((x) => (
                <details key={x.q} className="group rounded-2xl bg-white/[0.06] p-5 open:bg-white/[0.09]">
                  <summary className="flex cursor-pointer list-none items-start justify-between gap-4">
                    <span>
                      <span className="text-xs font-bold uppercase tracking-[0.15em] text-gold">{x.tag}</span>
                      <span className="mt-1 block font-semibold leading-snug">{x.q}</span>
                    </span>
                    <span className="mt-5 shrink-0 text-sm font-semibold text-gold group-open:hidden">Show answer</span>
                    <span className="mt-5 hidden shrink-0 text-sm font-semibold text-gold group-open:inline">Hide</span>
                  </summary>
                  <p className="mt-3 border-t border-white/10 pt-3 text-[15px] text-[#d9cfbd]">{x.a}</p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </Section>

      <Section className="bg-sand/40">
        <div className="grid gap-10 lg:grid-cols-2">
          <div>
            <Eyebrow>Who can apply</Eyebrow>
            <Heading>Open to anyone willing to sit the test</Heading>
            <ul className="mt-6 space-y-4">
              {eligibility.map((e) => (
                <li key={e} className="flex gap-3 text-muted">
                  <svg className="mt-1 shrink-0" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#8ba888" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M20 6L9 17l-5-5" />
                  </svg>
                  <span className="leading-relaxed">{e}</span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <Eyebrow>Questions</Eyebrow>
            <Heading>Before you start</Heading>
            <div className="mt-6">
              <FAQ items={faqs} />
            </div>
          </div>
        </div>
      </Section>

      <Section className="text-center">
        <Heading>Ready when you are</Heading>
        <p className="mx-auto mt-3 max-w-xl text-muted">
          The form takes a minute. The test takes an hour. Between them sits up to{' '}
          {slabs[0].awardPercent}% of your fee.
        </p>
        <div className="mt-7 flex flex-wrap justify-center gap-3">
          <Button href="/scholarship/apply" className="px-7 py-3 text-base">
            Apply for a scholarship
          </Button>
          <Button href="/programs" variant="outline" className="px-7 py-3 text-base">
            Browse the programs
          </Button>
        </div>
        <p className="mt-6 text-sm text-muted">
          Prefer to talk it through first? Call {site.phone} or{' '}
          <a href={`mailto:${site.email}`} className="font-semibold text-gold-dark underline">
            email us
          </a>
          .
        </p>
      </Section>
    </>
  );
}
