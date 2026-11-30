import { Reveal } from '@wedding/shared';
import { LeafDivider } from './Botanicals.jsx';

export function Heading({ eyebrow, title, script, light = false }) {
  return (
    <div className="text-center">
      <Reveal>
        <p className={`eyebrow ${light ? 'text-sage-light' : 'text-sage'}`}>{eyebrow}</p>
      </Reveal>
      <Reveal delay={0.1}>
        <h2 className={`mt-4 font-display text-4xl leading-tight sm:text-6xl ${light ? 'text-cream' : 'text-sage-deep'}`}>
          {title} {script && <span className="font-script text-5xl text-rose sm:text-7xl">{script}</span>}
        </h2>
      </Reveal>
      <Reveal delay={0.2}>
        <LeafDivider className={`mx-auto mt-5 w-44 ${light ? 'text-sage-light' : 'text-sage'}`} />
      </Reveal>
    </div>
  );
}

export function Btn({ href, onClick, icon: Icon, children, variant = 'solid', className = '', type = 'button', ...rest }) {
  const styles = {
    solid: 'bg-sage-deep text-cream hover:bg-moss',
    soft: 'bg-sage-light/60 text-sage-deep hover:bg-sage-light',
    outline: 'border border-sage-deep/30 text-sage-deep hover:border-sage-deep hover:bg-sage-deep hover:text-cream',
    blush: 'bg-rose text-cream hover:bg-[#b5776f]',
    light: 'border border-cream/50 text-cream hover:bg-cream hover:text-moss',
  };
  const cls = `inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-xs font-semibold uppercase tracking-[0.16em] transition-all duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose ${styles[variant]} ${className}`;
  const inner = (
    <>
      {Icon && <Icon size={15} strokeWidth={1.6} />}
      <span>{children}</span>
    </>
  );
  return href ? (
    <a href={href} target="_blank" rel="noreferrer" className={cls} {...rest}>
      {inner}
    </a>
  ) : (
    <button type={type} onClick={onClick} className={cls} {...rest}>
      {inner}
    </button>
  );
}
