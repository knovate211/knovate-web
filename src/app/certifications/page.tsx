import type { Metadata } from 'next';
import { pageMeta } from '@/lib/seo';
import Link from 'next/link';
import Section, { Heading } from '@/components/Section';
import CTASection from '@/components/CTASection';
import FAQ from '@/components/FAQ';
import ExamGrid from '@/components/certification/ExamGrid';
import VerifyLookup from '@/components/certification/VerifyLookup';
import CertificateA from '@/components/certification/CertificateA';
import { courseSummary } from '@/components/certification/courseSummaries';
import { attemptsLabel, getCertificationConfig, type CertificationExam } from '@/lib/api';

export const metadata: Metadata = pageMeta({
  title: 'Online Certification Exams for Developers',
  description:
    'Prove your skills with a proctored online certification exam. Sit it from home, get your result immediately, and earn a certificate employers can verify.',
  path: '/certifications',
});

// The catalogue is read at request time: an exam disappears from sale the
// moment staff pause it or its paper goes back to draft.
export const dynamic = 'force-dynamic';

async function loadExams(): Promise<{ exams: CertificationExam[]; reachable: boolean }> {
  try {
    const cfg = await getCertificationConfig();
    return { exams: cfg.exams, reachable: true };
  } catch {
    // A backend that is down must not render an empty catalogue that reads as
    // "we sell nothing" — the page says so instead.
    return { exams: [], reachable: false };
  }
}

const Check = () => (
  <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#6b8f68" strokeWidth="2.2"><path d="M5 12l5 5L20 7" /></svg>
);

const range = (xs: number[], unit = '') => {
  if (!xs.length) return '';
  const lo = Math.min(...xs), hi = Math.max(...xs);
  return lo === hi ? `${lo}${unit}` : `${lo}–${hi}${unit}`;
};

