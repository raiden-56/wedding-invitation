import { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Star } from 'lucide-react';
import { EASE, Img, Lightbox, Reveal, dotDate, fullAddress, longDate, time } from '@wedding/shared';
import { mainEvent, wedding } from '../data/wedding.js';

export const toEvent = (e) => ({
  title: `${e.name} · ${wedding.bride.first} & ${wedding.groom.first}`,
  start: e.start,
  end: e.end,
  description: `${e.genre}. Dress: ${e.dress}.`,
  location: `${e.venue.area}, ${fullAddress(e.venue)}`,
});

export function Btn({ href, onClick, icon: Icon, children, variant = 'red', type = 'button', className = '', ...rest }) {
  const styles = {
    red: 'bg-chilli text-paper hover:bg-ink',
    mustard: 'bg-mustard text-ink hover:bg-paper',
    outline: 'border-2 border-ink text-ink hover:bg-ink hover:text-paper',
    light: 'border-2 border-paper text-paper hover:bg-paper hover:text-ink',
  };
  const cls = `inline-flex items-center justify-center gap-2 px-5 py-2.5 font-condensed text-lg tracking-[0.15em] transition duration-300 ${styles[variant]} ${className}`;
  const inner = (
    <>
      {Icon && <Icon size={16} strokeWidth={2} />}
      {children}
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

export function Heading({ kicker, title, hindi, light = false }) {
  return (
    <div className="text-center">
      <Reveal>
        <p className={`font-condensed text-xl tracking-[0.35em] ${light ? 'text-mustard' : 'text-chilli'}`}>{kicker}</p>
      </Reveal>
      <Reveal delay={0.1}>
        <h2 className={`mt-2 font-display text-5xl sm:text-7xl ${light ? 'poster-type' : 'poster-type-dark'}`}>{title}</h2>
      </Reveal>
      {hindi && (
        <Reveal delay={0.2}>
          <p className={`mt-3 font-hindi text-2xl ${light ? 'text-pink' : 'text-teal'}`}>{hindi}</p>
        </Reveal>
      )}
    </div>
  );
}

/** Hand-painted poster: duotone photo, 3D title, billing block. */
export function Hero({ ready }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '20%']);
  const { bride, groom, hero, hindiTagline, production, certificate, timeZone } = wedding;
  const pop = (d) => ({ initial: { opacity: 0, scale: 1.3, rotate: -3 }, animate: ready ? { opacity: 1, scale: 1, rotate: 0 } : {}, transition: { type: 'spring', stiffness: 120, damping: 12, delay: d } });

  return (
    <section id="top" ref={ref} className="grain relative min-h-[100svh] overflow-hidden bg-teal">
      <motion.div style={{ y }} className="absolute inset-0">
        <Img src={hero.photo} alt={hero.alt} priority className="h-full w-full object-cover object-[50%_25%] [filter:sepia(.35)_saturate(1.5)_contrast(1.1)]" />
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-b from-teal/70 via-chilli/30 to-ink/95 mix-blend-multiply" />
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-transparent" />
      {/* sunburst */}
      <div className="pointer-events-none absolute left-1/2 top-[30%] h-[140vmax] w-[140vmax] -translate-x-1/2 -translate-y-1/2 animate-[spin_80s_linear_infinite] bg-[repeating-conic-gradient(rgba(226,167,46,.10)_0_6deg,transparent_6deg_12deg)]" />

      <div className="relative flex min-h-[100svh] flex-col items-center justify-end px-5 pb-10 pt-24 text-center">
        <motion.p {...pop(0.2)} className="font-condensed text-xl tracking-[0.4em] text-mustard">
          {production} presents
        </motion.p>
        <motion.h1 {...pop(0.4)} className="poster-type mt-4 font-display text-[19vw] leading-[0.85] sm:text-8xl lg:text-[9rem]">
          {bride.first}
        </motion.h1>
        <motion.span {...pop(0.6)} className="my-1 rounded-full bg-mustard px-4 py-1 font-condensed text-2xl tracking-[0.3em] text-ink">
          WEDS
        </motion.span>
        <motion.h1 {...pop(0.8)} className="poster-type font-display text-[19vw] leading-[0.85] sm:text-8xl lg:text-[9rem]">
          {groom.first}
        </motion.h1>
        <motion.p {...pop(1)} className="mt-5 font-hindi text-3xl text-pink sm:text-4xl">
          {hindiTagline}
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={ready ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1, ease: EASE, delay: 1.3 }}
          className="mt-8 w-full max-w-3xl border-t-2 border-mustard/60 pt-4 text-paper"
        >
          <p className="font-condensed text-3xl tracking-[0.2em] text-mustard sm:text-4xl">
            Releasing {dotDate(mainEvent.start, timeZone, '.')} · {time(mainEvent.start, timeZone)}
          </p>
          <p className="mt-1 font-condensed text-lg tracking-[0.25em] text-paper/80">At {mainEvent.venue.name}, Mumbai · Only in theatres near your heart</p>
          <p className="mt-4 text-[10px] uppercase leading-relaxed tracking-[0.2em] text-paper/50">
            Starring {bride.full} · {groom.full} · with the families · Music by the Dhol Brothers · Choreography by the Cousins · Catering by Mummy-ji's recommendations · {certificate}
          </p>
        </motion.div>
      </div>
    </section>
  );
}

