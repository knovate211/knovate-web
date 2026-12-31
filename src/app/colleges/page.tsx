import type { Metadata } from 'next';
import Link from 'next/link';
import { pageMeta, faqLd } from '@/lib/seo';
import CollegeEnquiryForm from '@/components/CollegeEnquiryForm';
import FAQ from '@/components/FAQ';

export const metadata: Metadata = pageMeta({
  title: 'For Colleges: Follow Your Students’ Progress',
  description:
    'Give your placement cell a read-only view of course progress, attendance, test scores and certificates for the students who choose to link to your college.',
  path: '/colleges',
});

// Every claim on this page describes something the platform does today. The
// college view lives in the gateway's college.go; check there before adding a
// feature here. Costs are never listed: the team discusses them with the college.

const Check = ({ size = 18 }: { size?: number }) => (
  <svg aria-hidden="true" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="#6b8f68" strokeWidth="2.2" className="mt-0.5 flex-none"><path d="M5 12l5 5L20 7" /></svg>
);

const studentGets = [
  { t: 'Courses and live classes', d: 'Structured tech courses with lessons to work through, and scheduled classes where attendance is recorded.' },
  { t: 'Coding practice', d: 'Problems to solve in the browser. Code is run against test cases, so students see what works and what doesn’t.' },
  { t: 'Timed tests', d: 'Multiple-choice and coding tests taken in the browser, with nothing to install.' },
  { t: 'Certificates that can be checked', d: 'Students who pass a certification exam get a certificate with an ID that anyone can verify on this site.' },
];

const cellSees = [
  { k: 'Course progress', v: 'The course each student worked on most recently, and how far through it they are.' },
  { k: 'Attendance', v: 'How many of their recent scheduled classes they attended.' },
  { k: 'Test scores', v: 'The latest test and its score, and whether a test was flagged for integrity.' },
  { k: 'Certificates', v: 'Who has earned a certificate, and in what.' },
];

const cellCan = [
  'Filter by branch and year, or search by name, email or roll number',
  'See who needs attention: inactive, low attendance or a flagged test',
  'Download the list as a CSV file for your own records',
  'Upload a student list to send link requests, or share a join code',
];

const steps = [
  { t: 'Tell us about your college', d: 'Send the form below. We talk through your branches, your students and what you need.' },
  { t: 'We set up your college', d: 'Your placement cell gets its own login and a join code for students.' },
  { t: 'Students link their accounts', d: 'They enter the join code in their Knovete profile, or accept a request from your college.' },
  { t: 'Follow their progress', d: 'Linked students appear in your view, with the ones who need attention easy to find.' },
];

const privacy = [
  { t: 'Linking is the student’s choice', d: 'A student appears only after entering the join code or accepting your request. They can unlink at any time, and the college stops seeing their progress straight away.' },
  { t: 'Some things are never shared', d: 'The college never sees a student’s answers, camera data or messages.' },
  { t: 'Every view is logged', d: 'We keep a record each time placement cell staff open or export the student list.' },
];

const faqs = [
  { q: 'How do students link to our college?', a: 'In their Knovete profile, either by entering your college’s join code or by accepting a request you send by uploading a student list. Students need a Knovete student account first; the upload tells you which emails do not have one.' },
  { q: 'Can the placement cell change a student’s scores or progress?', a: 'No. The view of student progress is read-only. Staff can search, filter and download the list, and send link requests.' },
  { q: 'What does the college not see?', a: 'Students’ answers, camera data and messages. The college also sees nothing about students who have not linked their account, or who have unlinked it.' },
  { q: 'Can a student leave?', a: 'Yes. A student can unlink from their profile at any time, without asking the college or Knovete.' },
  { q: 'What does it cost?', a: 'Our team will discuss this with your college once we know what you need. Send the form and we will get in touch.' },
];

const H2 = ({ children, className = '' }: { children: React.ReactNode; className?: string }) => (
  <h2 className={`font-serif text-3xl font-semibold text-ink md:text-[34px] ${className}`}>{children}</h2>
);

