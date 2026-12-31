'use client';
import { useCallback, useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';

// An arc of book-style cards that slowly rotates like a clock dial. Hover (or
// keyboard focus, or a tap on touch screens) opens a card's cover to reveal a
// small character and a speech bubble, and eases the rotation to a stop.
//
// Only one element (the ring) is animated, and only with `transform`; the
// cards sit on it at fixed angles, so they stay tangent to the curve as they
// travel. Layout sizes live in globals.css (.knv-arc-*) and read the CSS
// variables set below.

export type ArcCard = {
  id: string;
  label: string;
  /** Cover colour (any CSS colour; use the brand palette). */
  color: string;
  /** Small inline SVG for the cover. Drawn with `currentColor`. */
  icon: ReactNode;
  /** Line in the speech bubble, e.g. "Ship it!". */
  bubbleText: string;
  /** Optional custom inline illustration for the open card (replaces the default character). */
  character?: ReactNode;
};

// ---- Tuning knobs ---------------------------------------------------------
const LOOP_SECONDS = 50;     // time for one full turn of the ring
const RADIUS = 440;          // px, arc radius on desktop
const RADIUS_SM = 250;       // px, arc radius below 640px
const CARD_WIDTH = 132;      // px (height is 1.36x)
const CARD_WIDTH_SM = 100;   // px
const SLOW_EASE_SECONDS = 0.18; // how quickly rotation stops/resumes on hover
const SNAP_EASE_SECONDS = 0.3;  // how quickly a keyboard-focused card is brought to the top
// How many times each card appears around the ring. 2 fills a wide arc (and
// below 640px every other slot is hidden, leaving each card once); 1 suits a
// small arc where cards would otherwise overlap.
const COPIES = 2;
// ---------------------------------------------------------------------------

const INK = '#2b2620';
const GOLD = '#c98a3a';
const SKINS = ['#e9b48a', '#c98d62', '#8d5a3b'];

function Character({ shirt, skin }: { shirt: string; skin: string }) {
  return (
    <svg viewBox="0 0 100 104" className="h-full w-full" aria-hidden="true" focusable="false">
      {/* waving arm */}
      <path d="M30 72 L15 46" stroke={shirt} strokeWidth="9" strokeLinecap="round" />
      <circle cx="14" cy="42" r="5" fill={skin} />
      {/* body, neck, head */}
      <rect x="28" y="62" width="44" height="44" rx="18" fill={shirt} />
      <rect x="45" y="54" width="10" height="11" fill={skin} />
      <circle cx="50" cy="44" r="16" fill={skin} />
      <path d="M34 42 C34 24 66 24 66 40 C60 34 44 33 34 42Z" fill={INK} />
      <circle cx="44" cy="46" r="1.8" fill={INK} />
      <circle cx="56" cy="46" r="1.8" fill={INK} />
      <path d="M45 53 Q50 57 55 53" stroke={INK} strokeWidth="1.8" fill="none" strokeLinecap="round" />
      {/* laptop, lid towards us */}
      <rect x="26" y="78" width="48" height="24" rx="3" fill={INK} />
      <circle cx="50" cy="90" r="3" fill={GOLD} />
      <path d="M20 102 H80 L75 98 H25Z" fill="#6c6455" />
    </svg>
  );
}

export default function ArcCarousel({
  cards,
  loopSeconds = LOOP_SECONDS,
  radius = RADIUS,
  radiusSm = RADIUS_SM,
  cardWidth = CARD_WIDTH,
  cardWidthSm = CARD_WIDTH_SM,
  copies = COPIES,
  label = 'Skills you will master',
}: {
  cards: ArcCard[];
  loopSeconds?: number;
  radius?: number;
  radiusSm?: number;
  cardWidth?: number;
  cardWidthSm?: number;
  copies?: 1 | 2;
  label?: string;
}) {
  const n = cards.length;
  const total = n * copies;
  const step = 360 / total;

  // Even slots are the "real", focusable cards (each card once); odd slots are
  // the repeats, shifted by half a turn of the list so neighbours differ.
  const slots = Array.from({ length: total }, (_, s) => {
    const primary = copies === 1 || s % 2 === 0;
    const k = copies === 1 ? s : primary ? s / 2 : ((s - 1) / 2 + Math.floor(n / 2)) % n;
    return { s, k, primary, card: cards[k] };
  });

  const [active, setActive] = useState<number | null>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const activeRef = useRef<number | null>(null);
  const thetaRef = useRef(0);
  const snapRef = useRef<number | null>(null);
  const kickRef = useRef<() => void>(() => {});
  const pointerRef = useRef('mouse');
  activeRef.current = active;

  // The single animation loop: eased speed, optional snap, one transform write.
  useEffect(() => {
    const ring = ringRef.current;
    if (!ring) return;
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    let raf = 0;
    let last = 0;
    let speed = 1;
    let visible = true;
    const apply = () => { ring.style.transform = `rotate(${thetaRef.current}deg)`; };

    const tick = (t: number) => {
      raf = 0;
      if (!visible || mq.matches) return;
      const dt = Math.min((t - last) / 1000, 0.1);
      last = t;
      const target = activeRef.current === null ? 1 : 0;
      speed += (target - speed) * (1 - Math.exp(-dt / SLOW_EASE_SECONDS));
      if (snapRef.current !== null) {
        const d = snapRef.current - thetaRef.current;
        thetaRef.current += d * (1 - Math.exp(-dt / SNAP_EASE_SECONDS));
        if (Math.abs(d) < 0.05) { thetaRef.current = snapRef.current; snapRef.current = null; }
      } else {
        thetaRef.current += speed * dt * (360 / loopSeconds);
      }
      apply();
      raf = requestAnimationFrame(tick);
    };
    const start = () => {
      if (raf || !visible) return;
      if (mq.matches) {
        // No motion: jump straight to any requested position.
        if (snapRef.current !== null) { thetaRef.current = snapRef.current; snapRef.current = null; apply(); }
        return;
      }
      last = performance.now();
      raf = requestAnimationFrame(tick);
    };
    kickRef.current = start;

    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting;
      if (visible) start();
      else if (raf) { cancelAnimationFrame(raf); raf = 0; }
    });
    // The ring itself has no size, so watch its container.
    io.observe(ring.parentElement ?? ring);
    const onMq = () => { if (mq.matches && raf) { cancelAnimationFrame(raf); raf = 0; } else start(); };
    mq.addEventListener('change', onMq);
    start();
    return () => { io.disconnect(); mq.removeEventListener('change', onMq); cancelAnimationFrame(raf); };
  }, [loopSeconds]);

  // A tap elsewhere closes an open card on touch screens.
  useEffect(() => {
    if (active === null) return;
    const onDown = (e: PointerEvent) => {
      if (!(e.target as Element).closest?.(`[data-arc-slot="${active}"]`)) setActive(null);
    };
    document.addEventListener('pointerdown', onDown);
    return () => document.removeEventListener('pointerdown', onDown);
  }, [active]);

  // Bring a keyboard-focused card round to the top so it is never off-screen.
  const snapTo = useCallback((slot: number) => {
    const cur = thetaRef.current;
    const d = ((((-slot * step - cur) % 360) + 540) % 360) - 180;
    snapRef.current = cur + d;
    kickRef.current();
  }, [step]);

  const vars = {
    '--arc-r': `${radius}px`,
    '--arc-r-sm': `${radiusSm}px`,
    '--arc-cw': `${cardWidth}px`,
    '--arc-cw-sm': `${cardWidthSm}px`,
  } as CSSProperties;

  return (
    <div className={`knv-arc${copies === 2 ? ' knv-arc-dense' : ''}`} role="group" aria-label={label} style={vars}>
      <div ref={ringRef} className="knv-arc-ring">
        {slots.map(({ s, k, primary, card }) => {
          const open = active === s;
          return (
            <button
              key={s}
              type="button"
              className="knv-arc-card focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-dark focus-visible:ring-offset-2 focus-visible:ring-offset-cream"
              style={{ '--a': `${s * step}deg` } as CSSProperties}
              data-open={open}
              data-arc-slot={s}
              aria-label={`${card.label}. ${card.bubbleText}`}
              aria-pressed={open}
              aria-hidden={primary ? undefined : true}
              tabIndex={primary ? 0 : -1}
              onPointerDown={(e) => { pointerRef.current = e.pointerType; }}
              onPointerEnter={(e) => { if (e.pointerType === 'mouse') setActive(s); }}
              onPointerLeave={(e) => { if (e.pointerType === 'mouse') setActive((a) => (a === s ? null : a)); }}
              onClick={() => {
                if (pointerRef.current === 'touch' || pointerRef.current === 'pen') setActive((a) => (a === s ? null : s));
              }}
              onKeyDown={(e) => {
                pointerRef.current = 'key';
                if (e.key === 'Escape') setActive(null);
              }}
              onFocus={(e) => {
                if (e.currentTarget.matches(':focus-visible')) { setActive(s); snapTo(s); }
              }}
              onBlur={() => setActive((a) => (a === s ? null : a))}
            >
              <span className="knv-arc-stage">
                {/* inside of the book */}
                <span className="knv-arc-page">
                  <span className="knv-arc-bubble">{card.bubbleText}</span>
                  <span className="knv-arc-char" aria-hidden="true">
                    {card.character ?? <Character shirt={card.color} skin={SKINS[k % SKINS.length]} />}
                  </span>
                </span>
                {/* cover */}
                <span className="knv-arc-cover" style={{ background: card.color }}>
                  <span className="knv-arc-spine" aria-hidden="true" />
                  <span className="knv-arc-icon" aria-hidden="true">{card.icon}</span>
                </span>
              </span>
              <span className="knv-arc-label">{card.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