export default async function CertificationsPage() {
  const { exams, reachable } = await loadExams();
  // The link validity is set per exam; quote it when every open exam agrees.
  const days = new Set(exams.map((e) => e.linkValidDays));
  const validFor = days.size === 1 ? `within ${[...days][0]} days` : 'within the validity of your link';

  const tries = new Set(exams.map((e) => e.attempts ?? 1));
  const feeCovers = tries.size === 1 ? attemptsLabel([...tries][0]) : 'your attempts';
  const minutes = range(exams.map((e) => e.durationMinutes), ' minutes');
  const pass = range(exams.map((e) => e.passPercent), '%');
  const camera = exams.some((e) => e.cameraRequired);

  const faqs = [
    { q: 'Do I need to take the program first?', a: 'No. Anyone can register. The program syllabus on each exam page shows what the exam covers, so you can prepare on your own or with us.' },
    { q: 'How long is the exam and what is the pass mark?', a: minutes
      ? `Exams run ${minutes} and the pass mark is ${pass}. Each exam card shows its exact duration, total marks and pass mark.`
      : 'Each exam page shows its duration, total marks and pass mark before you pay.' },
    { q: 'Can I take it on my phone?', a: 'No. You need a laptop or desktop with a recent Chrome, Edge or Firefox, because the exam runs fullscreen.' },
    { q: 'Do I need a webcam?', a: camera ? 'For proctored exams, yes — your camera must be on for the whole attempt. The exam page tells you before you pay.' : 'The exam page tells you before you pay whether your camera needs to be on.' },
    { q: 'What happens if I do not pass?', a: 'You see your score straight away. Resits open seven days after an attempt. If your fee covers more than one attempt, the next one uses a different set of questions.' },
    { q: 'What if my exam link does not arrive?', a: 'Check your spam folder, then contact us and we will resend it. Your paid attempt is never lost.' },
    { q: 'How is this different from a program certificate?', a: 'A program certificate says you completed a Knovate program. An exam certificate says you passed an independent, proctored test, and it shows your score. You can earn both.' },
    { q: 'How does an employer check my certificate?', a: 'Every certificate has a credential ID and a public page on knovate.com that confirms it is genuine. They can also enter the ID at the bottom of this page.' },
  ];

  const steps = [
    { t: 'Register and pay', d: `Pick an exam and pay securely through Cashfree. One fee covers ${feeCovers}${[...tries][0] > 1 && tries.size === 1 ? ', each with different questions' : ''}.` },
    { t: 'Get your exam link', d: 'It arrives by email within a minute. No account or password needed.' },
    { t: 'Sit it when you are ready', d: `Any time ${validFor}, in one sitting, fullscreen and proctored.` },
    { t: 'Pass, get certified', d: 'Your certificate is issued instantly, with a link to share on LinkedIn or your CV.' },
  ];

  return (
    <>
      {/* Hero */}
      <section className="bg-sand">
        <div className="mx-auto flex max-w-content flex-wrap items-center gap-14 px-6 pb-20 pt-16 md:pt-20">
          <div className="flex min-w-0 flex-[1_1_480px] flex-col gap-5">
            <p className="text-[13px] font-semibold uppercase tracking-[0.12em] text-terracotta">Knovate certification</p>
            <h1 className="font-serif text-4xl font-semibold leading-[1.05] text-ink md:text-[56px]">
              Prove what you can do — with a certificate employers can check.
            </h1>
            <p className="max-w-xl text-lg leading-relaxed text-muted">
              Sit one proctored online exam from home. It is marked the moment you finish, and if you
              pass, your certificate is issued instantly with its own verification link.
            </p>
            <div className="mt-2 flex flex-wrap gap-3">
              <a href="#exams" className="rounded-lg bg-ink px-6 py-3.5 font-semibold text-cream hover:bg-ink/90">Browse exams</a>
              <a href="#verify" className="rounded-lg border border-ink/30 px-6 py-3.5 font-semibold text-ink hover:border-ink/60">Verify a certificate</a>
            </div>
            <div className="mt-4 flex flex-wrap gap-x-7 gap-y-2 text-sm text-ink/80">
              <span className="flex items-center gap-2"><Check />Sit it any time {validFor}</span>
              <span className="flex items-center gap-2"><Check />Result in seconds</span>
              <span className="flex items-center gap-2"><Check />Public verification link</span>
            </div>
          </div>

          {/* Sample certificate — the same drawing a candidate receives. */}
          <div className="flex min-w-0 flex-[1_1_420px] justify-center" aria-hidden="true">
            <div className="w-full max-w-[560px] -rotate-[1.5deg] rounded-xl bg-white p-2 shadow-[0_24px_48px_-24px_rgba(43,38,32,.35)]">
              <CertificateA
                holderName="Your name here"
                title={exams[0]?.title ?? 'Java Development'}
                description={
                  courseSummary(exams[0]?.title ?? 'Java Development') ||
                  'Tested on the full syllabus of the matching Knovate course in one proctored online exam.'
                }
                scorePercent={0}
                issuedAt={new Date().toISOString()}
                credentialId="KNV-XXXX-XXXX"
              />
            </div>
          </div>
        </div>
      </section>

      {/* How it works */}
      <Section className="!pb-4">
        <Heading>How it works</Heading>
        <ol className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, i) => (
            <li key={s.t} className="flex flex-col gap-2.5 rounded-xl border border-ink/10 bg-white p-6">
              <span className={`flex h-9 w-9 items-center justify-center rounded-full font-semibold ${i === 3 ? 'bg-sage text-white' : 'bg-ink text-cream'}`}>{i + 1}</span>
              <h3 className="text-[17px] font-semibold text-ink">{s.t}</h3>
              <p className="text-sm leading-relaxed text-muted">{s.d}</p>
            </li>
          ))}
        </ol>
      </Section>

      {/* Why get certified */}
      <Section className="!pb-4">
        <Heading>Why get certified</Heading>
        <p className="mt-1.5 max-w-2xl text-muted">A course list on a CV says what you studied. A certificate from a proctored exam says you can do it — and anyone can check it.</p>
        <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { t: 'Looking for your first job', d: 'Add a credential with a score to your CV and LinkedIn, so a recruiter has something concrete to go on.' },
            { t: 'Switching careers', d: 'Show that you have learnt a new stack on your own, without needing a degree in it.' },
            { t: 'Already working', d: 'Back up a promotion or a move to a new team with an independent check of your skills.' },
            { t: 'Hiring', d: 'Check any Knovate certificate in seconds with its credential ID — no emails or calls needed.' },
          ].map((c) => (
            <div key={c.t} className="rounded-xl bg-white p-6 shadow-[0_8px_30px_rgba(60,40,10,0.06)]">
              <h3 className="text-[17px] font-semibold text-ink">{c.t}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{c.d}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* What the exam is like */}
      <Section className="!pb-4">
        <div className="grid gap-10 lg:grid-cols-2">
          <div>
            <Heading>What the exam is like</Heading>
            <p className="mt-3 leading-relaxed text-muted">
              Every exam is built from a Knovate program syllabus, so you know exactly what to prepare.
              Open any exam to see the modules it covers.
            </p>
            <ul className="mt-6 space-y-4">
              {[
                ['Built on a real syllabus', 'Questions come from the modules listed on the exam page — nothing outside them.'],
                ['Marked automatically', 'Your score appears when you finish. Coding answers take about a minute longer to mark.'],
                ['Timed by our server', `The clock${minutes ? ` (${minutes})` : ''} is set on our side and does not pause, so everyone gets the same time.`],
                ['Fresh questions on a retry', 'If your fee covers more than one attempt, each one gets a different set of questions.'],
              ].map(([t, d]) => (
                <li key={t} className="flex gap-3">
                  <span className="mt-0.5"><Check /></span>
                  <span><span className="block font-semibold text-ink">{t}</span><span className="text-sm leading-relaxed text-muted">{d}</span></span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <Heading>How we keep it fair</Heading>
            <p className="mt-3 leading-relaxed text-muted">
              A certificate is only worth something if it cannot be faked. That is why every exam is proctored.
            </p>
            <ul className="mt-6 space-y-4">
              {[
                ['Fullscreen only', 'The exam runs fullscreen in your browser for the whole attempt.'],
                ['Tab switches are recorded', 'Leaving the exam tab is logged; repeated switching ends the attempt.'],
                ...(camera ? [['Camera on', 'Proctored exams need your webcam on. The exam page says so before you pay.']] : []),
                ['A person reviews flagged attempts', 'If anything is flagged, someone on our team looks at it before a certificate is issued.'],
              ].map(([t, d]) => (
                <li key={t} className="flex gap-3">
                  <span className="mt-0.5"><Check /></span>
                  <span><span className="block font-semibold text-ink">{t}</span><span className="text-sm leading-relaxed text-muted">{d}</span></span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      {/* Exams */}
      <Section id="exams" className="!pb-4">
        <Heading>Choose your exam</Heading>
        <p className="mb-6 mt-1.5 text-muted">Each exam maps to a Knovate program syllabus.</p>
        {!reachable ? (
          <p className="rounded-xl border border-ink/10 bg-white p-8 text-center text-muted">
            We could not load the exam list just now. Please refresh, or{' '}
            <Link href="/contact" className="font-semibold text-gold-dark">contact us</Link> and we
            will register you directly.
          </p>
        ) : exams.length === 0 ? (
          <p className="rounded-xl border border-ink/10 bg-white p-8 text-center text-muted">
            No exams are open for registration right now.{' '}
            <Link href="/contact" className="font-semibold text-gold-dark">Ask us</Link> when the
            next one opens.
          </p>
        ) : (
          <ExamGrid exams={exams} />
        )}
      </Section>

      {/* What your certificate shows */}
      <Section className="!pb-4">
        <div className="grid items-center gap-10 lg:grid-cols-[1.1fr_1fr]">
          <div className="rounded-xl bg-white p-2 shadow-[0_24px_48px_-24px_rgba(43,38,32,.35)]" aria-hidden="true">
            <CertificateA
              holderName="Your name here"
              title={exams[0]?.title ?? 'Your chosen track'}
              scorePercent={86}
              issuedAt={new Date().toISOString()}
              credentialId="KNV-XXXX-XXXX"
            />
          </div>
          <div>
            <Heading>What your certificate shows</Heading>
            <p className="mt-3 leading-relaxed text-muted">Everything an employer needs to trust it, on one page.</p>
            <dl className="mt-6 space-y-4">
              {[
                ['Your name and the exam', 'Exactly as you registered, with the track you were tested on.'],
                ['Your score', 'The percentage you scored — not just “passed”.'],
                ['Date issued', 'The day you passed.'],
                ['Credential ID', 'A unique code printed as KNV-XXXX-XXXX.'],
                ['Verification link', 'A public page on knovate.com that confirms the certificate is genuine.'],
              ].map(([t, d], i) => (
                <div key={t} className="flex gap-4">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-sand text-sm font-bold text-gold-dark">{i + 1}</span>
                  <div><dt className="font-semibold text-ink">{t}</dt><dd className="text-sm text-muted">{d}</dd></div>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </Section>

      {/* Exam certificate vs program certificate */}
      <Section className="!pb-4">
        <Heading>Two kinds of Knovate certificate</Heading>
        <p className="mt-1.5 max-w-2xl text-muted">You can earn one or both. The exam certificate shows your score; the program certificate shows what you completed.</p>
        <div className="mt-7 grid gap-5 md:grid-cols-2">
          {[
            { tag: 'Certificate of Achievement', t: 'Certification exam', who: 'Anyone — no program needed', how: 'Pass one proctored online exam', shows: 'Your score, date and credential ID', href: '#exams', cta: 'Choose an exam' },
            { tag: 'Certificate of Completion', t: 'Knovate program', who: 'Learners enrolled in a program', how: 'Finish the live classes and projects', shows: 'The program you completed, date and credential ID', href: '/programs', cta: 'Browse programs' },
          ].map((c, i) => (
            <div key={c.t} className={`flex flex-col rounded-2xl p-7 ${i === 0 ? 'bg-ink text-cream' : 'border border-ink/10 bg-white'}`}>
              <p className={`text-xs font-bold uppercase tracking-[0.15em] ${i === 0 ? 'text-gold' : 'text-gold-dark'}`}>{c.tag}</p>
              <h3 className="mt-2 font-serif text-2xl font-semibold">{c.t}</h3>
              <dl className="mt-5 space-y-3 text-sm">
                {[['Who it is for', c.who], ['How you earn it', c.how], ['What it shows', c.shows]].map(([k, v]) => (
                  <div key={k} className="flex gap-3">
                    <dt className={`w-32 shrink-0 ${i === 0 ? 'text-cream/60' : 'text-muted'}`}>{k}</dt>
                    <dd className="font-medium">{v}</dd>
                  </div>
                ))}
              </dl>
              <Link href={c.href} className={`mt-6 self-start rounded-lg px-5 py-2.5 text-sm font-semibold ${i === 0 ? 'bg-gold text-ink hover:bg-gold-dark hover:text-white' : 'border border-ink/20 text-ink hover:border-ink/50'}`}>{c.cta}</Link>
            </div>
          ))}
        </div>
      </Section>

      {/* Before you register */}
      <Section className="!pb-4">
        <div className="flex flex-wrap gap-10 rounded-[18px] bg-ink p-8 text-cream md:p-10">
          <div className="min-w-0 flex-[1_1_300px]">
            <h2 className="font-serif text-3xl font-semibold">Before you register</h2>
            <p className="mt-3 text-[#d9cfbd]">A short checklist so nothing on exam day is a surprise. Run through it before you click start.</p>
          </div>
          <ul className="grid min-w-0 flex-[2_1_480px] gap-5 sm:grid-cols-2">
            {[
              'One sitting — the timer does not pause once you start, so block out the full time.',
              'Laptop or desktop, with a recent Chrome, Edge or Firefox. Phones and tablets are not supported.',
              'Fullscreen and monitored — close other apps and keep to the exam tab.',
              ...(camera ? ['Camera on for proctored exams — sit somewhere well lit.'] : []),
              'A quiet room and a steady internet connection.',
              'Did not pass? Resits open seven days after an attempt.',
            ].map((t) => (
              <li key={t} className="flex gap-3 leading-relaxed">
                <span aria-hidden="true" className="mt-2 h-2 w-2 flex-none rounded-full bg-gold" />{t}
              </li>
            ))}
          </ul>
        </div>
      </Section>

      {/* FAQ */}
      <Section className="!pb-4">
        <Heading className="mx-auto max-w-3xl">Questions</Heading>
        <div className="mt-6"><FAQ items={faqs} /></div>
      </Section>

      {/* Employer verification */}
      <Section id="verify">
        <div className="flex flex-wrap items-center justify-between gap-6 rounded-2xl border border-ink/10 bg-white p-7 md:px-8">
          <div className="min-w-0 flex-[1_1_320px]">
            <h2 className="text-xl font-semibold text-ink">Hiring someone with a Knovate certificate?</h2>
            <p className="mt-1.5 text-muted">Enter the credential ID printed on it to confirm it is genuine.</p>
          </div>
          <div className="min-w-0 flex-[1_1_360px]"><VerifyLookup className="" /></div>
        </div>
      </Section>

      <CTASection />
    </>
  );
}
