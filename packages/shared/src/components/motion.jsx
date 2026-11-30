import { motion } from 'framer-motion';

/** Shared, theme-free motion primitives. Each invitation styles them through className. */

export const EASE = [0.22, 1, 0.36, 1];
export const EASE_INOUT = [0.76, 0, 0.24, 1];

/** Fades and lifts children into view once. */
export function Reveal({ children, delay = 0, y = 28, x = 0, className = '', amount = 0.3, duration = 1.1 }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y, x }}
      whileInView={{ opacity: 1, y: 0, x: 0 }}
      viewport={{ once: true, amount }}
      transition={{ duration, ease: EASE, delay }}
    >
      {children}
    </motion.div>
  );
}

/**
 * Wipe-in image reveal. The observed wrapper is never clipped
 * (IntersectionObserver ignores fully clipped elements); the inner layer is.
 */
export function ImageReveal({ children, className = '', from = 'bottom', delay = 0, zoom = 1.2 }) {
  const hidden = {
    bottom: 'inset(100% 0% 0% 0%)',
    top: 'inset(0% 0% 100% 0%)',
    left: 'inset(0% 100% 0% 0%)',
    right: 'inset(0% 0% 0% 100%)',
    center: 'inset(50% 50% 50% 50%)',
  }[from];
  return (
    <motion.div className={className} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.2 }}>
      <motion.div
        className="h-full w-full overflow-hidden"
        variants={{ hidden: { clipPath: hidden }, show: { clipPath: 'inset(0% 0% 0% 0%)' } }}
        transition={{ duration: 1.4, ease: EASE_INOUT, delay }}
      >
        <motion.div className="h-full w-full" variants={{ hidden: { scale: zoom }, show: { scale: 1 } }} transition={{ duration: 2, ease: EASE, delay }}>
          {children}
        </motion.div>
      </motion.div>
    </motion.div>
  );
}

/** Masked line of text that slides up into place. */
export function Line({ children, delay = 0, className = '', inView = true, animate }) {
  const trigger = inView
    ? { initial: 'hidden', whileInView: 'show', viewport: { once: true, amount: 0.8 } }
    : { initial: 'hidden', animate: animate ? 'show' : 'hidden' };
  return (
    <motion.span className={`block overflow-hidden pb-[0.16em] -mb-[0.1em] ${className}`} {...trigger}>
      <motion.span className="block" variants={{ hidden: { y: '105%' }, show: { y: '0%' } }} transition={{ duration: 1.2, ease: EASE_INOUT, delay }}>
        {children}
      </motion.span>
    </motion.span>
  );
}
