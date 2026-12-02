import type { Metadata } from 'next';
import Link from 'next/link';
import ScholarshipCTA from '@/components/scholarship/ScholarshipCTA';
import AlumniStoriesSection from '@/components/home/AlumniStoriesSection';
import PartnersSection from '@/components/home/PartnersSection';
import WhyChooseUs from '@/components/home/WhyChooseUs';
import FAQ from '@/components/FAQ';
import EnquiryForm from '@/components/EnquiryForm';
import { Eyebrow, Heading } from '@/components/Section';
import { homeFaqs } from '@/components/home/HomeFAQ';
import { catalog } from '@/data/catalog';
import { alumniVoices } from '@/data/testimonials';
import { slabs } from '@/data/scholarship';
import { site } from '@/data/site';
import { SITE_URL, faqLd } from '@/lib/seo';
import {
  ArrowRight, BlocksIcon, BriefcaseIcon, CapIcon, CertIcon, CodeIcon, GrowthIcon, LaptopIcon, StarIcon, UsersIcon,
} from '@/components/home/Icons';

// The home page carries the brand term plus what we actually sell, because it
// is the page that ranks for "knovate" and the one shared most often.
export const metadata: Metadata = {
  title: 'Knovate — Mentor-Led Tech Programs with Placement Support',
  description:
    'Learn Full Stack, Java, SQL, GenAI and more with mentors, real projects and placement support. Scholarships available, and certification exams you can verify.',
  alternates: { canonical: SITE_URL },
};

const stats = [
  { n: '12k+', l: 'Learners trained', Icon: UsersIcon },
  { n: '9', l: 'Career programs', Icon: CapIcon },
  { n: '500+', l: 'Practice problems', Icon: BriefcaseIcon },
  { n: '85%', l: 'Placement rate', Icon: StarIcon },
];

const journey = [
  { t: 'Learn', d: 'Live classes with industry mentors', Icon: UsersIcon },
  { t: 'Build', d: 'Real projects for your portfolio', Icon: BlocksIcon },
  { t: 'Get hired', d: 'Mock interviews and referrals', Icon: BriefcaseIcon },
];

const features = [
  { t: 'Expert-led learning', d: 'Learn from industry professionals with years of real-world experience.', Icon: LaptopIcon },
  { t: 'Hands-on projects', d: 'Build real-world projects to create a strong portfolio.', Icon: BlocksIcon },
  { t: 'Personalized support', d: 'Get mentorship and doubt support whenever you need.', Icon: UsersIcon },
  { t: 'Certification', d: 'Showcase your skills with recognized certificates.', Icon: CertIcon },
  { t: 'Career growth', d: 'Get placement assistance and access to top hiring partners.', Icon: GrowthIcon },
];

// Three real programs from the catalog, each linking to its own page.
const popularSlugs = ['full-stack', 'genai', 'java-development'];
const popular = popularSlugs.map((s) => catalog.find((c) => c.slug === s)!).filter(Boolean);

