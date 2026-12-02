import type { Metadata } from 'next';
import Link from 'next/link';
import { pageMeta, faqLd } from '@/lib/seo';
import { Eyebrow, Heading } from '@/components/Section';
import FAQ from '@/components/FAQ';
import EnquiryForm from '@/components/EnquiryForm';
import CareerStory from '@/components/program/CareerStory';
import PartnersSection from '@/components/home/PartnersSection';
import AlumniStoriesSection from '@/components/home/AlumniStoriesSection';
import { catalog } from '@/data/catalog';
import {
  ArrowRight, BlocksIcon, BriefcaseIcon, CodeIcon, HandshakeIcon, ResumeIcon, UserIcon, UsersIcon,
} from '@/components/home/Icons';

export const metadata: Metadata = pageMeta({
  title: 'Placement Support: Resume, Mock Interviews & Hiring Partners',
  description:
    'How Knovate helps you get hired: resume reviews, mock interviews, technical practice and introductions to hiring partners, alongside your program.',
  path: '/placements',
});

// Same figures as the home page, so the two never disagree.
const stats = [
  { n: '12k+', l: 'Learners trained' },
  { n: '85%', l: 'Placement rate' },
  { n: String(catalog.length), l: 'Career programs' },
];

// What placement support actually includes.
const support = [
  {
    Icon: ResumeIcon, t: 'Resume & LinkedIn review',
    d: 'A mentor reviews your resume line by line and helps you rewrite it around your projects and skills.',
    points: ['One-page resume that fits the role', 'Projects written as results, not tasks', 'LinkedIn headline and summary'],
  },
  {
    Icon: BlocksIcon, t: 'A portfolio that proves it',
    d: 'Every program ends with real projects. We help you present them so a recruiter sees them in seconds.',
    points: ['Clean GitHub with readable READMEs', 'Live links where the project allows', 'A short story for each project'],
  },
  {
    Icon: CodeIcon, t: 'Technical practice',
    d: 'Practice problems and auto-graded tests through the program, so interview questions feel familiar.',
    points: ['Topic-wise practice problems', 'Timed tests like real screening rounds', 'Doubts cleared by mentors'],
  },
  {
    Icon: UsersIcon, t: 'Mock interviews',
    d: 'Practice the real thing with a mentor before you face a company — and get honest feedback after.',
    points: ['Technical and coding rounds', 'Project deep-dive questions', 'HR round and group discussion'],
  },
  {
    Icon: HandshakeIcon, t: 'Introductions & referrals',
    d: 'When you are ready, we share your profile with hiring partners and open roles that match it.',
    points: ['Roles matched to your program', 'Referrals where partners accept them', 'Help preparing for each company'],
  },
  {
    Icon: UserIcon, t: 'A career mentor on your side',
    d: 'Someone to ask when you are stuck — which roles to apply for, how to answer, what to do next.',
    points: ['Application plan and tracking', 'Prep before every interview', 'Support until you get placed'],
  },
];

// When each part happens across a program.
const timeline = [
  { when: 'From day one', t: 'Learn and build', d: 'Live classes, practice problems and your first projects. Everything you build goes into your portfolio.' },
  { when: 'Through the program', t: 'Practise like it counts', d: 'Timed tests and topic-wise problems so you are used to solving under pressure.' },
  { when: 'Final stretch', t: 'Get interview-ready', d: 'Resume and LinkedIn review, portfolio polish and mock interviews with feedback.' },
  { when: 'Ready to apply', t: 'Meet companies', d: 'Introductions to hiring partners, prep for each company, and a mentor until you are placed.' },
];

// What a Knovate mock interview looks like.
const rounds = [
  { n: '01', t: 'Coding round', d: 'Solve a problem while talking through your approach, the way screening rounds work.' },
  { n: '02', t: 'Project deep-dive', d: 'Explain a project you built: the choices you made, what broke and how you fixed it.' },
  { n: '03', t: 'Concepts & HR', d: 'Core questions for your stack, then “tell me about yourself”, strengths and salary talk.' },
  { n: '04', t: 'Feedback', d: 'What went well, what to fix, and what to practise before the next one.' },
];

const asks = [
  ['Attend and practise', 'Join the live classes and keep up with practice problems and tests.'],
  ['Finish your projects', 'Your projects are your proof. Recruiters ask about them first.'],
  ['Apply with us', 'Keep your profile updated and apply to the roles we share with you.'],
];

