import ArcCarousel, { type ArcCard } from './ArcCarousel';

// The rotating arc of skill cards. Colours come from the
// Knovete palette in tailwind.config.ts (+ the dusty blue the career story uses).

const GOLD = '#c98a3a';
const GOLD_DARK = '#b5701f';
const TERRACOTTA = '#c0492f';
const SAGE = '#8ba888';
const DUSTY_BLUE = '#6d8fb8';
const MUTED = '#6c6455';

const svg = (children: React.ReactNode) => (
  <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="h-full w-full">
    {children}
  </svg>
);

const cards: ArcCard[] = [
  { id: 'web', label: 'HTML / CSS / JS', color: TERRACOTTA, bubbleText: 'Hey Buddy!', icon: svg(<><path d="M17 14 7 24l10 10" /><path d="M31 14l10 10-10 10" /><path d="M27 10 21 38" /></>) },
  { id: 'react', label: 'React', color: DUSTY_BLUE, bubbleText: "Let's build!", icon: svg(<><ellipse cx="24" cy="24" rx="18" ry="7" /><ellipse cx="24" cy="24" rx="18" ry="7" transform="rotate(60 24 24)" /><ellipse cx="24" cy="24" rx="18" ry="7" transform="rotate(120 24 24)" /><circle cx="24" cy="24" r="2.5" fill="currentColor" /></>) },
  { id: 'node', label: 'Node.js', color: SAGE, bubbleText: 'Ship it!', icon: svg(<><path d="M24 5 40 14v20L24 43 8 34V14z" /><path d="M24 17v14M17 21l7-4 7 4" /></>) },
  { id: 'api', label: 'REST / GraphQL', color: GOLD, bubbleText: 'Call me!', icon: svg(<><path d="M8 17h28M30 11l6 6-6 6" /><path d="M40 31H12M18 25l-6 6 6 6" /></>) },
  { id: 'db', label: 'Databases', color: GOLD_DARK, bubbleText: 'Query away!', icon: svg(<><ellipse cx="24" cy="12" rx="14" ry="6" /><path d="M10 12v24c0 3.3 6.3 6 14 6s14-2.7 14-6V12" /><path d="M10 24c0 3.3 6.3 6 14 6s14-2.7 14-6" /></>) },
  { id: 'git', label: 'Git', color: MUTED, bubbleText: 'Commit it!', icon: svg(<><circle cx="14" cy="10" r="4" /><circle cx="14" cy="38" r="4" /><circle cx="34" cy="20" r="4" /><path d="M14 14v20M34 24c0 8-20 4-20 10" /></>) },
  { id: 'cloud', label: 'Deployment / Cloud', color: DUSTY_BLUE, bubbleText: "It's live!", icon: svg(<><path d="M14 35a9 9 0 0 1-1-17.9A12 12 0 0 1 36 19a8 8 0 0 1-1 16z" /><path d="M24 33V22M19 26l5-5 5 5" /></>) },
  { id: 'design', label: 'System Design', color: TERRACOTTA, bubbleText: 'Think big!', icon: svg(<><rect x="17" y="6" width="14" height="10" rx="2" /><rect x="5" y="32" width="14" height="10" rx="2" /><rect x="29" y="32" width="14" height="10" rx="2" /><path d="M24 16v7M12 32v-9h24v9" /></>) },
];

// Hero visual for the full-stack page (replaces the career-story animation):
// the arc on top, heading and subtext sitting in its hollow.
export default function SkillsArcHero() {
  return (
    <div aria-labelledby="skills-arc-title" role="region">
      <ArcCarousel cards={cards} radius={215} cardWidth={96} copies={1} />
      <div className="relative -mt-24 px-4 text-center md:-mt-10">
        <h2 id="skills-arc-title" className="font-serif text-2xl font-semibold text-ink md:text-3xl">The skills you&apos;ll master</h2>
        <p className="mx-auto mt-2 max-w-xs text-[15px] leading-snug text-muted">Eight building blocks, from the first line of HTML to a system that scales.</p>
      </div>
    </div>
  );
}
