import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { courses, courseBySlug } from '@/data/courses';
import { syllabus } from '@/data/syllabus';
import { catalog } from '@/data/catalog';
import { programProjects } from '@/data/projects';
import { priceFor, maxScholarship } from '@/data/pricing';
import { pageMeta, breadcrumbLd, SITE_URL } from '@/lib/seo';
import CertificateA from '@/components/certification/CertificateA';
import AlumniStoriesSection from '@/components/home/AlumniStoriesSection';
import HomeFAQ from '@/components/home/HomeFAQ';
import JourneyTimeline, { type JourneyStep } from '@/components/program/JourneyTimeline';
import StickyEnrollBar from '@/components/program/StickyEnrollBar';
import CareerStory from '@/components/program/CareerStory';
import StackTowerHero from '@/components/program/StackTowerHero';

// A program page, told as a journey: hero with the career-story animation,
// what the program is about, the step-by-step path, outcomes, projects,
// certificates, alumni and FAQ.

export function generateStaticParams() {
  return courses.map((c) => ({ slug: c.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const c = courseBySlug(params.slug);
  if (!c) return { title: 'Program not found' };
  // "<Program> — Syllabus & Duration" is what people search for; the bare
  // name competes with every other school's page.
  return pageMeta({
    title: `${c.title} Program — Syllabus, Projects & Duration`,
    description: c.summary.slice(0, 150),
    path: `/programs/${c.slug}`,
  });
}

// Job titles each program prepares people for (shown as "Roles you can apply for").
const roles: Record<string, string[]> = {
  'full-stack': ['Full Stack Developer', 'Java Backend Developer', 'Front-End Developer', 'AI Application Developer'],
  'java-development': ['Java Developer', 'Backend Developer', 'Spring Boot Developer'],
  frontend: ['Front-End Developer', 'React Developer', 'UI Developer'],
  sql: ['SQL Developer', 'Data Analyst', 'Database Developer'],
  golang: ['Go Developer', 'Backend Developer', 'Cloud Services Developer'],
  genai: ['AI Engineer', 'Forward Deployed Engineer', 'LLM Application Developer'],
  'digital-marketing': ['Digital Marketing Executive', 'Performance Marketer', 'Social Media Manager'],
  seo: ['SEO Specialist', 'AI Search (GEO) Specialist', 'Content Strategist'],
  testing: ['QA Engineer', 'Automation Test Engineer', 'API Tester'],
};

const prerequisites: Record<string, string[]> = {
  Beginner: ['No prior experience needed', 'A laptop and a steady internet connection'],
  Intermediate: ['Basic computer skills; the first modules cover the fundamentals', 'Some exposure to programming helps', 'A laptop and a steady internet connection'],
  Advanced: ['Comfort writing code in any language', 'Basic Python helps (it is covered in module 1)', 'A laptop and a steady internet connection'],
};

const stripModule = (s: string) => s.replace(/^module \d+\s*:\s*/i, '');

// Split a single program's modules into a few even stages for the timeline.
function stages<T>(list: T[], n: number): T[][] {
  const size = Math.ceil(list.length / n);
  return Array.from({ length: Math.ceil(list.length / size) }, (_, i) => list.slice(i * size, (i + 1) * size));
}

function Section({ eyebrow, title, children, className = '' }: { eyebrow: string; title: string; children: React.ReactNode; className?: string }) {
  return (
    <section className={`py-16 md:py-24 ${className}`}>
      <div className="mx-auto max-w-[1160px] px-5 md:px-8">
        <p className="text-sm font-semibold uppercase tracking-[0.15em] text-gold-dark">{eyebrow}</p>
        <h2 className="mt-2 font-serif text-3xl font-semibold text-ink md:text-4xl">{title}</h2>
        <div className="mt-10">{children}</div>
      </div>
    </section>
  );
}

export default function ProgramPage({ params }: { params: { slug: string } }) {
  const c = courseBySlug(params.slug);
  if (!c) notFound();

  const cat = catalog.find((x) => x.slug === c.slug);
  const modules = syllabus[c.slug] ?? c.syllabus.map((m) => ({ module: m.module, lessons: m.topics }));
  const lessonCount = modules.reduce((n, m) => n + m.lessons.length, 0);
  const isBundle = c.slug === 'full-stack';
  const projects = programProjects(c.slug);
  const fee = priceFor(c.id);
  const enrollHref = fee ? `/enroll?course=${c.slug}` : '/contact';
  const cta = fee ? 'Enroll now' : 'Talk to an advisor';
  const scholarshipHref = `/scholarship/apply?course=${encodeURIComponent(c.id)}`;

  // The journey: a bundle walks through its programs; a single program
  // through its modules, grouped into a few stages. Both end in job prep.
  const learning: JourneyStep[] = isBundle
    ? modules.map((m, i) => ({ label: `Step ${i + 1}`, title: m.module, meta: `${m.lessons.length} modules`, items: m.lessons }))
    : stages(modules.map((m, i) => ({ ...m, n: i + 1 })), modules.length > 8 ? 4 : 3).map((g, i) => ({
        label: `Stage ${i + 1}`,
        title: stripModule(g[0].module),
        meta: g.length > 1 ? `Modules ${g[0].n}–${g[g.length - 1].n}` : `Module ${g[0].n}`,
        items: g.map((m) => stripModule(m.module)),
      }));
  const steps: JourneyStep[] = [
    ...learning,
    {
      label: 'Finish',
      title: 'Get job-ready',
      meta: 'Certificate and placement help',
      finish: true,
      items: [
        ...(projects.some((p) => p.capstone) ? ['Capstone project for your portfolio'] : []),
        'Certificate of completion',
        'Optional proctored certification exam',
        'Resume review',
        'Mock interviews',
        'Introductions to hiring partners',
      ],
    },
  ];

  const dur = c.duration.replace(/^(\d+)\s+months?$/i, '$1-month');
  const first = stripModule(modules[0]?.module ?? '');
  const last = stripModule(modules[modules.length - 1]?.module ?? '');
  const about = isBundle
    ? `${c.title} is a ${dur} career track that combines ${modules.length} complete programs: ${modules.map((m) => m.module).join(', ').replace(/, ([^,]*)$/, ' and $1')}. You start with the back end, add the front end and the database, then learn to build AI features, so by the end you can design, build and ship a complete application on your own.`
    : `${c.title} is a ${dur} ${c.level.toLowerCase()} program in ${modules.length} modules. It starts with ${first} and builds up step by step to ${last}, so each module adds one skill on top of the last.`;
  const audience = c.level === 'Beginner'
    ? ['Students and fresh graduates starting a tech career', 'Career switchers with no prior experience', 'Anyone who wants a structured, mentor-led start']
    : c.level === 'Intermediate'
      ? ['Graduates who want job-ready, project-based skills', 'Developers who want to move into a new stack', 'Career switchers ready for a focused program']
      : ['Developers who want to build AI products', 'Engineers moving into AI roles', 'Anyone comfortable with code who wants advanced skills'];

  const facts = [
    c.level,
    c.duration,
    isBundle ? `${modules.length} programs in one` : `${modules.length} modules, ${lessonCount} lessons`,
    projects.length ? `${projects.length} projects` : null,
  ].filter(Boolean) as string[];

  const faqs = [
    {
      q: `How do I enroll in ${c.title}?`,
      a: fee
        ? 'Choose "Enroll now", pay securely by UPI, card or net banking, and your login details are emailed to you straight away.'
        : 'Talk to an advisor through the contact page and we will share the syllabus, next batch dates and payment options.',
    },
    {
      q: `Is ${c.title} beginner-friendly?`,
      a: c.level === 'Beginner'
        ? 'Yes. It starts from the fundamentals and assumes no background.'
        : `It is an ${c.level.toLowerCase()} program. Some basic familiarity helps; if you are unsure, talk to an advisor and we will help you choose the right starting point.`,
    },
    { q: 'Can I get a scholarship?', a: `Yes. Take the free 60-minute Knovete scholarship test and you can get up to ${maxScholarship}% off the program fee, depending on your score.` },
    { q: 'Will I receive a certificate?', a: 'Yes. You get a certificate of completion, and you can also take the proctored Knovete certification exam. Every certificate has a credential ID and a public page employers can check.' },
    { q: 'Is there placement support?', a: 'Yes. Alongside the program you get resume reviews, mock interviews, technical practice and introductions to our hiring partners.' },
  ];

  // Google's Course rich result needs a provider with a URL and a course instance.
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Course',
    name: c.title,
    description: c.summary,
    url: `${SITE_URL}/programs/${c.slug}`,
    educationalLevel: c.level,
    teaches: c.outcomes,
    provider: { '@type': 'EducationalOrganization', name: 'Knovete', url: SITE_URL },
    hasCourseInstance: { '@type': 'CourseInstance', courseMode: 'online', courseWorkload: `P${parseInt(c.duration, 10) || 0}M` },
  };
  const crumbs = breadcrumbLd([
    { name: 'Home', path: '/' },
    { name: 'Programs', path: '/programs' },
    { name: c.title, path: `/programs/${c.slug}` },
  ]);

  return (
    <div className="bg-cream pb-20 md:pb-0">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(crumbs) }} />
      <StickyEnrollBar title={c.title} href={enrollHref} cta={cta} />

      {/* ---------- Hero ---------- */}
      <header className="bg-[#f3ece0]">
        <div className="mx-auto grid max-w-[1240px] items-center gap-12 px-5 py-14 md:px-8 md:py-16 lg:grid-cols-[1.05fr_1fr]">
          <div>
          <Link href="/programs" className="text-sm font-medium text-muted hover:text-gold-dark">← All programs</Link>
          <p className="mt-8 text-sm font-semibold uppercase tracking-[0.15em] text-gold-dark">
            {isBundle ? 'Career track' : cat?.category ?? 'Program'}
          </p>
          <h1 className="mt-3 max-w-3xl font-serif text-4xl font-bold leading-[1.08] text-ink md:text-[56px]">{c.title}</h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted md:text-xl">{c.summary}</p>
          <p className="mt-7 flex flex-wrap items-center gap-x-3 gap-y-1 text-[17px] font-medium text-ink">
            {facts.map((f, i) => (
              <span key={f} className="flex items-center gap-3">
                {i > 0 && <span className="h-1 w-1 rounded-full bg-ink/30" aria-hidden />}
                {f}
              </span>
            ))}
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-3">
            <a href={enrollHref} className="rounded-xl bg-gold px-7 py-3.5 font-semibold text-white shadow-sm transition-colors hover:bg-gold-dark">{cta}</a>
            {fee && <Link href="/contact" className="rounded-xl border border-ink/15 bg-white px-7 py-3.5 font-semibold text-ink hover:bg-sand">Talk to an advisor</Link>}
          </div>
          <p className="mt-5 text-[15px] text-muted">
            Save up to <span className="font-semibold text-ink">{maxScholarship}%</span> with a free scholarship test.{' '}
            <Link href={scholarshipHref} className="font-semibold text-gold-dark hover:text-gold">Take the test →</Link>
          </p>
          </div>
          {c.slug === 'full-stack' ? <StackTowerHero /> : <CareerStory />}
        </div>
      </header>

      {/* ---------- About the program ---------- */}
      <Section eyebrow="About the program" title={`What ${c.title} is about`} className="bg-white">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr]">
          <div className="space-y-5 text-[17px] leading-relaxed text-ink/85">
            <p>{about}</p>
            <p>
              Every module mixes live classes with hands-on practice. You {cat?.category === 'Marketing' ? 'work on real campaigns' : 'write code'} in each session,
              get your doubts cleared by mentors, and build {projects.length ? `${projects.length} projects` : 'real work'} that
              you can show to employers.
            </p>
            <p>
              Alongside the program you get placement support: resume reviews, mock interviews with mentors and
              introductions to our hiring partners, so the skills turn into interviews.
            </p>
          </div>
          <div className="space-y-8">
            <div>
              <h3 className="text-sm font-semibold uppercase tracking-[0.15em] text-muted">Who it&apos;s for</h3>
              <ul className="mt-3 space-y-2 text-[16px] text-ink">
                {audience.map((a) => <li key={a} className="flex gap-2.5"><span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />{a}</li>)}
              </ul>
            </div>
            <div>
              <h3 className="text-sm font-semibold uppercase tracking-[0.15em] text-muted">Before you start</h3>
              <ul className="mt-3 space-y-2 text-[16px] text-ink">
                {prerequisites[c.level].map((a) => <li key={a} className="flex gap-2.5"><span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />{a}</li>)}
              </ul>
            </div>
            {roles[c.slug] && (
              <div>
                <h3 className="text-sm font-semibold uppercase tracking-[0.15em] text-muted">Roles you can apply for</h3>
                <div className="mt-3 flex flex-wrap gap-2">
                  {roles[c.slug].map((r) => <span key={r} className="rounded-full border border-gold/40 bg-[#fbf6ee] px-3.5 py-1.5 text-[15px] font-medium text-ink">{r}</span>)}
                </div>
              </div>
            )}
          </div>
        </div>
      </Section>

      {/* ---------- How you'll learn ---------- */}
      <Section eyebrow="How you'll learn" title="Taught live, practised every week">
        <ol className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { t: 'Live classes', d: 'Mentors teach each topic live and online, with time for questions.' },
            { t: 'Hands-on practice', d: 'Exercises after every lesson so the concept sticks before you move on.' },
            { t: 'Projects with reviews', d: 'Build real projects and get feedback from mentors on your work.' },
            { t: 'Doubt sessions', d: 'Dedicated sessions to clear anything you are stuck on.' },
          ].map((x, n) => (
            <li key={x.t} className="rounded-2xl bg-white p-6 shadow-[0_8px_30px_-16px_rgba(60,40,10,0.3)]">
              <span className="font-serif text-3xl font-bold text-gold/60">{String(n + 1).padStart(2, '0')}</span>
              <h3 className="mt-3 text-lg font-semibold text-ink">{x.t}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-muted">{x.d}</p>
            </li>
          ))}
        </ol>
      </Section>

      {/* ---------- The journey ---------- */}
      <Section eyebrow="Your journey" title={isBundle ? `${modules.length} programs, one path to a job` : 'How the program unfolds'}>
        <p className="-mt-6 mb-10 max-w-2xl text-[17px] text-muted">Choose a step to see what it covers.</p>
        <JourneyTimeline steps={steps} />
      </Section>

      {/* ---------- Outcomes ---------- */}
      <Section eyebrow="Outcomes" title="What you'll be able to do" className="bg-white">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr]">
          <ul className="space-y-4">
            {c.outcomes.map((o) => (
              <li key={o} className="flex gap-3 text-[17px] leading-relaxed text-ink">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="mt-1 shrink-0 text-gold-dark" aria-hidden><path d="m5 12 5 5L20 7" /></svg>
                {o}
              </li>
            ))}
          </ul>
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.15em] text-muted">Skills and tools</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {c.tags.map((t) => <span key={t} className="rounded-full bg-[#f6efe3] px-4 py-2 text-[15px] font-medium text-ink">{t}</span>)}
            </div>
          </div>
        </div>
      </Section>

      {/* ---------- Projects: an auto-scrolling row (pauses on hover) ---------- */}
      {projects.length > 0 && (
        <Section eyebrow="Portfolio" title={projects.length === 1 ? 'The project you\'ll build' : `${projects.length} projects you'll build`}>
          <div className="-mx-5 overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_6%,black_94%,transparent)] motion-reduce:overflow-x-auto md:-mx-8">
            <ul
              className="marquee-track flex w-max gap-4 py-4 pr-4"
              style={{ ['--marquee-duration' as string]: `${projects.length * 4}s` }}
            >
              {[0, 1].map((copy) =>
                projects.map((p, i) => (
                  <li
                    key={`${copy}-${p.title}-${i}`}
                    aria-hidden={copy === 1 || undefined}
                    className={`flex w-[260px] shrink-0 flex-col rounded-2xl bg-white p-6 shadow-[0_8px_30px_-12px_rgba(60,40,10,0.25)] ${copy === 1 ? 'motion-reduce:hidden' : ''}`}
                  >
                    <span className="font-serif text-3xl font-bold text-gold/60">{String(i + 1).padStart(2, '0')}</span>
                    <span className="mt-4 flex-1 text-[17px] font-semibold leading-snug text-ink">
                      {/^final capstone project$/i.test(p.title) && p.from
                        ? `${p.from} capstone`
                        : p.title.replace(/^project \d+\s*:\s*/i, '')}
                    </span>
                    <span className="mt-4 flex flex-wrap gap-1.5 text-xs">
                      {p.capstone && <span className="rounded-full bg-gold px-2.5 py-1 font-semibold text-white">Capstone</span>}
                      {p.from && <span className="rounded-full bg-sand px-2.5 py-1 text-muted">{p.from}</span>}
                    </span>
                  </li>
                )),
              )}
            </ul>
          </div>
          <p className="mt-4 text-sm text-muted">Hover over a project to pause.</p>
        </Section>
      )}

      {/* ---------- Certificates: both that a learner can earn ---------- */}
      <Section eyebrow="Certificates" title="Two certificates employers can check" className="bg-white">
        <p className="-mt-6 mb-10 max-w-2xl text-[17px] text-muted">
          Each has a credential ID and a public page, so anyone can confirm it is genuine.
        </p>
        <div className="grid gap-10 md:grid-cols-2">
          {[
            { kind: 'course' as const, name: 'Certificate of completion', how: 'Awarded when you finish the program.', link: null },
            { kind: 'exam' as const, name: 'Knovete certification', how: 'Earned by passing the proctored certification exam, with your score on it.', link: { href: '/certifications', text: 'About certification exams →' } },
          ].map((x) => (
            <figure key={x.kind} className="flex flex-col">
              <div className="rounded-lg bg-white p-2 shadow-[0_20px_50px_-25px_rgba(43,38,32,.45)]" aria-hidden>
                <CertificateA holderName="Your name here" title={c.title} scorePercent={x.kind === 'exam' ? 85 : 0} issuedAt={new Date().toISOString()} credentialId="KNV-XXXX-XXXX" kind={x.kind} />
              </div>
              <figcaption className="mt-5">
                <p className="font-serif text-xl font-semibold text-ink">{x.name}</p>
                <p className="mt-1 text-[16px] text-muted">{x.how}</p>
                {x.link && <Link href={x.link.href} className="mt-2 inline-block font-semibold text-gold-dark hover:text-gold">{x.link.text}</Link>}
              </figcaption>
            </figure>
          ))}
        </div>
      </Section>

      <AlumniStoriesSection />
      <HomeFAQ items={faqs} />

      <section className="bg-ink">
        <div className="mx-auto flex max-w-[1160px] flex-col items-start justify-between gap-6 px-5 py-14 md:flex-row md:items-center md:px-8">
          <div>
            <h2 className="font-serif text-3xl font-semibold text-cream">Start your journey in {c.title}</h2>
            <p className="mt-2 text-cream/70">{c.level} · {c.duration} · live online with mentors</p>
          </div>
          <a href={enrollHref} className="rounded-xl bg-gold px-7 py-3.5 font-semibold text-white hover:bg-gold-dark">{cta}</a>
        </div>
      </section>
    </div>
  );
}