const faqs = [
  { q: 'Is placement support included in the program fee?', a: 'Yes. Resume review, mock interviews, technical practice and placement assistance are part of every program — there is no separate placement fee.' },
  { q: 'Do you guarantee a job?', a: 'No — and you should be careful of anyone who does. We give you the skills, the practice and the introductions; the offer comes from your interviews. We stay with you until you get placed.' },
  { q: 'When does placement support start?', a: 'Practice and projects start from the first weeks. Resume reviews and mock interviews start in the final stretch of your program, once you have projects to talk about.' },
  { q: 'I am from a non-CS background. Can I still get placed?', a: 'Yes. Many roles care more about what you can build than your degree. Pick a program that starts from your level, and finish the projects — they are what you will be asked about.' },
  { q: 'What kind of roles can I apply for?', a: 'It depends on your program — for example developer, data, testing or marketing roles. Each program page lists the roles it prepares you for.' },
  { q: 'How many mock interviews do I get?', a: 'It depends on your program — an advisor can tell you for the one you are considering. Every mock interview ends with feedback on what to fix.' },
];

export default function PlacementsPage() {
  return (
    <div className="bg-[#faf6ef]">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd(faqs)) }} />

      {/* Hero: the whole journey, told by the animation on the right. */}
      <section className="bg-gradient-to-b from-[#f7efe2] to-[#faf6ef]">
        <div className="mx-auto grid max-w-[1200px] items-center gap-12 px-5 py-14 md:px-8 lg:grid-cols-[1fr_1.05fr] lg:py-20">
          <div>
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-gold-dark">Placements</p>
            <h1 className="font-serif text-4xl font-bold leading-[1.08] tracking-tight text-ink md:text-[54px]">
              From your first class<br className="hidden md:block" /> to your first offer.
            </h1>
            <p className="mt-5 max-w-[520px] text-[17px] leading-relaxed text-muted">
              Skills get you shortlisted. Practice gets you through the interview. We help with both —
              resume reviews, mock interviews, technical practice and introductions to hiring partners,
              all built into your program.
            </p>
            <dl className="mt-8 flex flex-wrap gap-y-4">
              {stats.map((s, i) => (
                <div key={s.l} className={`pr-8 ${i ? 'border-l border-ink/15 pl-8' : ''}`}>
                  <dt className="sr-only">{s.l}</dt>
                  <dd className="font-serif text-3xl font-bold leading-none text-gold-dark">{s.n}</dd>
                  <dd className="mt-2 text-sm text-muted">{s.l}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link href="/programs" className="inline-flex items-center gap-2 rounded-lg bg-gold px-6 py-3 font-semibold text-white shadow-sm hover:bg-gold-dark">
                Explore programs <ArrowRight />
              </Link>
              <a href="#talk" className="inline-flex items-center rounded-lg border border-ink/15 bg-white px-6 py-3 font-semibold text-ink hover:bg-sand">
                Talk to an advisor
              </a>
            </div>
          </div>
          <CareerStory />
        </div>
      </section>

      {/* What you get */}
      <section className="mx-auto max-w-[1200px] px-5 py-16 md:px-8 md:py-20">
        <div className="max-w-2xl">
          <Eyebrow>What placement support includes</Eyebrow>
          <Heading>Everything between “I learnt it” and “I got the job”</Heading>
          <p className="mt-4 text-[17px] leading-relaxed text-muted">
            Six kinds of help, included in every program. No separate placement fee.
          </p>
        </div>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {support.map(({ Icon, t, d, points }) => (
            <article key={t} className="flex flex-col rounded-2xl bg-white p-7 shadow-[0_8px_30px_rgba(60,40,10,0.06)]">
              <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#f6e6cf] text-gold-dark"><Icon width={24} height={24} /></span>
              <h3 className="mt-5 font-serif text-xl font-semibold text-ink">{t}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-muted">{d}</p>
              <ul className="mt-5 space-y-2 border-t border-ink/5 pt-5 text-sm text-ink/80">
                {points.map((p) => (
                  <li key={p} className="flex gap-2.5">
                    <span className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-gold" aria-hidden />{p}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      {/* When it happens */}
      <section className="bg-[#f6efe4]">
        <div className="mx-auto max-w-[1200px] px-5 py-16 md:px-8 md:py-20">
          <div className="max-w-2xl">
            <Eyebrow>How it fits your program</Eyebrow>
            <Heading>Placement prep starts on day one</Heading>
            <p className="mt-4 text-[17px] leading-relaxed text-muted">
              It is not a last-week add-on. Each stage of your program builds toward the interview.
            </p>
          </div>
          <ol className="relative mt-12 grid gap-8 md:grid-cols-4 md:gap-6">
            <span className="absolute left-[22px] right-[22px] top-[22px] hidden h-0.5 bg-gold/30 md:block" aria-hidden />
            {timeline.map((s, i) => (
              <li key={s.t} className="relative flex gap-5 md:block">
                <span className={`relative z-10 flex h-11 w-11 shrink-0 items-center justify-center rounded-full font-serif text-lg font-semibold ${
                  i === timeline.length - 1 ? 'bg-gold text-white' : 'border-2 border-gold bg-cream text-gold-dark'
                }`}>{i === timeline.length - 1 ? '★' : i + 1}</span>
                <div className="md:mt-5">
                  <p className="text-xs font-semibold uppercase tracking-[0.15em] text-muted">{s.when}</p>
                  <h3 className="mt-1 text-lg font-semibold text-ink">{s.t}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-muted">{s.d}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Inside a mock interview */}
      <section className="mx-auto max-w-[1200px] px-5 py-16 md:px-8 md:py-20">
        <div className="grid gap-10 rounded-3xl bg-ink p-8 text-cream md:p-12 lg:grid-cols-[1fr_1.5fr]">
          <div>
            <p className="mb-2 text-xs font-bold uppercase tracking-[0.2em] text-gold">Mock interviews</p>
            <h2 className="font-serif text-3xl font-semibold leading-tight md:text-4xl">Your first interview should not be the real one</h2>
            <p className="mt-4 leading-relaxed text-[#d9cfbd]">
              A mentor plays the interviewer and runs it like a company would. You find your gaps here,
              not in front of a recruiter.
            </p>
            <BriefcaseIcon className="mt-8 hidden text-gold lg:block" width={44} height={44} strokeWidth={1.4} />
          </div>
          <ol className="grid gap-4 sm:grid-cols-2">
            {rounds.map((r) => (
              <li key={r.n} className="rounded-2xl bg-white/[0.06] p-6">
                <span className="font-serif text-2xl font-semibold text-gold">{r.n}</span>
                <h3 className="mt-2 text-lg font-semibold">{r.t}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-[#d9cfbd]">{r.d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <PartnersSection />
      <AlumniStoriesSection />

      {/* What we ask of you */}
      <section className="mx-auto max-w-[1200px] px-5 py-16 md:px-8 md:py-20">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.6fr] lg:items-center">
          <div>
            <Eyebrow>Your part</Eyebrow>
            <Heading>We do our part. Here is yours.</Heading>
            <p className="mt-4 leading-relaxed text-muted">
              Placement support works best for learners who show up. Three things make the biggest difference.
            </p>
          </div>
          <ol className="grid gap-4 sm:grid-cols-3">
            {asks.map(([t, d], i) => (
              <li key={t} className="rounded-2xl border border-ink/10 bg-white p-6">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-sand text-sm font-bold text-gold-dark">{i + 1}</span>
                <h3 className="mt-4 font-semibold text-ink">{t}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted">{d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* FAQ + advisor */}
      <section id="talk" className="scroll-mt-24 bg-[#f6efe4]">
        <div className="mx-auto grid max-w-[1200px] gap-12 px-5 py-16 md:px-8 md:py-20 lg:grid-cols-[1.4fr_1fr]">
          <div>
            <Eyebrow>Questions</Eyebrow>
            <Heading>About placements</Heading>
            <div className="mt-8 [&>div]:max-w-none"><FAQ items={faqs} /></div>
          </div>
          <div className="self-start rounded-2xl bg-white p-7 shadow-[0_12px_40px_-20px_rgba(60,40,10,0.3)]">
            <h2 className="font-serif text-2xl font-semibold text-ink">Talk to an advisor</h2>
            <p className="mb-5 mt-1.5 text-sm text-muted">Tell us your background and the role you want. We will suggest a program and explain how placement support works for it.</p>
            <EnquiryForm source="placements" compact />
          </div>
        </div>
      </section>
    </div>
  );
}
