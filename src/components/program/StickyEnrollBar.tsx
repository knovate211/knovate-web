'use client';
import { useEffect, useState } from 'react';

// A slim bar with the program name and "Enroll now". Wide screens: it slides in
// under the site header once the hero has scrolled away. Phones: it is pinned
// to the bottom of the screen.
export default function StickyEnrollBar({ title, href, cta, after = 520 }: { title: string; href: string; cta: string; after?: number }) {
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const on = () => setShown(window.scrollY > after);
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, [after]);

  return (
    <>
      <div
        className={`fixed inset-x-0 top-[77px] z-40 hidden border-b border-ink/10 bg-white/95 backdrop-blur transition-all duration-300 md:block ${
          shown ? 'translate-y-0 opacity-100' : 'pointer-events-none -translate-y-2 opacity-0'
        }`}
        aria-hidden={!shown}
      >
        <div className="mx-auto flex max-w-[1160px] items-center justify-between gap-4 px-8 py-3">
          <p className="truncate font-serif text-lg font-semibold text-ink">{title}</p>
          <a href={href} tabIndex={shown ? 0 : -1} className="shrink-0 rounded-lg bg-gold px-5 py-2 text-sm font-semibold text-white hover:bg-gold-dark">{cta}</a>
        </div>
      </div>
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-ink/10 bg-white px-4 py-3 md:hidden">
        <a href={href} className="block rounded-xl bg-gold py-3 text-center font-semibold text-white">{cta}</a>
      </div>
    </>
  );
}
