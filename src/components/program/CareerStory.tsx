'use client';
import { useEffect, useState } from 'react';

// The learner's path as a short looping animation: learn from a mentor,
// practise, build a project, a mock interview, the real interview, hired.
// Each scene is a small hand-drawn SVG; the CSS animations live in globals.css
// (knv-*) and switch off for people who ask for reduced motion.

const INK = '#2b2620';
const GOLD = '#c98a3a';
const GOLD_D = '#b5701f';
const SAND = '#f3dfbf';
const CREAM = '#fbf6ee';
const SKIN = ['#e9b48a', '#c98d62', '#8d5a3b'];

function Person({ x, y, shirt, skin = SKIN[0], hair = INK, s = 1, armsUp = false, flip = false }: {
  x: number; y: number; shirt: string; skin?: string; hair?: string; s?: number; armsUp?: boolean; flip?: boolean;
}) {
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
      {armsUp ? (
        <>
          <path d="M-20 34 L-34 2" stroke={shirt} strokeWidth="9" strokeLinecap="round" />
          <path d="M20 34 L34 2" stroke={shirt} strokeWidth="9" strokeLinecap="round" />
          <circle cx="-35" cy="0" r="5" fill={skin} />
          <circle cx="35" cy="0" r="5" fill={skin} />
        </>
      ) : null}
      <rect x="-24" y="28" width="48" height="58" rx="20" fill={shirt} />
      <rect x="-5" y="20" width="10" height="12" fill={skin} />
      <circle cx="0" cy="8" r="18" fill={skin} />
      <path d="M-18 6 C-18 -14 18 -14 18 4 C12 -2 -4 -4 -18 6Z" fill={hair} />
      <circle cx="-6" cy="10" r="1.8" fill={INK} />
      <circle cx="6" cy="10" r="1.8" fill={INK} />
      <path d="M-5 17 Q0 20 5 17" stroke={INK} strokeWidth="1.6" fill="none" strokeLinecap="round" />
    </g>
  );
}

function Laptop({ x, y, w = 70 }: { x: number; y: number; w?: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect x="0" y="0" width={w} height={w * 0.6} rx="5" fill={INK} />
      <rect x="4" y="4" width={w - 8} height={w * 0.6 - 8} rx="2" fill="#3d362e" />
      <path d={`M-8 ${w * 0.6} H${w + 8} L${w + 2} ${w * 0.6 + 7} H-2Z`} fill="#6c6455" />
    </g>
  );
}

function Desk({ y = 270 }: { y?: number }) {
  return <rect x="40" y={y} width="400" height="12" rx="6" fill="#d9c3a0" />;
}

function Bubble({ x, y, w, text, delay = 0, dark = false }: { x: number; y: number; w: number; text: string; delay?: number; dark?: boolean }) {
  return (
    <g className="knv-pop" style={{ animationDelay: `${delay}s`, transformOrigin: `${x + w / 2}px ${y + 16}px` }}>
      <rect x={x} y={y} width={w} height="32" rx="16" fill={dark ? INK : '#fff'} stroke={dark ? INK : '#e8d9c0'} />
      <text x={x + w / 2} y={y + 21} textAnchor="middle" fontSize="13" fontFamily="system-ui, sans-serif" fontWeight="600" fill={dark ? '#fff' : INK}>{text}</text>
    </g>
  );
}

/* ---------- scenes ---------- */

function Learn() {
  return (
    <>
      {/* whiteboard */}
      <rect x="150" y="40" width="270" height="150" rx="10" fill="#fff" stroke="#e3d3b8" strokeWidth="3" />
      <text x="168" y="68" fontSize="13" fontFamily="ui-monospace, monospace" fill={GOLD_D} fontWeight="700">class Student {'{'}</text>
      {[90, 112, 134].map((ly, i) => (
        <line key={ly} x1="186" y1={ly} x2={[360, 320, 380][i]} y2={ly} stroke={i === 1 ? GOLD : '#b9aa92'} strokeWidth="6" strokeLinecap="round"
          className="knv-draw" style={{ animationDelay: `${0.3 + i * 0.5}s` }} pathLength={1} />
      ))}
      <text x="168" y="166" fontSize="13" fontFamily="ui-monospace, monospace" fill={GOLD_D} fontWeight="700">{'}'}</text>
      {/* mentor pointing */}
      <Person x={110} y={140} shirt={GOLD_D} skin={SKIN[1]} />
      <path d="M128 182 L168 120" stroke={GOLD_D} strokeWidth="8" strokeLinecap="round" className="knv-point" style={{ transformOrigin: '128px 182px' }} />
      {/* students */}
      <Person x={230} y={232} shirt="#6d8fb8" s={0.8} />
      <Person x={330} y={232} shirt="#8ba888" s={0.8} skin={SKIN[2]} hair="#3b2a20" />
      <Desk y={292} />
      <Laptop x={206} y={262} w={50} />
      <Laptop x={306} y={262} w={50} />
    </>
  );
}

