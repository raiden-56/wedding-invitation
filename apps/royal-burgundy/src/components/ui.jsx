import { motion } from 'framer-motion';
import { GoldDivider } from './Ornaments.jsx';

export const ease = [0.22, 1, 0.36, 1];

export function Reveal({ children, delay = 0, y = 30, className = '', amount = 0.3 }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount }}
      transition={{ duration: 1.2, ease, delay }}
    >
      {children}
    </motion.div>
  );
}

/** Splits text into letters that rise and sharpen one after another. */
export function Letters({ text, className = '', delay = 0, stagger = 0.06, animate = true, inView = false }) {
  const variants = {
    hidden: { y: '110%', opacity: 0, filter: 'blur(10px)' },
    show: (i) => ({ y: '0%', opacity: 1, filter: 'blur(0px)', transition: { duration: 1.1, ease, delay: delay + i * stagger } }),
  };
  const trigger = inView
    ? { initial: 'hidden', whileInView: 'show', viewport: { once: true, amount: 0.6 } }
    : { initial: 'hidden', animate: animate ? 'show' : 'hidden' };
  let n = 0;
  const words = text.split(' ');
  return (
    <motion.span className={`inline ${className}`} aria-label={text} {...trigger}>
      {words.map((word, wi) => (
        <span key={wi}>
          <span className="-mx-[0.12em] inline-block overflow-hidden whitespace-nowrap px-[0.12em] pb-[0.12em] align-bottom" aria-hidden="true">
            {[...word].map((ch) => {
              const idx = n++;
              return (
                <motion.span key={idx} custom={idx} variants={variants} className="inline-block">
                  {ch}
                </motion.span>
              );
            })}
          </span>
          {wi < words.length - 1 && ' '}
        </span>
      ))}
    </motion.span>
  );
}

export function Heading({ eyebrow, title, light = true, className = '' }) {
  return (
    <div className={`text-center ${className}`}>
      <Reveal>
        <p className={`label ${light ? 'text-gold' : 'text-wine-700'}`}>{eyebrow}</p>
      </Reveal>
      <h2 className={`mt-5 font-display text-4xl leading-tight sm:text-6xl ${light ? 'text-ivory' : 'text-wine-900'}`}>
        <Letters text={title} inView stagger={0.035} />
      </h2>
      <Reveal delay={0.3}>
        <GoldDivider className={`mx-auto mt-6 ${light ? 'text-gold' : 'text-gold-deep'}`} width={220} />
      </Reveal>
    </div>
  );
}

export function Action({ href, onClick, icon: Icon, children, variant = 'gold', className = '', ...rest }) {
  const base =
    'group relative inline-flex items-center justify-center gap-2.5 overflow-hidden px-6 py-3.5 font-display text-[11px] uppercase tracking-[0.22em] transition-all duration-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold';
  const styles = {
    gold: 'bg-gradient-to-r from-gold-deep via-gold to-gold-deep text-wine-950 shadow-[0_12px_30px_-12px_rgba(212,175,106,.7)] hover:brightness-110',
    outline: 'border border-gold/50 text-gold hover:border-gold hover:bg-gold/10',
    wine: 'border border-wine-700/40 text-wine-800 hover:bg-wine-800 hover:text-ivory',
  };
  const inner = (
    <>
      {Icon && <Icon size={15} strokeWidth={1.4} />}
      <span>{children}</span>
      <span className="pointer-events-none absolute inset-y-0 -left-1/2 w-1/3 -skew-x-12 bg-white/25 opacity-0 transition-all duration-700 group-hover:left-[120%] group-hover:opacity-100" />
    </>
  );
  const cls = `${base} ${styles[variant]} ${className}`;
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
