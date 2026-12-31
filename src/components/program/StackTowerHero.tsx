// Hero visual v2: a full-stack "tower" builds itself layer by layer, a small
// character climbs on top and waves, a "Deployed" pill pops, then it resets.
// Pure SVG + CSS (knv-tw-* in globals.css), transform/opacity only, and it
// shows the finished stack, still, for people who ask for reduced motion.

const INK = '#2b2620';
const SKIN = '#e9b48a';
const layers = [{ label: 'Databases', color: '#b5701f' },{ label: 'Node.js API', color: '#8ba888' },{ label: 'REST / GraphQL', color: '#c98a3a' },{ label: 'React', color: '#6d8fb8' },{ label: 'HTML / CSS / JS', color: '#c0492f' }] as const;

export default function StackTowerHero() {
  return (
    <div className="mx-auto w-full max-w-[520px]">
      <svg viewBox="0 0 480 420" className="h-auto w-full" role="img" aria-label="Animation: a full-stack application is built layer by layer, from databases up to the front end, then deployed">
        <ellipse cx="240" cy="396" rx="170" ry="9" fill="rgba(60,40,10,0.12)" />
        {layers.map((l, i) => (
          <g key={l.label} className={`knv-tw-block knv-tw-b${i}`}>
            <rect x="110" y={334 - i * 60} width="260" height="54" rx="12" fill={l.color} />
            <rect x="110" y={334 - i * 60} width="260" height="10" rx="5" fill="rgba(255,255,255,0.18)" />
            <text x="132" y={367 - i * 60} fontSize="16" fontWeight="700" fill="#fff" fontFamily="var(--font-sans), system-ui, sans-serif">{l.label}</text>
            {[0, 1, 2].map((d) => <circle key={d} cx={330 + d * 12} cy={361 - i * 60} r="3.5" fill="rgba(255,255,255,0.55)" />)}
          </g>
        ))}
        {/* character on top */}
        <g className="knv-tw-char" transform="translate(240 94)">
          <g className="knv-tw-wave"><path d="M18 -34 L34 -62" stroke="#c0492f" strokeWidth="9" strokeLinecap="round" /><circle cx="35" cy="-66" r="5" fill={SKIN} /></g>
          <rect x="-20" y="-46" width="40" height="46" rx="14" fill="#c0492f" />
          <rect x="-5" y="-54" width="10" height="10" fill={SKIN} />
          <circle cx="0" cy="-66" r="16" fill={SKIN} />
          <path d="M-16 -68 C-16 -86 16 -86 16 -70 C10 -76 -4 -77 -16 -68Z" fill={INK} />
          <circle cx="-5" cy="-64" r="1.8" fill={INK} /><circle cx="5" cy="-64" r="1.8" fill={INK} />
          <path d="M-5 -58 Q0 -54 5 -58" stroke={INK} strokeWidth="1.8" fill="none" strokeLinecap="round" />
        </g>
        <g className="knv-tw-pop knv-tw-bubble">
          <rect x="296" y="18" width="104" height="34" rx="17" fill="#e3b04b" />
          <text x="348" y="40" textAnchor="middle" fontSize="14" fontWeight="700" fill={INK} fontFamily="var(--font-sans), system-ui, sans-serif">Ship it!</text>
        </g>
        <g className="knv-tw-pop knv-tw-pill">
          <rect x="376" y="222" width="98" height="32" rx="16" fill="#7fb07a" />
          <text x="425" y="243" textAnchor="middle" fontSize="13" fontWeight="700" fill="#fff" fontFamily="var(--font-sans), system-ui, sans-serif">Deployed ✓</text>
        </g>
      </svg>
    </div>
  );
}
