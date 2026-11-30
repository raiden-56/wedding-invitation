import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, CalendarPlus, Check, Copy, Info, MapPin, Navigation, Palette } from 'lucide-react';
import {
  EASE,
  Floaters,
  ImageReveal,
  Img,
  Lightbox,
  Reveal,
  appleMapsDirections,
  burst,
  dashboardUrl,
  dayNum,
  downloadICS,
  fullAddress,
  googleMapsDirections,
  longDate,
  monthName,
  useCopyToClipboard,
  useCountdown,
  weekday,
} from '@wedding/shared';
import { themes } from '../config/themes.js';
import { Decor } from './Decor.jsx';

export function Btn({ href, onClick, icon: Icon, children, solid = false, ...rest }) {
  const cls = `inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-xs font-medium uppercase tracking-[0.18em] transition duration-300 ${
    solid ? 'bg-primary text-surface hover:opacity-90' : 'border border-primary/40 text-text hover:bg-soft'
  }`;
  const inner = (
    <>
      {Icon && <Icon size={15} />}
      {children}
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

export function Heading({ eyebrow, title, decor }) {
  return (
    <div className="text-center">
      <Reveal>
        <p className="eyebrow text-primary">{eyebrow}</p>
      </Reveal>
      <Reveal delay={0.1}>
        <h2 className="mt-3 font-display text-4xl sm:text-6xl">{title}</h2>
      </Reveal>
      <Reveal delay={0.2}>
        <Decor kind={decor === 'toran' ? 'floral' : decor} className="mx-auto mt-4 h-12 w-40" />
      </Reveal>
    </div>
  );
}

export function Hero({ ev, theme, tz, ready }) {
  const show = (d) => ({ initial: { opacity: 0, y: 26 }, animate: ready ? { opacity: 1, y: 0 } : {}, transition: { duration: 1.2, ease: EASE, delay: d } });
  return (
    <section id="top" className="relative h-[100svh] min-h-[600px] overflow-hidden">
      <motion.div className="absolute inset-0" initial={{ scale: 1.15 }} animate={ready ? { scale: 1 } : {}} transition={{ duration: 2.6, ease: EASE }}>
        <Img src={ev.hero} alt={ev.title} priority className="h-full w-full object-cover" />
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-t from-[color-mix(in_srgb,var(--c-text)_90%,transparent)] via-[color-mix(in_srgb,var(--c-text)_30%,transparent)] to-transparent" />
      {theme.decor === 'toran' && <Decor kind="toran" className="absolute inset-x-0 top-0 h-16 w-full" />}
      <Floaters kind={theme.floaters.kind} count={10} colors={theme.floaters.colors} size={[10, 24]} />
      <div className="relative flex h-full flex-col items-center justify-end px-6 pb-20 text-center text-surface">
        <motion.p {...show(0.3)} className="eyebrow text-accent">
          {ev.eventName}
        </motion.p>
        <motion.h1 {...show(0.45)} className="mt-4 font-display text-6xl leading-none sm:text-8xl">
          {ev.title}
        </motion.h1>
        <motion.p {...show(0.6)} className="mt-3 font-script text-4xl text-accent sm:text-5xl">
          {ev.hosts}
        </motion.p>
        <motion.p {...show(0.75)} className="mt-5 text-lg">
          {longDate(ev.start, tz)} · {ev.venue.name}
        </motion.p>
        <motion.p {...show(0.85)} className="mx-auto mt-3 max-w-md opacity-85">
          {ev.tagline}
        </motion.p>
      </div>
    </section>
  );
}

export function Invitation({ ev, theme, tz }) {
  return (
    <section id="invitation" className="px-5 py-24 sm:py-32">
      <Reveal className="relative mx-auto max-w-3xl rounded-[2rem] border border-primary/25 bg-surface px-6 py-14 text-center shadow-[0_30px_70px_-45px_rgba(0,0,0,.45)] sm:px-14">
        <Decor kind={theme.decor === 'toran' ? 'floral' : theme.decor} className="mx-auto h-14 w-44" />
        <p className="mx-auto mt-6 max-w-xl font-display text-xl leading-relaxed">{ev.message}</p>
        <div className="mt-8 grid gap-5 sm:grid-cols-2">
          {ev.families.map((f) => (
            <div key={f.label} className={ev.families.length === 1 ? 'sm:col-span-2' : ''}>
              <p className="eyebrow text-[10px] text-primary">{f.label}</p>
              <p className="mt-1 text-lg">{f.names}</p>
            </div>
          ))}
        </div>
        <p className="mt-8 font-script text-5xl text-primary">{ev.hosts}</p>
        <div className="mx-auto mt-8 grid max-w-xl gap-4 rounded-2xl bg-soft p-5 sm:grid-cols-3">
          <div>
            <p className="eyebrow text-[10px] text-primary">Date</p>
            <p className="font-display">{longDate(ev.start, tz)}</p>
          </div>
          <div>
            <p className="eyebrow text-[10px] text-primary">Time</p>
            <p className="font-display">{ev.timeLabel}</p>
          </div>
          <div>
            <p className="eyebrow text-[10px] text-primary">Venue</p>
            <p className="font-display">{ev.venue.name}</p>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

export function Story({ ev, theme }) {
  return (
    <section id="story" className="wash px-5 py-24 sm:py-32">
      <Heading eyebrow="Our story" title="How we got here" decor={theme.decor} />
      <div className="mx-auto mt-14 grid max-w-6xl gap-8 md:grid-cols-3">
        {ev.story.map((s, i) => (
          <motion.article
            key={s.title}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 1, ease: EASE, delay: i * 0.12 }}
            className="overflow-hidden rounded-[2rem] bg-surface shadow-lg"
          >
            <div className="aspect-[4/3] overflow-hidden">
              <Img src={s.photo} alt={s.title} sizes="(min-width: 768px) 33vw, 100vw" widths={[480, 768]} className="h-full w-full object-cover transition-transform duration-1000 hover:scale-105" />
            </div>
            <div className="p-6">
              <p className="font-script text-3xl text-primary">0{i + 1}</p>
              <h3 className="font-display text-2xl">{s.title}</h3>
              <p className="mt-2 text-muted">{s.text}</p>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}

export function Gallery({ ev, theme }) {
  const [index, setIndex] = useState(null);
  const images = ev.gallery.map((src, i) => ({ src, caption: `${ev.title} · ${i + 1}` }));
  return (
    <section id="gallery" className="px-5 py-24 sm:py-32">
      <Heading eyebrow="Moments" title="Gallery" decor={theme.decor} />
      <div className="mx-auto mt-14 grid max-w-6xl auto-rows-[170px] grid-cols-2 gap-4 sm:auto-rows-[230px] md:grid-cols-4">
        {images.map((m, i) => (
          <button key={m.src} onClick={() => setIndex(i)} className={`group relative overflow-hidden rounded-3xl ${i === 0 ? 'col-span-2 row-span-2' : ''} ${i === 3 ? 'md:col-span-2' : ''}`} aria-label={`Open photo ${i + 1}`}>
            <ImageReveal from="bottom" delay={(i % 4) * 0.08} className="absolute inset-0">
              <Img src={m.src} alt="" sizes="(min-width: 768px) 50vw, 100vw" widths={[480, 768, 1080]} className="h-full w-full object-cover transition-transform duration-1000 group-hover:scale-105" />
            </ImageReveal>
          </button>
        ))}
      </div>
      <Lightbox images={images} index={index} onClose={() => setIndex(null)} onChange={setIndex} theme={{ backdrop: 'bg-text/95 text-surface', caption: 'font-display text-xl text-surface', meta: 'text-accent' }} />
    </section>
  );
}

export function Details({ ev, tz }) {
  const [copied, copy] = useCopyToClipboard();
  const v = ev.venue;
  const ics = { title: `${ev.eventName} · ${ev.hosts}`, start: ev.start, end: ev.end, description: `${ev.timeLabel}. ${ev.instructions}`, location: `${v.area}, ${fullAddress(v)}` };
  return (
    <section id="details" className="wash px-5 py-24 sm:py-32">
      <Reveal className="mx-auto grid max-w-5xl overflow-hidden rounded-[2rem] bg-surface shadow-[0_30px_70px_-45px_rgba(0,0,0,.45)] md:grid-cols-[1fr_1.5fr]">
        <div className="flex flex-col items-center justify-center bg-primary p-10 text-center text-surface">
          <p className="eyebrow">{weekday(ev.start, tz)}</p>
          <p className="font-display text-8xl leading-none">{dayNum(ev.start, tz)}</p>
          <p className="font-script text-4xl text-accent">{monthName(ev.start, tz)}</p>
          <p className="mt-4 text-sm opacity-90">{ev.timeLabel}</p>
        </div>
        <div className="p-8 sm:p-10">
          <p className="eyebrow text-primary">Event details</p>
          <h3 className="mt-2 font-display text-3xl">{v.name}</h3>
          <p className="text-muted">{v.area}</p>
          <p className="mt-4 flex gap-2">
            <MapPin size={18} className="mt-0.5 shrink-0 text-primary" /> {v.address}
          </p>
          <p className="mt-4 flex gap-2 rounded-xl bg-soft p-3 text-sm">
            <Info size={16} className="mt-0.5 shrink-0 text-primary" /> {ev.instructions}
          </p>
          <div className="mt-6 flex flex-wrap gap-2">
            <Btn solid href={googleMapsDirections(v)} icon={Navigation}>
              Google Maps
            </Btn>
            <Btn href={appleMapsDirections(v)} icon={MapPin}>
              Apple Maps
            </Btn>
            <Btn onClick={() => downloadICS(ics, `${ev.eventName.toLowerCase().replace(/[^a-z]+/g, '-')}.ics`)} icon={CalendarPlus}>
              Calendar
            </Btn>
            <Btn onClick={() => copy(fullAddress(v))} icon={copied ? Check : Copy} aria-live="polite">
              {copied ? 'Copied' : 'Copy address'}
            </Btn>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

export function Countdown({ ev, theme }) {
  const t = useCountdown(ev.start);
  return (
    <section className="px-5 py-20 text-center">
      <Reveal>
        <p className="font-script text-5xl text-primary">{t.done ? 'The celebration is here!' : 'Counting down'}</p>
      </Reveal>
      {t.done ? (
        <motion.div onViewportEnter={() => burst([theme.colors.primary, theme.colors.accent])} className="mt-6 font-display text-3xl">
          Join us — it’s today! 🎉
        </motion.div>
      ) : (
        <div className="mx-auto mt-10 grid max-w-3xl grid-cols-2 gap-4 sm:grid-cols-4">
          {[
            [t.days, 'Days'],
            [t.hours, 'Hours'],
            [t.minutes, 'Minutes'],
            [t.seconds, 'Seconds'],
          ].map(([v, l]) => (
            <div key={l} className="rounded-3xl border border-primary/20 bg-surface py-7 shadow-sm">
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.p key={v} initial={{ y: 14, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: -14, opacity: 0 }} className="font-display text-5xl tabular-nums text-primary">
                  {String(v).padStart(2, '0')}
                </motion.p>
              </AnimatePresence>
              <p className="eyebrow mt-1 text-[10px] text-muted">{l}</p>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}

export function Blessings({ ev, theme }) {
  return (
    <section id="blessings" className="relative overflow-hidden bg-soft px-5 py-28 text-center">
      <Floaters kind={theme.floaters.kind} count={10} colors={theme.floaters.colors} size={[10, 20]} />
      <Reveal className="relative mx-auto max-w-3xl">
        <Decor kind={theme.decor === 'toran' ? 'floral' : theme.decor} className="mx-auto h-14 w-44" />
        <p className="mt-6 font-display text-3xl leading-relaxed sm:text-5xl">{ev.blessing}</p>
      </Reveal>
    </section>
  );
}

export function Final({ ev, tz }) {
  return (
    <>
      <section className="relative h-[80svh] min-h-[520px] overflow-hidden">
        <Img src={ev.gallery[0]} alt="" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-[color-mix(in_srgb,var(--c-text)_65%,transparent)]" />
        <div className="relative flex h-full flex-col items-center justify-center px-6 text-center text-surface">
          <Reveal>
            <h2 className="font-display text-5xl sm:text-6xl">{ev.closing}</h2>
            <p className="mt-4 font-script text-5xl text-accent">{ev.hosts}</p>
            <p className="eyebrow mt-3">{longDate(ev.start, tz)}</p>
            <p className="mx-auto mt-6 max-w-md opacity-85">Thank you for being part of our story.</p>
          </Reveal>
        </div>
      </section>
      <footer className="bg-bg px-6 py-8 text-center text-xs uppercase tracking-[0.2em] text-muted">
        <a href={dashboardUrl()} className="inline-flex items-center gap-2 hover:text-primary">
          <ArrowLeft size={13} /> The Invitation Atelier
        </a>
      </footer>
    </>
  );
}

/** Floating occasion picker (preview mode). Updates ?occasion= so links are shareable. */
export function ThemeSwitcher({ active, onChange }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="fixed bottom-5 left-5 z-[60]">
      <AnimatePresence>
        {open && (
          <motion.ul initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 10 }} className="mb-3 w-52 overflow-hidden rounded-2xl bg-surface p-2 shadow-2xl ring-1 ring-text/10">
            {Object.entries(themes).map(([id, t]) => (
              <li key={id}>
                <button
                  onClick={() => {
                    onChange(id);
                    setOpen(false);
                  }}
                  className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm transition ${active === id ? 'bg-soft font-medium' : 'hover:bg-soft/60'}`}
                >
                  <span className="flex">
                    {[t.colors.primary, t.colors.accent].map((c) => (
                      <span key={c} className="-ml-1 h-4 w-4 rounded-full ring-2 ring-surface first:ml-0" style={{ background: c }} />
                    ))}
                  </span>
                  {t.label}
                </button>
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
      <button onClick={() => setOpen((o) => !o)} className="flex items-center gap-2 rounded-full bg-text px-4 py-3 text-xs font-medium uppercase tracking-[0.18em] text-surface shadow-lg" aria-expanded={open}>
        <Palette size={15} /> Occasion: {themes[active].label}
      </button>
    </div>
  );
}
