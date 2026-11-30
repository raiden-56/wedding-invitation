import { AnimatePresence, motion } from 'framer-motion';

/**
 * Animated celebration cake. `lit` toggles the candle flames; blowing them out shows smoke.
 * theme: { plate, tiers: [bottom, middle, top], frosting, drip, candle, accent }
 */
export function Cake({ lit = true, candles = 5, theme = {}, className = '' }) {
  const t = {
    plate: '#e8dcc8',
    tiers: ['#f6c9d3', '#fbe1e6', '#fff3f5'],
    frosting: '#ffffff',
    drip: '#f3a5b9',
    candle: ['#f8bbd0', '#c9b6e4', '#b3e0f2', '#ffe08a'],
    accent: '#e8c987',
    ...theme,
  };
  const xs = Array.from({ length: candles }, (_, i) => 150 + (i - (candles - 1) / 2) * (110 / Math.max(candles - 1, 1)));

  return (
    <svg viewBox="0 0 300 300" className={className} aria-hidden="true">
      <defs>
        <radialGradient id="cakeGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#fff6c8" stopOpacity=".9" />
          <stop offset="100%" stopColor="#ffd36b" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="cakeFlame" cx="50%" cy="70%" r="60%">
          <stop offset="0%" stopColor="#fffbe6" />
          <stop offset="45%" stopColor="#ffd36b" />
          <stop offset="100%" stopColor="#ff8a1a" />
        </radialGradient>
      </defs>
      {/* plate */}
      <ellipse cx="150" cy="268" rx="135" ry="16" fill={t.plate} />
      <ellipse cx="150" cy="264" rx="128" ry="12" fill="#fff" opacity=".5" />
      {/* bottom tier */}
      <rect x="40" y="190" width="220" height="74" rx="12" fill={t.tiers[0]} />
      <path d={`M40 202 Q40 190 52 190 L248 190 Q260 190 260 202 ${Array.from({ length: 11 }, (_, i) => `Q${255 - i * 20} ${i % 2 ? 222 : 214} ${250 - i * 20} 205`).join(' ')} Z`} fill={t.drip} />
      {Array.from({ length: 9 }, (_, i) => (
        <circle key={i} cx={62 + i * 22} cy="244" r="4" fill={t.accent} opacity=".9" />
      ))}
      {/* middle tier */}
      <rect x="70" y="130" width="160" height="64" rx="10" fill={t.tiers[1]} />
      <path d="M70 140 Q70 130 80 130 L220 130 Q230 130 230 140 Q222 156 210 146 Q196 158 182 146 Q168 158 154 146 Q140 158 126 146 Q112 158 98 146 Q84 158 70 146Z" fill={t.frosting} />
      {/* top tier */}
      <rect x="95" y="84" width="110" height="50" rx="8" fill={t.tiers[2]} />
      <path d="M95 92 Q95 84 103 84 L197 84 Q205 84 205 92 Q198 104 188 96 Q176 106 164 96 Q152 106 140 96 Q128 106 116 96 Q104 106 95 98Z" fill={t.drip} opacity=".85" />
      {/* candles */}
      {xs.map((x, i) => (
        <g key={i}>
          <rect x={x - 4} y="52" width="8" height="34" rx="2" fill={t.candle[i % t.candle.length]} />
          <path d={`M${x - 4} 60 L${x + 4} 56 M${x - 4} 70 L${x + 4} 66 M${x - 4} 80 L${x + 4} 76`} stroke="#fff" strokeOpacity=".7" strokeWidth="2" />
          <line x1={x} y1="52" x2={x} y2="47" stroke="#4a3520" strokeWidth="1.5" />
          <AnimatePresence>
            {lit ? (
              <motion.g key="flame" initial={{ opacity: 0, scale: 0 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.2 }} transition={{ duration: 0.4, delay: lit ? i * 0.08 : 0 }} style={{ transformOrigin: `${x}px 46px` }}>
                <circle cx={x} cy="36" r="16" fill="url(#cakeGlow)" />
                <motion.path
                  d={`M${x} 22 C${x + 6} 32 ${x + 6} 40 ${x} 46 C${x - 6} 40 ${x - 6} 32 ${x} 22Z`}
                  fill="url(#cakeFlame)"
                  animate={{ scaleY: [1, 1.15, 0.92, 1.08, 1], scaleX: [1, 0.9, 1.06, 0.95, 1] }}
                  transition={{ duration: 1.2 + i * 0.1, repeat: Infinity }}
                  style={{ transformOrigin: `${x}px 46px` }}
                />
              </motion.g>
            ) : (
              <motion.path
                key="smoke"
                d={`M${x} 46 C${x - 8} 36 ${x + 8} 28 ${x} 18 C${x - 8} 10 ${x + 6} 4 ${x} -4`}
                stroke="#b9b2a8"
                strokeWidth="2"
                fill="none"
                strokeLinecap="round"
                initial={{ pathLength: 0, opacity: 0.9 }}
                animate={{ pathLength: 1, opacity: 0, y: -14 }}
                transition={{ duration: 1.8, delay: i * 0.06 }}
              />
            )}
          </AnimatePresence>
        </g>
      ))}
    </svg>
  );
}

/**
 * Gift box with ribbon. `open` lifts and tumbles the lid away and releases a glow.
 * theme: { box, boxShade, lid, ribbon, glow }
 */
