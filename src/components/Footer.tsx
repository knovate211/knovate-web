import Link from 'next/link';
import { site } from '@/data/site';
import { courses } from '@/data/courses';

export default function Footer() {
  return (
    <footer className="border-t border-ink/10 bg-sand">
      <div className="mx-auto grid max-w-content gap-10 px-5 py-14 md:grid-cols-4">
        <div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/brand/knovete-logo.svg" alt="Knovete" className="h-16 w-auto" />
          <p className="mt-3 max-w-xs text-sm text-muted">{site.tagline}. Mentor-led tech education built around real practice.</p>
        </div>
        <div>
          <h4 className="mb-3 text-xs font-bold uppercase tracking-wider text-ink">Programs</h4>
          <ul className="space-y-2 text-sm text-muted">
            {courses.slice(0, 5).map((c) => (
              <li key={c.slug}><Link href={`/programs/${c.slug}`} className="hover:text-ink">{c.title}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <h4 className="mb-3 text-xs font-bold uppercase tracking-wider text-ink">Company</h4>
          <ul className="grid grid-cols-2 gap-x-6 gap-y-2 text-sm text-muted">
            <li><Link href="/certifications" className="hover:text-ink">Certification exams</Link></li>
            <li><Link href="/referrals" className="hover:text-ink">Refer &amp; earn</Link></li>
            <li><Link href="/verify" className="hover:text-ink">Verify a certificate</Link></li>
            <li><Link href="/about" className="hover:text-ink">About</Link></li>
            <li><Link href="/placements" className="hover:text-ink">Placements</Link></li>
            <li><Link href="/colleges" className="hover:text-ink">For colleges</Link></li>
            <li><Link href="/blog" className="hover:text-ink">Blog</Link></li>
            <li><Link href="/contact" className="hover:text-ink">Contact</Link></li>
            <li><Link href="/refund-policy" className="hover:text-ink">Privacy policy</Link></li>
            <li><Link href="/terms" className="hover:text-ink">Terms &amp; conditions</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="mb-3 text-xs font-bold uppercase tracking-wider text-ink">Get in touch</h4>
          <ul className="space-y-2 text-sm text-muted">
            <li>{site.email}</li>
            <li>{site.phone}</li>
            <li>{site.location}</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-ink/10">
        <div className="mx-auto max-w-content px-5 py-5 text-sm text-muted">
          © {new Date().getFullYear()} Knovete. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
