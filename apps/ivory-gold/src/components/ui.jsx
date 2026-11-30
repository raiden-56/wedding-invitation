import { motion } from 'framer-motion';
import { Divider } from './Ornaments.jsx';

export const ease = [0.22, 1, 0.36, 1];

/** Fades + lifts children into view once. */
export function Reveal({ children, delay = 0, y = 28, className = '', amount = 0.3, as = 'div' }) {
  const M = motion[as];
  return (
    <M
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount }}
      transition={{ duration: 1.1, ease, delay }}
    >
      {children}
    </M>
  );
}

/** Curtain-wipe image reveal: the frame opens upward while the photo settles from a gentle zoom. */
// The observed wrapper is never clipped (IntersectionObserver ignores fully clipped elements).
export function ImageReveal({ children, className = '', delay = 0 }) {
  return (
    <motion.div className={className} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.2 }}>
      <motion.div
        className="h-full w-full overflow-hidden"
        variants={{ hidden: { clipPath: 'inset(100% 0% 0% 0%)' }, show: { clipPath: 'inset(0% 0% 0% 0%)' } }}
        transition={{ duration: 1.4, ease, delay }}
      >
        <motion.div
          className="h-full w-full"
          variants={{ hidden: { scale: 1.25 }, show: { scale: 1 } }}
          transition={{ duration: 1.8, ease, delay }}
        >
          {children}
        </motion.div>
      </motion.div>
    </motion.div>
  );
}

export function SectionHeading({ eyebrow, title, accent, align = 'center', light = false }) {
  return (
    <div className={align === 'center' ? 'text-center' : ''}>
      <Reveal>
        <p className={`eyebrow ${light ? 'text-beige' : 'text-gold'}`}>{eyebrow}</p>
      </Reveal>
      <Reveal delay={0.1}>
        <h2 className={`mt-4 font-serif text-[2.6rem] font-light leading-[1.02] sm:text-6xl ${light ? 'text-ivory' : 'text-ink'}`}>
          {title} {accent && <em className="font-normal text-gold">{accent}</em>}
        </h2>
      </Reveal>
      <Reveal delay={0.2}>
        <Divider className={`mt-6 ${align === 'center' ? 'mx-auto' : ''} ${light ? 'text-champagne' : 'text-gold'}`} width={180} />
      </Reveal>
    </div>
  );
}

/** Button or link styled as a refined pill. */
export function Action({ href, onClick, icon: Icon, children, variant = 'outline', className = '', ...rest }) {
  const base =
    'group inline-flex items-center justify-center gap-2.5 rounded-full px-6 py-3.5 text-[11px] font-medium uppercase tracking-[0.22em] transition-all duration-500 ease-[var(--ease-luxe)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold';
  const styles = {
    solid: 'bg-umber text-ivory hover:bg-ink shadow-[0_10px_30px_-12px_rgba(91,70,54,.6)]',
    outline: 'border border-gold/50 text-umber hover:border-gold hover:bg-gold hover:text-ivory',
    light: 'border border-ivory/40 text-ivory hover:bg-ivory hover:text-ink',
  };
  const content = (
    <>
      {Icon && <Icon size={15} strokeWidth={1.4} className="transition-transform duration-500 group-hover:scale-110" />}
      <span>{children}</span>
    </>
  );
  const cls = `${base} ${styles[variant]} ${className}`;
  return href ? (
    <a href={href} target="_blank" rel="noreferrer" className={cls} {...rest}>
      {content}
    </a>
  ) : (
    <button type="button" onClick={onClick} className={cls} {...rest}>
      {content}
    </button>
  );
}