function HeroVisual() {
  return (
    <div className="relative mx-auto w-full max-w-[520px]">
      <div className="absolute -inset-6 rounded-[40px] bg-[#f3dfbf]/60" aria-hidden />
      <div className="relative rounded-3xl bg-white p-6 shadow-[0_24px_60px_-20px_rgba(60,40,10,0.25)] md:p-8">
        <p className="text-xs font-bold uppercase tracking-[0.15em] text-gold-dark">Your path with Knovate</p>
        <ol className="mt-5 space-y-4">
          {journey.map(({ t, d, Icon }, i) => (
            <li key={t} className="flex items-center gap-4">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#f6e6cf] text-gold-dark">
                <Icon width={22} height={22} />
              </span>
              <div className="flex-1">
                <p className="font-semibold text-ink">
                  <span className="mr-2 text-gold-dark">0{i + 1}</span>{t}
                </p>
                <p className="text-sm text-muted">{d}</p>
              </div>
            </li>
          ))}
        </ol>
        <div className="mt-6 rounded-2xl bg-ink p-5 text-cream">
          <div className="flex items-center justify-between text-sm">
            <span className="flex items-center gap-2"><CodeIcon width={16} height={16} /> Full Stack Development</span>
            <span className="text-cream/60">6 months</span>
          </div>
          <div className="mt-3 h-2 rounded-full bg-cream/15">
            <div className="h-2 w-2/3 rounded-full bg-gold" />
          </div>
          <p className="mt-2 text-xs text-cream/60">Module 8 of 12 · Capstone project next</p>
        </div>
      </div>
      <div className="absolute -right-3 -top-5 rotate-3 rounded-xl bg-terracotta px-4 py-2 text-sm font-semibold text-white shadow-lg">
        Up to {slabs[0].awardPercent}% scholarship
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <>
      {/* 1. Hero: promise, two actions, proof, and a visual that does not depend on a photo. */}
      <section className="overflow-hidden bg-[#faf6ef]">
        <div className="mx-auto grid max-w-[1360px] items-center gap-14 px-5 pb-16 pt-12 md:px-10 lg:grid-cols-[1.1fr_1fr] lg:pt-16">
          <div>
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-gold-dark">Skills today. Opportunities tomorrow.</p>
            <h1 className="font-serif text-[44px] font-bold leading-[1.05] tracking-tight text-ink md:text-[64px]">
              Learn. Build. Grow.<br />With Knovate.
            </h1>
            <p className="mt-6 max-w-[520px] text-[17px] leading-relaxed text-muted">
              Mentor-led tech programs with real projects and placement support, so you finish with
              skills, a portfolio and interviews lined up.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link href="/programs" className="inline-flex items-center gap-2 rounded-lg bg-gold px-6 py-3 font-semibold text-white shadow-sm transition-colors hover:bg-gold-dark">
                Explore programs <ArrowRight />
              </Link>
              <Link href="#contact" className="inline-flex items-center rounded-lg border border-ink/10 bg-white px-6 py-3 font-medium text-ink transition-colors hover:bg-sand">
                Talk to an advisor
              </Link>
            </div>
            <dl className="mt-10 grid max-w-[560px] grid-cols-2 gap-3 sm:grid-cols-4">
              {stats.map(({ n, l, Icon }) => (
                <div key={l} className="rounded-xl border border-ink/5 bg-white/70 p-3">
                  <Icon width={18} height={18} className="text-gold-dark" />
                  <dt className="sr-only">{l}</dt>
                  <dd className="mt-2 font-serif text-2xl font-bold leading-none text-ink">{n}</dd>
                  <p className="mt-1 text-xs text-muted">{l}</p>
                </div>
              ))}
            </dl>
          </div>
          <HeroVisual />
        </div>

        {/* Feature strip */}
        <div className="mx-auto max-w-[1360px] px-5 pb-8 md:px-10">
          <div className="grid gap-8 rounded-2xl bg-[#f5eee2] px-8 py-6 sm:grid-cols-2 lg:grid-cols-5 lg:gap-0">
            {features.map(({ t, d, Icon }, i) => (
              <div key={t} className={`lg:px-6 ${i === 0 ? 'lg:pl-0' : 'lg:border-l lg:border-ink/10'}`}>
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#f6e6cf] text-gold-dark"><Icon /></span>
                <h3 className="mt-3 text-[16px] font-semibold text-ink">{t}</h3>
                <p className="mt-2 text-[13px] leading-relaxed text-muted">{d}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Popular programs + Why Knovate */}
        <div className="mx-auto grid max-w-[1360px] items-center gap-6 px-5 pb-16 md:px-10 lg:grid-cols-[1.1fr_1.6fr_0.95fr]">
          <div className="lg:pr-8">
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-gold-dark">Popular programs</p>
            <h2 className="font-serif text-3xl font-bold leading-tight text-ink">Learn in-demand skills across top tech domains.</h2>
            <p className="mt-4 text-[14px] leading-relaxed text-muted">
              From beginner to advanced, our structured programs help you master the skills that top companies are looking for.
            </p>
            <Link href="/programs" className="mt-5 inline-flex items-center gap-2 text-[14px] font-semibold text-gold-dark hover:text-gold">
              View all {catalog.length} programs <ArrowRight width={14} height={14} />
            </Link>
          </div>

          <div className="grid gap-4 sm:grid-cols-3">
            {popular.map((c) => (
              <Link
                key={c.slug}
                href={`/programs/${c.slug}`}
                className="group flex flex-col rounded-xl border border-ink/5 bg-white p-4 shadow-[0_4px_20px_rgba(60,40,10,0.05)] transition hover:-translate-y-0.5 hover:shadow-[0_12px_30px_rgba(60,40,10,0.1)]"
              >
                <span className={`flex h-12 w-12 items-center justify-center overflow-hidden rounded-lg bg-gradient-to-br ${c.thumb}`}>
                  {c.image
                    // eslint-disable-next-line @next/next/no-img-element
                    ? <img src={c.image} alt="" className="h-full w-full object-cover" />
                    : <span className="text-sm font-bold text-white">{c.logo}</span>}
                </span>
                <h3 className="mt-4 min-h-[42px] text-[14px] font-semibold leading-snug text-ink">{c.title}</h3>
                <p className="mt-3 text-[12px] text-muted">{c.level} <span className="mx-1">•</span> {c.duration}</p>
                <span className="mt-auto inline-flex items-center gap-1.5 pt-6 text-[12px] font-semibold text-gold-dark group-hover:text-gold">
                  Explore program <ArrowRight width={12} height={12} />
                </span>
              </Link>
            ))}
          </div>

          <div className="relative rounded-2xl bg-[#f3eadb] p-7">
            <svg className="absolute right-3 top-12 h-14 w-12 text-gold" viewBox="0 0 48 56" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden>
              <path d="M30 4c2 10-4 18-14 20M28 28c8-4 16-2 18 4M30 30c-2 8-6 14-10 20" />
            </svg>
            <p className="mb-3 text-[11px] font-bold uppercase tracking-[0.2em] text-gold-dark">Why Knovate?</p>
            <h2 className="font-serif text-[28px] font-bold leading-tight text-ink">Your goals.<br />Our mission.</h2>
            <p className="mt-4 text-[13px] leading-relaxed text-muted">
              We&apos;re not just another online learning platform. We&apos;re your partner in building a successful tech career.
            </p>
            <Link href="/about" className="mt-5 inline-flex items-center gap-2 text-[13px] font-semibold text-gold-dark hover:text-gold">
              Learn more <ArrowRight width={13} height={13} />
            </Link>
          </div>
        </div>
      </section>

      {/* 2. Scholarship hook straight after the hero. */}
      <div className="pb-4">
        <ScholarshipCTA />
      </div>

      {/* Flip cards. */}
      <WhyChooseUs />

      {/* Alumni success hub, then the hiring-partner logos. */}
      <AlumniStoriesSection />
      <PartnersSection />

      {/* 6. Learning experience in learners' own words: compact cards. */}
      <section className="py-16 md:py-20">
        <div className="mx-auto max-w-[1360px] px-5 md:px-10">
          <Heading className="mb-10 text-center">What learning here <span className="text-gold-dark">feels like</span></Heading>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {alumniVoices.map((v) => (
              <figure key={v.name} className="flex flex-col rounded-2xl border border-ink/5 bg-white p-6 shadow-[0_4px_20px_rgba(60,40,10,0.05)]">
                <span className="font-serif text-4xl leading-none text-gold" aria-hidden>&ldquo;</span>
                <blockquote className="mt-2 flex-1 text-ink/90">{v.quote}</blockquote>
                <figcaption className="mt-5 flex items-center gap-3 border-t border-ink/5 pt-4">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  {v.photo && <img src={v.photo} alt="" className="h-10 w-10 rounded-full object-cover" />}
                  <span className="font-semibold text-ink">{v.name}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Questions and the one closing ask, side by side. */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd(homeFaqs)) }} />
      <section id="contact" className="bg-[#fbf3e8] py-16 md:py-24">
        <div className="mx-auto grid max-w-[1360px] gap-12 px-5 md:px-10 lg:grid-cols-[1.2fr_1fr]">
          <div>
            <Eyebrow>FAQ</Eyebrow>
            <Heading className="mb-8">Questions, <span className="text-gold-dark">answered</span></Heading>
            <FAQ items={homeFaqs} />
          </div>
          <div className="lg:sticky lg:top-24 lg:self-start">
            <div className="rounded-3xl bg-white p-6 shadow-[0_24px_60px_-24px_rgba(60,40,10,0.3)] md:p-8">
              <h2 className="font-serif text-2xl font-semibold text-ink">Talk to an advisor</h2>
              <p className="mt-2 text-sm text-muted">
                Tell us what you want to do next and we&apos;ll help you pick a program.              </p>
              <div className="mt-4 flex flex-wrap gap-x-6 gap-y-1 text-sm">
                <a href={`mailto:${site.email}`} className="font-semibold text-gold-dark hover:text-gold">{site.email}</a>
                <a href={`tel:${site.phone.replace(/\s/g, '')}`} className="font-semibold text-gold-dark hover:text-gold">{site.phone}</a>
              </div>
              <div className="mt-6">
                <EnquiryForm source="home_contact" />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