export function GiftBox({ open = false, theme = {}, className = '' }) {
  const t = { box: '#f6c9d3', boxShade: '#eab0bf', lid: '#f9d6de', ribbon: '#e8c987', glow: '#fff3c4', ...theme };
  return (
    <div className={`relative ${className}`} aria-hidden="true">
      <motion.div
        className="absolute left-1/2 top-[30%] h-[70%] w-[90%] -translate-x-1/2 rounded-full blur-2xl"
        style={{ background: t.glow }}
        initial={{ opacity: 0, scale: 0.4 }}
        animate={open ? { opacity: [0, 1, 0.75], scale: [0.4, 1.4, 1.2] } : { opacity: 0.25, scale: [0.9, 1, 0.9] }}
        transition={open ? { duration: 1.2 } : { duration: 3, repeat: Infinity }}
      />
      <svg viewBox="0 0 200 200" className="relative h-full w-full overflow-visible">
        {/* box body */}
        <rect x="30" y="92" width="140" height="100" rx="6" fill={t.box} />
        <rect x="30" y="92" width="70" height="100" rx="6" fill={t.boxShade} opacity=".45" />
        <rect x="90" y="92" width="20" height="100" fill={t.ribbon} />
        <rect x="30" y="92" width="140" height="10" fill="#000" opacity=".06" />
      </svg>
      {/* lid */}
      <motion.svg
        viewBox="0 0 200 200"
        className="absolute inset-0 h-full w-full overflow-visible"
        animate={open ? { y: '-75%', x: '20%', rotate: 28, opacity: [1, 1, 0] } : { y: ['0%', '-3%', '0%'], rotate: 0, opacity: 1 }}
        transition={open ? { duration: 1.1, ease: [0.22, 1, 0.36, 1] } : { duration: 2.4, repeat: Infinity }}
      >
        <rect x="22" y="70" width="156" height="28" rx="6" fill={t.lid} />
        <rect x="90" y="70" width="20" height="28" fill={t.ribbon} />
        <path d="M100 70 C80 40 52 46 60 62 C66 72 88 72 100 70Z" fill={t.ribbon} />
        <path d="M100 70 C120 40 148 46 140 62 C134 72 112 72 100 70Z" fill={t.ribbon} />
        <circle cx="100" cy="68" r="7" fill={t.ribbon} stroke="#000" strokeOpacity=".08" />
      </motion.svg>
    </div>
  );
}

/**
 * Reusable envelope. `open` lifts the flap and slides the card up out of the pocket.
 * colors: { back, left, right, bottom, flap, line }   card: ReactNode   seal: ReactNode (rendered at the flap tip)
 */
export function Envelope({ open = false, colors = {}, card, seal, onSeal, sealLabel = 'Open the invitation', className = '' }) {
  const c = { back: '#e6d8c0', left: '#eee3d0', right: '#ebdfca', bottom: '#e8dbc4', flap: '#f1e8d7', line: '#cdb894', ...colors };
  const ease = [0.22, 1, 0.36, 1];
  return (
    <div className={`relative aspect-[3/2] ${className}`} style={{ perspective: 1400 }}>
      <div className="absolute inset-0 rounded-[4px] shadow-[0_40px_80px_-30px_rgba(0,0,0,.35)]" style={{ background: c.back }} />
      <motion.div className="absolute inset-x-[6%] top-[5%] z-10 h-[90%] overflow-hidden rounded-[3px] bg-white shadow-md" animate={open ? { y: '-60%' } : { y: 0 }} transition={{ duration: 1.1, ease, delay: open ? 0.9 : 0 }}>
        {card}
      </motion.div>
      <svg viewBox="0 0 300 200" preserveAspectRatio="none" className="absolute inset-0 z-20 h-full w-full" aria-hidden="true">
        <path d="M0 0 L150 112 L0 200 Z" fill={c.left} />
        <path d="M300 0 L150 112 L300 200 Z" fill={c.right} />
        <path d="M0 200 L150 98 L300 200 Z" fill={c.bottom} />
        <path d="M0 200 L150 98 L300 200" fill="none" stroke={c.line} strokeWidth=".6" />
      </svg>
      <motion.svg
        viewBox="0 0 300 120"
        preserveAspectRatio="none"
        className="absolute inset-x-0 top-0 h-[60%] w-full origin-top"
        style={{ zIndex: 30, transformStyle: 'preserve-3d' }}
        animate={open ? { rotateX: 180, zIndex: 5 } : { rotateX: 0, zIndex: 30 }}
        transition={{ rotateX: { duration: 0.9, ease, delay: 0.3 }, zIndex: { delay: 0.75, duration: 0 } }}
        aria-hidden="true"
      >
        <path d="M0 0 L300 0 L150 120 Z" fill={c.flap} />
        <path d="M0 0 L150 120 L300 0" fill="none" stroke={c.line} strokeWidth=".7" />
      </motion.svg>
      {seal && (
        <motion.button
          type="button"
          onClick={onSeal}
          aria-label={sealLabel}
          className="absolute left-1/2 top-[60%] z-40 h-[30%] -translate-x-1/2 -translate-y-1/2 rounded-full outline-none focus-visible:ring-2"
          style={{ aspectRatio: '1 / 1' }}
          whileHover={open ? {} : { scale: 1.07 }}
          animate={open ? { scale: [1, 1.18, 0.2], rotate: 30, opacity: [1, 1, 0] } : { scale: 1, opacity: 1 }}
          transition={{ duration: open ? 0.7 : 0.4 }}
        >
          {seal}
        </motion.button>
      )}
    </div>
  );
}
