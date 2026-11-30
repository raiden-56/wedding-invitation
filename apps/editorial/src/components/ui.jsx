import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

export const ease = [0.22, 1, 0.36, 1];
export const easeEditorial = [0.76, 0, 0.24, 1];

export function Reveal({ children, delay = 0, y = 24, className = '', amount = 0.3 }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount }}
      transition={{ duration: 1.1, ease, delay }}
    >
      {children}
    </motion.div>
  );
}

/** Masked line that slides up into place, like type set on a page. */
export function Line({ children, delay = 0, className = '', inView = true, animate }) {
  const trigger = inView
    ? { initial: 'hidden', whileInView: 'show', viewport: { once: true, amount: 0.8 } }
    : { initial: 'hidden', animate: animate ? 'show' : 'hidden' };
  return (
    <motion.span className={`block overflow-hidden pb-[0.16em] -mb-[0.1em] ${className}`} {...trigger}>
      <motion.span
        className="block"
        variants={{ hidden: { y: '105%' }, show: { y: '0%' } }}
        transition={{ duration: 1.2, ease: easeEditorial, delay }}
      >
        {children}
      </motion.span>
    </motion.span>
  );
}

/** Hairline that draws itself across. */
export function Rule({ className = '', delay = 0, dark = false }) {
  return (
    <motion.div
      className={`h-px origin-left ${dark ? 'bg-ivory/30' : 'bg-ink/15'} ${className}`}
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true, amount: 1 }}
      transition={{ duration: 1.4, ease: easeEditorial, delay }}
    />
  );
}

/** Image that is uncovered by a wipe, observed from an unclipped wrapper. */
export function ImageReveal({ children, className = '', from = 'bottom', delay = 0 }) {
  const hidden = {
    bottom: 'inset(100% 0% 0% 0%)',
    left: 'inset(0% 100% 0% 0%)',
    right: 'inset(0% 0% 0% 100%)',
  }[from];
  return (
    <motion.div className={className} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.2 }}>
      <motion.div
        className="h-full w-full overflow-hidden"
        variants={{ hidden: { clipPath: hidden }, show: { clipPath: 'inset(0% 0% 0% 0%)' } }}
        transition={{ duration: 1.5, ease: easeEditorial, delay }}
      >
        <motion.div className="h-full w-full" variants={{ hidden: { scale: 1.2 }, show: { scale: 1 } }} transition={{ duration: 2, ease, delay }}>
          {children}
        </motion.div>
      </motion.div>
    </motion.div>
  );
}

export function SectionLabel({ no, title, dark = false }) {
  return (
    <div className={`flex items-center gap-4 ${dark ? 'text-ivory/70' : 'text-smoke'}`}>
      <span className="kicker">No. {no}</span>
      <Rule className="w-10 sm:w-16" dark={dark} />
      <span className="kicker">{title}</span>
    </div>
  );
}

/** Understated text action with an animated underline. */
export function TextAction({ href, onClick, icon: Icon = ArrowUpRight, children, dark = false, ...rest }) {
  const cls = `group inline-flex items-center gap-2 py-2 text-[11px] font-medium uppercase tracking-[0.24em] ${
    dark ? 'text-ivory' : 'text-ink'
  } focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-4`;
  const inner = (
    <>
      <span className="relative">
        {children}
        <span className={`absolute -bottom-1 left-0 h-px w-full ${dark ? 'bg-ivory/30' : 'bg-ink/20'}`} />
        <span className={`absolute -bottom-1 left-0 h-px w-full origin-left scale-x-0 transition-transform duration-700 ease-[var(--ease-editorial)] group-hover:scale-x-100 ${dark ? 'bg-ivory' : 'bg-ink'}`} />
      </span>
      <Icon size={14} strokeWidth={1.3} className="transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
    </>
  );
  return href ? (
    <a href={href} target="_blank" rel="noreferrer" className={cls} {...rest}>
      {inner}
    </a>
  ) : (
    <button type="button" onClick={onClick} className={cls} {...rest}>
      {inner}
    </button>
  );
}
