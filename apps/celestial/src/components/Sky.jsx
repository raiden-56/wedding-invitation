import { useEffect, useRef } from 'react';

/**
 * Canvas starfield with twinkling stars and the occasional shooting star.
 * `warp` > 0 streaks stars outward (used for the opening transition).
 */
export function Starfield({ className = '', density = 0.00018, warp = 0 }) {
  const canvas = useRef(null);
  const warpRef = useRef(warp);
  warpRef.current = warp;

  useEffect(() => {
    const c = canvas.current;
    const ctx = c.getContext('2d');
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let w = 0;
    let h = 0;
    let stars = [];
    let shooting = null;
    let raf;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      w = c.clientWidth;
      h = c.clientHeight;
      c.width = w * dpr;
      c.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const n = Math.max(80, Math.floor(w * h * density));
      stars = Array.from({ length: n }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        r: Math.random() * 1.3 + 0.2,
        p: Math.random() * Math.PI * 2,
        s: 0.5 + Math.random() * 1.5,
        gold: Math.random() < 0.08,
      }));
    };
    resize();
    window.addEventListener('resize', resize);

    const draw = (t) => {
      ctx.clearRect(0, 0, w, h);
      const k = warpRef.current;
      for (const s of stars) {
        const a = reduced ? 0.8 : 0.45 + 0.55 * Math.abs(Math.sin(s.p + (t / 1000) * s.s));
        ctx.globalAlpha = a;
        ctx.fillStyle = s.gold ? '#E8C987' : '#E6EAFF';
        if (k > 0) {
          const dx = s.x - w / 2;
          const dy = s.y - h / 2;
          ctx.strokeStyle = ctx.fillStyle;
          ctx.lineWidth = s.r;
          ctx.beginPath();
          ctx.moveTo(s.x, s.y);
          ctx.lineTo(s.x + dx * k * 0.25, s.y + dy * k * 0.25);
          ctx.stroke();
          s.x += dx * k * 0.02;
          s.y += dy * k * 0.02;
        } else {
          ctx.beginPath();
          ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      if (!reduced) {
        if (!shooting && Math.random() < 0.004) {
          shooting = { x: Math.random() * w * 0.7, y: Math.random() * h * 0.4, life: 0 };
        }
        if (shooting) {
          shooting.life += 1;
          const len = 120;
          const sx = shooting.x + shooting.life * 9;
          const sy = shooting.y + shooting.life * 4;
          const g = ctx.createLinearGradient(sx, sy, sx - len, sy - len * 0.45);
          g.addColorStop(0, 'rgba(255,255,255,0.95)');
          g.addColorStop(1, 'rgba(255,255,255,0)');
          ctx.globalAlpha = 1 - shooting.life / 50;
          ctx.strokeStyle = g;
          ctx.lineWidth = 1.4;
          ctx.beginPath();
          ctx.moveTo(sx, sy);
          ctx.lineTo(sx - len, sy - len * 0.45);
          ctx.stroke();
          if (shooting.life > 50) shooting = null;
        }
      }
      ctx.globalAlpha = 1;
      raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
    };
  }, [density]);

  return <canvas ref={canvas} className={`pointer-events-none h-full w-full ${className}`} aria-hidden="true" />;
}

/** Glowing moon. phase: 'full' | 'half' | 'crescent'. */
export function Moon({ phase = 'crescent', className = '' }) {
  const id = `moon-${phase}`;
  const offset = { full: 200, half: 50, crescent: 22 }[phase];
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
      <defs>
        <radialGradient id={`${id}-g`} cx="40%" cy="35%" r="70%">
          <stop offset="0%" stopColor="#FFF8E6" />
          <stop offset="60%" stopColor="#F1DFB0" />
          <stop offset="100%" stopColor="#D9BC79" />
        </radialGradient>
        <mask id={`${id}-m`}>
          <rect width="100" height="100" fill="white" />
          {phase !== 'full' && <circle cx={50 + offset} cy={phase === 'half' ? 50 : 42} r={phase === 'half' ? 50 : 36} fill="black" />}
        </mask>
      </defs>
      <circle cx="50" cy="50" r="38" fill={`url(#${id}-g)`} mask={`url(#${id}-m)`} />
      {phase === 'full' && (
        <g fill="#C9A866" opacity=".35">
          <circle cx="38" cy="40" r="6" />
          <circle cx="60" cy="58" r="8" />
          <circle cx="55" cy="34" r="3" />
        </g>
      )}
    </svg>
  );
}

/** Four-point sparkle glyph. */
export function Sparkle({ className = '' }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path d="M12 0 C13 8 16 11 24 12 C16 13 13 16 12 24 C11 16 8 13 0 12 C8 11 11 8 12 0Z" fill="currentColor" />
    </svg>
  );
}
