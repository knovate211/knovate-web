'use client';
import { useState } from 'react';
import { submitEnquiry } from '@/lib/api';

// Lead form for colleges. It posts to the same public /api/inquiries endpoint
// as the other forms, with the college name in `company`, the designation in
// `job_title` and the student strength in `company_size`. The lead lands in the
// admin panel's Enquiries list tagged source "college_partnership".

// The gateway keeps 40 bytes of company_size and 120 of interest.
const strengths = ['Under 500', '500–1,999', '2,000–4,999', '5,000 or more'];
const interests = ['Courses for our students', 'Placement cell access', 'Both', 'Something else'];

// As loose as the gateway's own check: real addresses must never be refused.
const looksLikeEmail = (s: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s);

export default function CollegeEnquiryForm({ source = 'college_partnership' }: { source?: string }) {
  const [f, setF] = useState({
    name: '', email: '', phone: '', company: '', job_title: '',
    company_size: '', interest: interests[0], message: '',
  });
  const [website, setWebsite] = useState(''); // honeypot
  const [status, setStatus] = useState<'idle' | 'sending' | 'done' | 'error'>('idle');
  const [error, setError] = useState('');

  const set = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setF((prev) => ({ ...prev, [k]: e.target.value }));

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (!f.name.trim() || !f.email.trim() || !f.company.trim()) {
      setError('Please enter your name, work email and college name.');
      return;
    }
    if (!looksLikeEmail(f.email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    setStatus('sending');
    try {
      await submitEnquiry({
        name: f.name.trim(),
        email: f.email.trim(),
        phone: f.phone.trim() || undefined,
        company: f.company.trim(),
        job_title: f.job_title.trim() || undefined,
        company_size: f.company_size || undefined,
        interest: f.interest,
        message: f.message.trim() || undefined,
        source,
        page_url: typeof window !== 'undefined' ? window.location.href : undefined,
        website,
      });
      setStatus('done');
    } catch (err: any) {
      setError(err.message || 'Something went wrong.');
      setStatus('error');
    }
  };

  if (status === 'done') {
    return (
      <div className="rounded-xl border border-sage/40 bg-sage/10 p-6 text-center" role="status">
        <div className="font-serif text-xl font-semibold text-ink">Thanks, we&apos;ve got it.</div>
        <p className="mt-2 text-sm text-muted">
          Our team will get in touch to talk about what your college needs.
        </p>
      </div>
    );
  }

  const field = 'w-full rounded-lg border border-ink/15 bg-white px-4 py-2.5 text-ink outline-none focus:border-gold focus:ring-2 focus:ring-gold/30';
  const label = 'mb-1.5 block text-xs font-semibold text-ink';

  return (
    <form onSubmit={submit} className="relative space-y-4" noValidate>
      {/* Honeypot: off-screen rather than display:none, which some bots skip. */}
      <div aria-hidden className="absolute left-[-9999px] top-auto h-px w-px overflow-hidden">
        <label htmlFor="college-website">Website</label>
        <input id="college-website" name="website" tabIndex={-1} autoComplete="off" value={website} onChange={(e) => setWebsite(e.target.value)} />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className={label} htmlFor="college-contact">Your name *</label>
          <input id="college-contact" className={field} autoComplete="name" value={f.name} onChange={set('name')} />
        </div>
        <div>
          <label className={label} htmlFor="college-email">Work email *</label>
          <input id="college-email" type="email" className={field} autoComplete="email" value={f.email} onChange={set('email')} />
        </div>
        <div>
          <label className={label} htmlFor="college-name">College name *</label>
          <input id="college-name" className={field} autoComplete="organization" value={f.company} onChange={set('company')} />
        </div>
        <div>
          <label className={label} htmlFor="college-designation">Designation</label>
          <input id="college-designation" className={field} autoComplete="organization-title" placeholder="e.g. Training and Placement Officer" value={f.job_title} onChange={set('job_title')} />
        </div>
        <div>
          <label className={label} htmlFor="college-phone">Phone</label>
          <input id="college-phone" type="tel" className={field} autoComplete="tel" value={f.phone} onChange={set('phone')} />
        </div>
        <div>
          <label className={label} htmlFor="college-strength">Student strength</label>
          <select id="college-strength" className={field} value={f.company_size} onChange={set('company_size')}>
            <option value="">Select…</option>
            {strengths.map((s) => <option key={s} value={s}>{s}</option>)}
          </select>
        </div>
        <div className="sm:col-span-2">
          <label className={label} htmlFor="college-interest">What are you interested in?</label>
          <select id="college-interest" className={field} value={f.interest} onChange={set('interest')}>
            {interests.map((n) => <option key={n}>{n}</option>)}
          </select>
        </div>
      </div>
      <div>
        <label className={label} htmlFor="college-message">Branches or courses of interest (optional)</label>
        <textarea id="college-message" className={field} rows={3} placeholder="e.g. Java and SQL for final-year CSE and IT students" value={f.message} onChange={set('message')} />
      </div>
      {error && <p className="text-sm text-terracotta" role="alert">{error}</p>}
      <button
        type="submit"
        disabled={status === 'sending'}
        className="w-full rounded-lg bg-gold px-5 py-3 font-semibold text-white transition-colors hover:bg-gold-dark disabled:opacity-50"
      >
        {status === 'sending' ? 'Sending…' : 'Send enquiry'}
      </button>
      <p className="text-center text-xs text-muted">We&apos;ll only use these details to contact you about Knovete for your college.</p>
    </form>
  );
}
