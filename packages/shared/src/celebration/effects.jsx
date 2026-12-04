import { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';

/* ───────────── Confetti & fireworks (canvas-confetti) ───────────── */

const reduced = () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export function burst(colors = ['#f9c5d1', '#e8c987', '#c9b6e4', '#ffffff'], opts = {}) {
  if (reduced()) return;
  const base = { spread: 80, startVelocity: 45, ticks: 220, zIndex: 120, colors, ...opts };
  confetti({ ...base, particleCount: 90, origin: { x: 0.5, y: 0.6 } });
  setTimeout(() => confetti({ ...base, particleCount: 60, angle: 60, origin: { x: 0, y: 0.7 } }), 150);
  setTimeout(() => confetti({ ...base, particleCount: 60, angle: 120, origin: { x: 1, y: 0.7 } }), 300);
}

export function fireworks(colors = ['#e8c987', '#fff1c9', '#d4af6a'], duration = 3000) {
  if (reduced()) return;
  const end = Date.now() + duration;
  const tick = () => {
    confetti({
      particleCount: 40,
      startVelocity: 30,
      spread: 360,
      ticks: 90,
      gravity: 0.8,
      scalar: 0.9,
      zIndex: 120,
      colors,
      origin: { x: Math.random() * 0.8 + 0.1, y: Math.random() * 0.4 + 0.1 },
    });
    if (Date.now() < end) setTimeout(tick, 280);
  };
  tick();
}

let heartShape;
export function heartsBurst(colors = ['#f48fb1', '#f8bbd0', '#e57373']) {
  if (reduced()) return;
  heartShape ||= confetti.shapeFromPath?.({ path: 'M167 72c19,-38 37,-56 75,-56 42,0 76,33 76,75 0,76 -76,151 -151,227 -76,-76 -151,-151 -151,-227 0,-42 33,-75 75,-75 38,0 57,18 76,56z' });
  confetti({ particleCount: 70, spread: 100, startVelocity: 40, scalar: 1.6, ticks: 260, zIndex: 120, colors, shapes: heartShape ? [heartShape] : ['circle'], origin: { y: 0.65 } });
}

/* ───────────── Floating decorations ───────────── */

const HEART = 'M12 21s-7.5-4.6-9.6-9.2C.8 8.3 3 4.5 6.6 4.5c2.1 0 3.6 1.2 5.4 3.2 1.8-2 3.3-3.2 5.4-3.2 3.6 0 5.8 3.8 4.2 7.3C19.5 16.4 12 21 12 21z';

function Shape({ kind, color }) {
  if (kind === 'balloons')
    return (
      <svg viewBox="0 0 40 70" className="h-full w-full">
        <ellipse cx="20" cy="20" rx="16" ry="19" fill={color} />
        <ellipse cx="14" cy="13" rx="4" ry="6" fill="#fff" opacity=".35" />
        <path d="M18 38 L22 38 L20 42Z" fill={color} />
        <path d="M20 42 C16 52 24 58 20 68" stroke={color} strokeOpacity=".6" fill="none" />
      </svg>
    );
  if (kind === 'hearts')
    return (
      <svg viewBox="0 0 24 24" className="h-full w-full">
        <path d={HEART} fill={color} />
      </svg>
    );
  if (kind === 'petals')
    return (
      <svg viewBox="0 0 20 24" className="h-full w-full">
        <path d="M10 0 C18 6 18 18 10 24 C2 18 2 6 10 0Z" fill={color} />
      </svg>
    );
  if (kind === 'bubbles')
    return (
      <svg viewBox="0 0 24 24" className="h-full w-full">
        <circle cx="12" cy="12" r="10.5" fill={color} fillOpacity=".18" stroke={color} strokeOpacity=".7" strokeWidth="1.2" />
        <ellipse cx="8.5" cy="8" rx="3" ry="2" fill="#fff" opacity=".8" transform="rotate(-30 8.5 8)" />
      </svg>
    );
  if (kind === 'stars')
    return (
      <svg viewBox="0 0 24 24" className="h-full w-full">
        <path d="M12 0 C13 8 16 11 24 12 C16 13 13 16 12 24 C11 16 8 13 0 12 C8 11 11 8 12 0Z" fill={color} />
      </svg>
    );
  return <span className="block h-full w-full rounded-full" style={{ background: color, boxShadow: `0 0 10px ${color}` }} />;
}

/**
 * Absolutely-positioned layer of drifting decorations.
 * kind: 'balloons' | 'hearts' | 'petals' | 'stars' | 'sparkles'   direction: 'up' | 'down'
 */
export function Floaters({ kind = 'hearts', count = 14, colors = ['#f8bbd0'], className = '', direction, size = [14, 30] }) {
  const dir = direction || (kind === 'petals' ? 'down' : 'up');
  const items = useMemo(
    () =>
      Array.from({ length: count }, (_, i) => ({
        left: (i * 61 + 7) % 100,
        delay: (i * 0.73) % 8,
        dur: 9 + ((i * 1.7) % 8),
        size: size[0] + ((i * 7) % (size[1] - size[0] + 1)),
        drift: (i % 2 ? 1 : -1) * (20 + ((i * 13) % 40)),
        color: colors[i % colors.length],
        spin: kind === 'petals' ? 300 : kind === 'balloons' ? 0 : 40,
      })),
    [count, kind, colors.join(','), size.join(',')] // eslint-disable-line react-hooks/exhaustive-deps
  );
  return (
    <div className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`} aria-hidden="true">
      {items.map((it, i) => (
        <motion.span
          key={i}
          className="absolute"
          style={{ left: `${it.left}%`, width: it.size, height: kind === 'balloons' ? it.size * 1.75 : it.size, [dir === 'up' ? 'bottom' : 'top']: -80 }}
          animate={{
            y: dir === 'up' ? [0, -1400] : [0, 1400],
            x: [0, it.drift, 0, -it.drift / 2],
            rotate: [0, it.spin],
            opacity: kind === 'sparkles' ? [0, 1, 0.3, 1, 0] : [0, 1, 1, 0],
          }}
          transition={{ duration: it.dur, delay: it.delay, repeat: Infinity, ease: 'linear' }}
        >
          <Shape kind={kind} color={it.color} />
        </motion.span>
      ))}
    </div>
  );
}

/* ───────────── Typewriter ───────────── */

/** Types `text` character by character once `start` is true. Returns the visible string and done flag. */
export function useTypewriter(text, { start = true, speed = 35 } = {}) {
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!start) return;
    if (reduced()) {
      setN(text.length);
      return;
    }
    setN(0);
    const id = setInterval(() => {
      setN((v) => {
        if (v >= text.length) {
          clearInterval(id);
          return v;
        }
        return v + 1;
      });
    }, speed);
    return () => clearInterval(id);
  }, [text, start, speed]);
  return { shown: text.slice(0, n), done: n >= text.length };
}