export default function CollegesPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd(faqs)) }} />

      {/* Hero */}
      <section className="bg-sand">
        <div className="mx-auto flex max-w-content flex-wrap items-center gap-14 px-6 pb-20 pt-16 md:pt-20">
          <div className="flex min-w-0 flex-[1_1_460px] flex-col gap-5">
            <p className="text-[13px] font-semibold uppercase tracking-[0.12em] text-terracotta">Knovete for colleges</p>
            <h1 className="font-serif text-4xl font-semibold leading-[1.05] text-ink md:text-[54px]">
              See how your students are progressing before placement season.
            </h1>
            <p className="max-w-[540px] text-lg leading-relaxed text-muted">
              Your students learn, practise and take tests on Knovete. Your placement cell gets its own
              read-only login to follow the students who link their account to your college.
            </p>
            <div className="mt-1.5 flex flex-wrap gap-3">
              <a href="#enquire" className="rounded-lg bg-gold px-6 py-3.5 font-semibold text-ink hover:bg-gold-dark hover:text-white">Talk to our team</a>
              <a href="#privacy" className="rounded-lg border border-ink/30 px-6 py-3.5 font-semibold text-ink hover:border-ink/60">How student privacy works</a>
            </div>
          </div>

          <div className="min-w-0 flex-[1_1_340px] rounded-2xl border border-ink/10 bg-[#fffdf9] p-6 shadow-[0_24px_48px_-24px_rgba(43,38,32,.35)] md:p-8">
            <p className="text-xs font-semibold uppercase tracking-wider text-muted">In the placement cell view</p>
            <ul className="mt-4 flex flex-col gap-3.5 text-[15px] leading-normal text-ink">
              {cellCan.map((x) => <li key={x} className="flex gap-2.5"><Check />{x}</li>)}
            </ul>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-content px-6">
        {/* Students */}
        <section className="pt-[72px]">
          <H2>What your students get</H2>
          <p className="mb-7 mt-2 text-muted">
            The same platform every Knovete learner uses. <Link href="/programs" className="font-semibold text-[#8a5212] underline-offset-4 hover:underline">See our programs</Link>
          </p>
          <div className="grid gap-4 sm:grid-cols-2">
            {studentGets.map((x) => (
              <div key={x.t} className="rounded-2xl border border-ink/10 bg-[#fffdf9] p-6">
                <h3 className="mb-2 text-lg font-semibold text-ink">{x.t}</h3>
                <p className="text-[15px] leading-relaxed text-muted">{x.d}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Placement cell */}
        <section className="pt-16">
          <H2>What the placement cell sees</H2>
          <p className="mb-6 mt-2 text-muted">For each student who has linked their account to your college.</p>
          <dl className="divide-y divide-ink/10 rounded-2xl border border-ink/10 bg-[#fffdf9]">
            {cellSees.map((x) => (
              <div key={x.k} className="grid gap-1 px-6 py-5 sm:grid-cols-[220px_1fr] sm:gap-6">
                <dt className="font-semibold text-ink">{x.k}</dt>
                <dd className="text-[15px] leading-relaxed text-ink/85">{x.v}</dd>
              </div>
            ))}
          </dl>
        </section>

        {/* How it works */}
        <section id="how" className="scroll-mt-24 pt-16">
          <div className="rounded-[18px] bg-ink p-8 text-cream md:p-10">
            <h2 className="mb-8 font-serif text-3xl font-semibold">How it works</h2>
            <ol className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {steps.map((s, i) => (
                <li key={s.t} className="flex flex-col gap-2">
                  <span className={`flex h-9 w-9 items-center justify-center rounded-full font-semibold text-ink ${i === 3 ? 'bg-[#8fb08b]' : 'bg-gold'}`}>{i + 1}</span>
                  <b className="text-[17px]">{s.t}</b>
                  <span className="text-sm leading-relaxed text-[#d9cfbd]">{s.d}</span>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Privacy */}
        <section id="privacy" className="scroll-mt-24 pt-16">
          <H2>Students stay in control</H2>
          <p className="mb-7 mt-2 max-w-2xl text-muted">
            Students are told what their college will see before they link. More in our{' '}
            <Link href="/refund-policy" className="font-semibold text-[#8a5212] underline-offset-4 hover:underline">privacy policy</Link>.
          </p>
          <div className="grid gap-4 md:grid-cols-3">
            {privacy.map((x) => (
              <div key={x.t} className="rounded-2xl border border-ink/10 bg-[#fffdf9] p-6">
                <h3 className="mb-2 text-lg font-semibold text-ink">{x.t}</h3>
                <p className="text-[15px] leading-relaxed text-muted">{x.d}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Enquiry form */}
        <section id="enquire" className="scroll-mt-24 pt-16">
          <div className="grid gap-12 rounded-[18px] border border-ink/10 bg-[#fffdf9] p-7 shadow-[0_24px_48px_-32px_rgba(43,38,32,.3)] md:p-10 lg:grid-cols-[1fr_1.4fr]">
            <div className="flex flex-col gap-3.5">
              <h2 className="font-serif text-3xl font-semibold text-ink">Bring Knovete to your college</h2>
              <p className="text-[15px] leading-relaxed text-muted">
                Tell us a little about your college and your students. Our team will get in touch to discuss what
                you need, how it would work and what it would cost.
              </p>
            </div>
            <CollegeEnquiryForm />
          </div>
        </section>

        {/* FAQ */}
        <section className="pb-24 pt-16">
          <H2 className="mx-auto mb-6 max-w-3xl">Questions from colleges</H2>
          <FAQ items={faqs} />
        </section>
      </div>
    </>
  );
}