export function Cast() {
  const { cast, supporting } = wedding;
  return (
    <section id="cast" className="bg-paper px-5 py-24 sm:py-32">
      <Heading kicker="The star cast" title="Starring" hindi="मुख्य भूमिका में" />
      <div className="mx-auto mt-14 grid max-w-4xl gap-8 sm:grid-cols-2">
        {cast.map((c, i) => (
          <motion.figure
            key={c.name}
            initial={{ opacity: 0, rotate: i ? 6 : -6, y: 50 }}
            whileInView={{ opacity: 1, rotate: i ? 2 : -2, y: 0 }}
            whileHover={{ rotate: 0, scale: 1.03 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ type: 'spring', stiffness: 90, damping: 14 }}
            className="relative border-[10px] border-ink bg-ink shadow-[12px_12px_0_#e2a72e]"
          >
            <div className="aspect-[3/4] overflow-hidden">
              <Img src={c.photo} alt={c.name} sizes="(min-width: 640px) 40vw, 90vw" widths={[480, 768]} className="h-full w-full object-cover [filter:saturate(1.3)_contrast(1.05)]" />
            </div>
            <figcaption className="bg-ink px-2 pt-4 text-center text-paper">
              <p className="font-condensed tracking-[0.3em] text-mustard">{c.role}</p>
              <p className="font-display text-3xl">{c.name}</p>
              <p className="font-condensed text-lg tracking-[0.2em] text-pink">{c.as}</p>
            </figcaption>
          </motion.figure>
        ))}
      </div>
      <Reveal className="mx-auto mt-14 grid max-w-3xl gap-4 text-center sm:grid-cols-2">
        {supporting.map((s) => (
          <div key={s.as} className="border-2 border-ink/80 bg-poster px-4 py-3">
            <p className="font-condensed tracking-[0.25em] text-chilli">{s.as}</p>
            <p className="font-display text-xl">{s.name}</p>
          </div>
        ))}
      </Reveal>
    </section>
  );
}

/** The story as frames on a strip of film. */
export function Plot() {
  return (
    <section id="plot" className="bg-ink py-24 text-paper sm:py-32">
      <div className="px-5">
        <Heading kicker="The story so far" title="The Plot" hindi="कहानी" light />
      </div>
      <div className="mt-14 bg-ink">
        <div className="sprockets" />
        <div className="grid gap-1 bg-ink px-1 py-1 md:grid-cols-4">
          {wedding.plot.map((p, i) => (
            <motion.article
              key={p.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.8, ease: EASE, delay: i * 0.12 }}
              className="grain relative bg-[#2a211d]"
            >
              <div className="aspect-[4/3] overflow-hidden">
                <Img src={p.photo} alt={p.title} sizes="(min-width: 768px) 25vw, 100vw" widths={[480, 768]} className="h-full w-full object-cover [filter:sepia(.4)_contrast(1.1)] transition duration-700 hover:[filter:none]" />
              </div>
              <div className="p-5">
                <p className="font-condensed text-lg tracking-[0.3em] text-mustard">{p.scene}</p>
                <h3 className="font-display text-2xl">{p.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-paper/75">{p.text}</p>
              </div>
            </motion.article>
          ))}
        </div>
        <div className="sprockets" />
      </div>
    </section>
  );
}

export function Stills() {
  const [index, setIndex] = useState(null);
  const images = wedding.stills;
  return (
    <section id="stills" className="bg-poster px-5 py-24 sm:py-32">
      <Heading kicker="Behind the scenes" title="Stills" hindi="यादगार पल" />
      <div className="mx-auto mt-14 grid max-w-6xl grid-cols-2 gap-3 md:grid-cols-4">
        {images.map((img, i) => (
          <motion.button
            key={img.src}
            onClick={() => setIndex(i)}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: (i % 4) * 0.08 }}
            className={`group relative overflow-hidden bg-ink ${i === 0 || i === 5 ? 'md:col-span-2 md:row-span-2' : ''}`}
            aria-label={`Open still: ${img.caption}`}
          >
            <Img src={img.src} alt={img.caption} sizes="(min-width: 768px) 25vw, 50vw" widths={[400, 640, 960]} className="aspect-square h-full w-full object-cover transition duration-700 group-hover:scale-110 group-hover:rotate-1" />
            <span className="absolute inset-x-0 bottom-0 flex items-center gap-1 bg-chilli px-3 py-1.5 text-left font-condensed text-base tracking-[0.15em] text-paper sm:text-lg">
              <Star size={12} className="fill-mustard text-mustard" /> {img.caption}
            </span>
          </motion.button>
        ))}
      </div>
      <Lightbox images={images} index={index} onClose={() => setIndex(null)} onChange={setIndex} theme={{ backdrop: 'bg-ink/[.97] text-paper', caption: 'font-display text-3xl text-mustard', meta: 'text-pink' }} />
    </section>
  );
}

export { longDate };