function Practise() {
  return (
    <>
      <rect x="120" y="40" width="240" height="160" rx="12" fill={INK} />
      <circle cx="140" cy="58" r="5" fill="#e06c5a" /><circle cx="156" cy="58" r="5" fill="#e3b04b" /><circle cx="172" cy="58" r="5" fill="#7fb07a" />
      {[86, 108, 130, 152, 174].map((ly, i) => (
        <line key={ly} x1={140 + (i % 2) * 18} y1={ly} x2={[300, 330, 280, 320, 260][i]} y2={ly} stroke={[GOLD, '#9fb6d6', '#d6cbb8', '#9fd0a0', '#d6cbb8'][i]} strokeWidth="7" strokeLinecap="round"
          className="knv-draw" style={{ animationDelay: `${0.2 + i * 0.35}s` }} pathLength={1} />
      ))}
      {[0, 1, 2].map((i) => (
        <g key={i} className="knv-pop" style={{ animationDelay: `${1.9 + i * 0.25}s`, transformOrigin: `${385 + i * 0}px ${90 + i * 40}px` }}>
          <circle cx="388" cy={90 + i * 40} r="14" fill="#7fb07a" />
          <path d={`M381 ${90 + i * 40} l5 5 l9 -10`} stroke="#fff" strokeWidth="3.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      ))}
      <Person x={240} y={232} shirt="#6d8fb8" s={0.85} />
      <Desk y={300} />
      <Laptop x={208} y={268} w={64} />
    </>
  );
}

function Build() {
  return (
    <>
      <rect x="90" y="36" width="300" height="200" rx="12" fill="#fff" stroke="#e3d3b8" strokeWidth="3" />
      <rect x="90" y="36" width="300" height="26" rx="12" fill="#efe5d4" />
      <rect x="140" y="44" width="160" height="10" rx="5" fill="#fff" />
      <rect x="106" y="74" width="268" height="34" rx="8" fill={GOLD} className="knv-slide" style={{ animationDelay: '0.2s' }} />
      {[0, 1, 2].map((i) => (
        <rect key={i} x={106 + i * 92} y="120" width="84" height="64" rx="8" fill={[SAND, '#dfe8f2', '#e2eedf'][i]}
          className="knv-rise" style={{ animationDelay: `${0.6 + i * 0.3}s` }} />
      ))}
      <rect x="106" y="196" width="180" height="26" rx="8" fill="#efe5d4" className="knv-slide" style={{ animationDelay: '1.6s' }} />
      <g className="knv-pop" style={{ animationDelay: '2.1s', transformOrigin: '350px 210px' }}>
        <rect x="300" y="194" width="88" height="32" rx="16" fill="#7fb07a" />
        <text x="344" y="215" textAnchor="middle" fontSize="13" fontFamily="system-ui, sans-serif" fontWeight="700" fill="#fff">Deployed ✓</text>
      </g>
      <Person x={70} y={236} shirt="#6d8fb8" s={0.75} />
      <Person x={420} y={236} shirt={GOLD_D} s={0.75} skin={SKIN[1]} flip />
      <Bubble x={286} y={292} w={110} text="Nice work!" delay={2.4} />
    </>
  );
}

function MockInterview() {
  return (
    <>
      <rect x="140" y="214" width="200" height="14" rx="7" fill="#d9c3a0" />
      <Person x={110} y={170} shirt="#6d8fb8" />
      <Person x={370} y={170} shirt={GOLD_D} skin={SKIN[1]} flip />
      <g className="knv-pop" style={{ animationDelay: '0.1s', transformOrigin: '370px 140px' }}>
        <rect x="324" y="128" width="92" height="24" rx="12" fill={SAND} />
        <text x="370" y="145" textAnchor="middle" fontSize="12" fontFamily="system-ui, sans-serif" fontWeight="700" fill={GOLD_D}>MENTOR</text>
      </g>
      <Bubble x={250} y={40} w={180} text="Explain your project?" delay={0.5} />
      <Bubble x={40} y={90} w={180} text="I built a REST API…" delay={1.4} dark />
      <g className="knv-pop" style={{ animationDelay: '2.8s', transformOrigin: '240px 290px' }}>
        <rect x="160" y="270" width="160" height="36" rx="18" fill="#fff" stroke="#e8d9c0" />
        <text x="240" y="293" textAnchor="middle" fontSize="13" fontFamily="system-ui, sans-serif" fontWeight="700" fill={INK}>Feedback: 8/10 ★</text>
      </g>
    </>
  );
}

function Interview() {
  return (
    <>
      <rect x="40" y="30" width="400" height="40" rx="10" fill="#efe5d4" />
      <text x="240" y="56" textAnchor="middle" fontSize="14" fontFamily="system-ui, sans-serif" fontWeight="700" fill={INK}>Technical interview · Round 2</text>
      <rect x="230" y="232" width="220" height="14" rx="7" fill="#d9c3a0" />
      <Person x={290} y={178} shirt="#4f5d75" skin={SKIN[1]} s={0.85} flip />
      <Person x={390} y={178} shirt="#8a6f9e" s={0.85} hair="#5a3b2a" flip />
      <Person x={110} y={178} shirt="#6d8fb8" />
      <Bubble x={250} y={100} w={190} text="Walk us through it" delay={0.3} />
      <Bubble x={40} y={120} w={170} text="Here's my design…" delay={1.2} dark />
      <g className="knv-pop" style={{ animationDelay: '2.2s', transformOrigin: '340px 280px' }}>
        <circle cx="340" cy="282" r="22" fill="#7fb07a" />
        <text x="340" y="290" textAnchor="middle" fontSize="20">👍</text>
      </g>
    </>
  );
}

function Hired() {
  return (
    <>
      {Array.from({ length: 18 }).map((_, i) => (
        <rect key={i} x={50 + ((i * 53) % 380)} y={-20} width="8" height="12" rx="2"
          fill={[GOLD, '#7fb07a', '#6d8fb8', '#e06c5a', SAND][i % 5]}
          className="knv-confetti" style={{ animationDelay: `${(i % 6) * 0.25}s`, animationDuration: `${2.2 + (i % 4) * 0.4}s` }} />
      ))}
      <g className="knv-rise" style={{ animationDelay: '0.1s' }}>
        <rect x="230" y="60" width="190" height="200" rx="12" fill="#fff" stroke="#e3d3b8" strokeWidth="3" />
        <text x="325" y="96" textAnchor="middle" fontSize="15" fontFamily="Georgia, serif" fontWeight="700" fill={INK}>Offer Letter</text>
        <line x1="256" y1="118" x2="394" y2="118" stroke="#d6cbb8" strokeWidth="6" strokeLinecap="round" />
        <line x1="256" y1="138" x2="374" y2="138" stroke="#d6cbb8" strokeWidth="6" strokeLinecap="round" />
        <line x1="256" y1="158" x2="384" y2="158" stroke="#d6cbb8" strokeWidth="6" strokeLinecap="round" />
        <g className="knv-pop" style={{ animationDelay: '0.9s', transformOrigin: '325px 210px' }}>
          <circle cx="325" cy="212" r="26" fill={GOLD} />
          <path d="M313 212 l8 8 l15 -16" stroke="#fff" strokeWidth="4.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
        </g>
      </g>
      <g className="knv-jump"><Person x={130} y={150} shirt="#6d8fb8" armsUp /></g>
      <Bubble x={60} y={270} w={140} text="I'm hired!" delay={1.3} dark />
    </>
  );
}

const scenes = [
  { key: 'learn', label: 'Learn from mentors', Scene: Learn },
  { key: 'practise', label: 'Practise every day', Scene: Practise },
  { key: 'build', label: 'Build real projects', Scene: Build },
  { key: 'mock', label: 'Mock interviews', Scene: MockInterview },
  { key: 'interview', label: 'Real interviews', Scene: Interview },
  { key: 'hired', label: 'Get hired', Scene: Hired },
];

export default function CareerStory({ interval = 3600 }: { interval?: number }) {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const t = setTimeout(() => setI((n) => (n + 1) % scenes.length), interval);
    return () => clearTimeout(t);
  }, [i, paused, interval]);

  const { Scene, label } = scenes[i];
  return (
    <figure
      className="w-full"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      aria-label="Your path at Knovate: learn from mentors, practise, build projects, mock interviews, real interviews, get hired"
    >
      <div className="relative overflow-hidden rounded-3xl bg-[#fbf6ee] shadow-[0_24px_60px_-28px_rgba(60,40,10,0.45)] ring-1 ring-[#eadcc4]">
        <span className="absolute left-4 top-4 z-10 rounded-full bg-white/90 px-3 py-1 text-xs font-bold uppercase tracking-[0.12em] text-gold-dark shadow-sm">
          Step {i + 1} of {scenes.length}
        </span>
        <svg key={scenes[i].key} viewBox="0 0 480 340" className="knv-scene block w-full" role="img" aria-label={label} style={{ background: CREAM }}>
          <Scene />
        </svg>
        <figcaption className="border-t border-[#eadcc4] bg-white px-5 py-4 text-center font-serif text-xl font-semibold text-ink">{label}</figcaption>
      </div>
      {/* Progress: one segment per scene; click to jump. */}
      <ol className="mt-4 grid grid-cols-6 gap-1.5">
        {scenes.map((s, n) => (
          <li key={s.key}>
            <button onClick={() => setI(n)} aria-label={s.label} aria-current={n === i ? 'step' : undefined} className="block w-full py-1.5">
              <span className="block h-1.5 overflow-hidden rounded-full bg-[#eadcc4]">
                <span
                  key={n === i ? `on-${i}` : 'off'}
                  className={`block h-full rounded-full bg-gold ${n < i ? 'w-full' : n === i ? (paused ? 'w-full' : 'knv-fill') : 'w-0'}`}
                  style={n === i ? { animationDuration: `${interval}ms` } : undefined}
                />
              </span>
            </button>
          </li>
        ))}
      </ol>
    </figure>
  );
}
