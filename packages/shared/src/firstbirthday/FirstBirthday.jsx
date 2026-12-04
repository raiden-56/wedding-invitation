import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, CalendarPlus, Check, Copy, Mail, MapPin, MessageCircle, Minus, Navigation, Plus, Shirt, Sparkles } from 'lucide-react';
import { useCopyToClipboard, useCountdown, useLockBodyScroll } from '../hooks/index.js';
import { downloadICS, googleCalendarUrl } from '../utils/calendar.js';
import { appleMapsDirections, fullAddress, googleMapsDirections } from '../utils/maps.js';
import { dayNum, longDate, monthName, timeRange, weekday } from '../utils/format.js';
import { initSmoothScroll } from '../utils/scroll.js';
import { mailtoUrl, rsvpMessage, whatsappUrl } from '../utils/rsvp.js';
import { dashboardUrl } from '../sites.js';
import { Img } from '../components/Img.jsx';
import { Lightbox } from '../components/Lightbox.jsx';
import { SiteNav } from '../components/SiteNav.jsx';
import { EASE, ImageReveal, Reveal } from '../components/motion.jsx';
import { MusicControl, useBackgroundMusic } from '../celebration/music.jsx';
import { Floaters, burst } from '../celebration/effects.jsx';
import { Cake } from '../celebration/props.jsx';

/**
 * First-birthday kit. Every section is styled with semantic colour tokens that each app defines in its
 * own @theme (bg, surface, soft, primary, accent, ink, muted) and fonts (display, script, sans), so one set
 * of sections takes on four very different looks. Each app supplies its own Intro, Hero and decorative art.
 */

export function FBButton({ href, onClick, icon: Icon, children, variant = 'solid', type = 'button', className = '', ...rest }) {
  const styles = {
    solid: 'bg-primary text-surface hover:brightness-110 shadow-[0_10px_24px_-12px_var(--color-primary)]',
    soft: 'bg-surface text-ink ring-1 ring-ink/10 hover:bg-soft',
    accent: 'bg-accent text-ink hover:brightness-105',
  };
  const cls = `inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-xs font-bold uppercase tracking-[0.14em] transition duration-300 ${styles[variant]} ${className}`;
  const inner = (
    <>
      {Icon && <Icon size={15} strokeWidth={2} />}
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

export function FBHeading({ eyebrow, title, Divider }) {
  return (
    <div className="text-center">
      <Reveal>
        <p className="text-[11px] font-bold uppercase tracking-[0.3em] text-primary">{eyebrow}</p>
      </Reveal>
      <Reveal delay={0.1}>
        <h2 className="mt-3 font-display text-4xl text-ink sm:text-6xl">{title}</h2>
      </Reveal>
      {Divider && (
        <Reveal delay={0.2} className="mt-4 flex justify-center">
          <Divider />
        </Reveal>
      )}
    </div>
  );
}

function Invitation({ d, Divider }) {
  return (
    <section id="invitation" className="px-5 py-24 sm:py-32">
      <Reveal className="relative mx-auto max-w-3xl rounded-[2.5rem] bg-surface px-6 py-14 text-center shadow-[0_30px_70px_-40px_rgba(0,0,0,.35)] ring-1 ring-ink/5 sm:px-14">
        {Divider && (
          <div className="flex justify-center">
            <Divider />
          </div>
        )}
        <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-ink/80">{d.invitation.text}</p>
        <p className="mt-6 font-script text-5xl text-primary sm:text-6xl">{d.baby.name}</p>
        <p className="mt-2 text-muted">is turning one!</p>
        <div className="mx-auto mt-8 grid max-w-xl gap-4 rounded-3xl bg-soft p-5 sm:grid-cols-3">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-primary">Date</p>
            <p className="font-display text-lg">{longDate(d.party.start, d.timeZone)}</p>
          </div>
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-primary">Time</p>
            <p className="font-display text-lg">{timeRange(d.party.start, d.party.end, d.timeZone)}</p>
          </div>
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.25em] text-primary">Venue</p>
            <p className="font-display text-lg">{d.party.venue.name}</p>
          </div>
        </div>
        <p className="mt-6 text-sm text-muted">With love, {d.invitation.hosts}</p>
      </Reveal>
    </section>
  );
}

/** Twelve months, twelve milestones. */
function Milestones({ d, Divider, frame = 'rounded-full' }) {
  const [index, setIndex] = useState(null);
  const images = d.milestones.map((m) => ({ src: m.photo, caption: `Month ${m.month} · ${m.text}` }));
  return (
    <section id="milestones" className="px-5 py-24 sm:py-32">
      <FBHeading eyebrow="Month by month" title="My First Year" Divider={Divider} />
      <div className="mx-auto mt-14 grid max-w-6xl grid-cols-2 gap-x-5 gap-y-10 sm:grid-cols-3 lg:grid-cols-4">
        {d.milestones.map((m, i) => (
          <motion.button
            key={m.month}
            onClick={() => setIndex(i)}
            initial={{ opacity: 0, y: 30, scale: 0.9 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            whileHover={{ y: -6, rotate: i % 2 ? 2 : -2 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ type: 'spring', stiffness: 140, damping: 16, delay: (i % 4) * 0.06 }}
            className="group flex flex-col items-center text-center"
            aria-label={`Month ${m.month}: ${m.text}`}
          >
            <div className="relative">
              <div className={`h-32 w-32 overflow-hidden ${frame} border-[6px] border-surface shadow-lg sm:h-40 sm:w-40`}>
                <Img src={m.photo} alt={m.text} sizes="160px" widths={[240, 400]} className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110" />
              </div>
              <span className="absolute -right-1 -top-1 grid h-12 w-12 place-items-center rounded-full bg-primary font-display text-xl text-surface shadow-md">{m.month}</span>
            </div>
            <p className="mt-3 text-[10px] font-bold uppercase tracking-[0.25em] text-primary">{m.month === 1 ? 'Month 1' : `Month ${m.month}`}</p>
            <p className="mt-1 max-w-[12rem] text-sm text-ink/80">{m.text}</p>
          </motion.button>
        ))}
      </div>
      <Lightbox images={images} index={index} onClose={() => setIndex(null)} onChange={setIndex} theme={{ backdrop: 'bg-ink/95 text-surface', caption: 'font-display text-2xl text-surface', meta: 'text-accent' }} />
    </section>
  );
}

function AllAboutMe({ d, Divider }) {
  return (
    <section id="about" className="bg-soft px-5 py-24 sm:py-32">
      <FBHeading eyebrow="All about me" title={`Meet ${d.baby.name}`} Divider={Divider} />
      <div className="mx-auto mt-14 grid max-w-6xl items-center gap-12 md:grid-cols-[1fr_1.2fr]">
        <ImageReveal from="bottom" className="mx-auto aspect-[4/5] w-full max-w-sm overflow-hidden rounded-[3rem] border-8 border-surface shadow-xl">
          <Img src={d.baby.photo} alt={d.baby.name} sizes="(min-width: 768px) 35vw, 90vw" className="h-full w-full object-cover" />
        </ImageReveal>
        <div className="grid grid-cols-2 gap-3 sm:gap-4">
          {d.facts.map((f, i) => (
            <motion.div
              key={f.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.6, ease: EASE, delay: i * 0.06 }}
              className="rounded-3xl bg-surface p-4 shadow-sm sm:p-5"
            >
              <p className="text-2xl">{f.emoji}</p>
              <p className="mt-2 text-[10px] font-bold uppercase tracking-[0.2em] text-primary">{f.label}</p>
              <p className="mt-1 font-display text-lg leading-snug text-ink">{f.value}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Gallery({ d, Divider }) {
  const [index, setIndex] = useState(null);
  return (
    <section id="gallery" className="px-5 py-24 sm:py-32">
      <FBHeading eyebrow="Little moments" title="Photo Album" Divider={Divider} />
      <div className="mx-auto mt-14 grid max-w-6xl auto-rows-[150px] grid-cols-2 gap-3 sm:auto-rows-[210px] md:grid-cols-4 md:gap-4">
        {d.gallery.map((g, i) => (
          <button
            key={g.src}
            onClick={() => setIndex(i)}
            className={`group relative overflow-hidden rounded-[1.75rem] ${i === 0 ? 'col-span-2 row-span-2' : ''} ${i === 5 ? 'md:col-span-2' : ''}`}
            aria-label={`Open photo: ${g.caption}`}
          >
            <ImageReveal from={i % 2 ? 'right' : 'left'} delay={(i % 4) * 0.07} className="absolute inset-0">
              <Img src={g.src} alt={g.caption} sizes="(min-width: 768px) 40vw, 50vw" widths={[400, 640, 960, 1280]} className="h-full w-full object-cover transition-transform duration-1000 group-hover:scale-105" />
            </ImageReveal>
            <span className="absolute inset-x-2 bottom-2 rounded-full bg-surface/90 px-3 py-1.5 text-left text-xs font-semibold text-ink opacity-0 transition-opacity duration-500 group-hover:opacity-100">
              {g.caption}
            </span>
          </button>
        ))}
      </div>
      <Lightbox images={d.gallery} index={index} onClose={() => setIndex(null)} onChange={setIndex} theme={{ backdrop: 'bg-ink/95 text-surface', caption: 'font-display text-2xl text-surface', meta: 'text-accent' }} />
    </section>
  );
}

function CakeSmash({ d, art }) {
  const [lit, setLit] = useState(true);
  return (
    <section id="cake" className="relative overflow-hidden bg-soft px-5 py-24 text-center sm:py-32">
      <Floaters kind={art.floaters.kind} count={8} colors={art.floaters.colors} size={[14, 28]} />
      <div className="relative">
        <FBHeading eyebrow="The cake smash" title="One Candle, Big Wishes" Divider={art.Divider} />
        <Reveal className="mx-auto mt-8 w-full max-w-sm">
          <Cake lit={lit} candles={1} theme={art.cake} className="w-full" />
        </Reveal>
        {lit ? (
          <motion.button
            onClick={() => {
              setLit(false);
              setTimeout(() => burst(art.confetti), 450);
            }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="mx-auto mt-6 flex items-center gap-2 rounded-full bg-primary px-8 py-4 text-sm font-bold uppercase tracking-[0.18em] text-surface shadow-lg"
          >
            <Sparkles size={16} /> Help {d.baby.name} blow the candle
          </motion.button>
        ) : (
          <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
            <p className="mt-6 font-script text-5xl text-primary sm:text-6xl">{d.wish}</p>
            <button onClick={() => setLit(true)} className="mt-3 text-sm font-semibold text-muted underline underline-offset-4">
              Light it again
            </button>
          </motion.div>
        )}
      </div>
    </section>
  );
}

function Party({ d, Divider }) {
  const p = d.party;
  const v = p.venue;
  const [copied, copy] = useCopyToClipboard();
  const ics = { title: `${d.baby.name}'s 1st Birthday`, start: p.start, end: p.end, description: `${p.note} Theme: ${p.dress}.`, location: `${v.area}, ${fullAddress(v)}` };
  return (
    <section id="party" className="px-5 py-24 sm:py-32">
      <FBHeading eyebrow="Party details" title={p.name} Divider={Divider} />
      <Reveal className="mx-auto mt-14 grid max-w-5xl overflow-hidden rounded-[2.5rem] bg-surface shadow-[0_30px_70px_-40px_rgba(0,0,0,.35)] ring-1 ring-ink/5 md:grid-cols-[1fr_1.5fr]">
        <div className="flex flex-col items-center justify-center bg-primary p-10 text-center text-surface">
          <p className="text-xs font-bold uppercase tracking-[0.3em]">{weekday(p.start, d.timeZone)}</p>
          <p className="font-display text-8xl leading-none">{dayNum(p.start, d.timeZone)}</p>
          <p className="font-script text-4xl">{monthName(p.start, d.timeZone)}</p>
          <p className="mt-4 text-sm font-semibold">{timeRange(p.start, p.end, d.timeZone)}</p>
        </div>
        <div className="p-8 sm:p-10">
          <h3 className="font-display text-3xl text-ink">{v.name}</h3>
          <p className="text-muted">{v.area}</p>
          <p className="mt-4 flex gap-2 text-ink/80">
            <MapPin size={18} className="mt-0.5 shrink-0 text-primary" /> {v.address}
          </p>
          <p className="mt-3 flex gap-2 text-ink/80">
            <Shirt size={18} className="mt-0.5 shrink-0 text-primary" /> {p.dress}
          </p>
          <p className="mt-4 rounded-2xl bg-soft p-3 text-sm text-ink/80">{p.note}</p>
          <div className="mt-6 flex flex-wrap gap-2">
            <FBButton href={googleMapsDirections(v)} icon={Navigation}>
              Google Maps
            </FBButton>
            <FBButton href={appleMapsDirections(v)} icon={MapPin} variant="soft">
              Apple Maps
            </FBButton>
            <FBButton onClick={() => downloadICS(ics, `${d.baby.name.toLowerCase()}-first-birthday.ics`)} icon={CalendarPlus} variant="soft">
              Add to calendar
            </FBButton>
            <FBButton onClick={() => copy(fullAddress(v))} icon={copied ? Check : Copy} variant="soft" aria-live="polite">
              {copied ? 'Copied' : 'Copy address'}
            </FBButton>
          </div>
          <a href={googleCalendarUrl(ics)} target="_blank" rel="noreferrer" className="mt-3 inline-block text-xs text-muted underline underline-offset-4">
            or add to Google Calendar
          </a>
        </div>
      </Reveal>
    </section>
  );
}

function Countdown({ d, art }) {
  const t = useCountdown(d.party.start);
  return (
    <section className="px-5 py-20 text-center">
      <Reveal>
        <p className="font-script text-5xl text-primary">{t.done ? 'It’s party time!' : 'Party starts in'}</p>
      </Reveal>
      {t.done ? (
        <motion.p onViewportEnter={() => burst(art.confetti)} className="mt-6 font-display text-3xl">
          Come celebrate {d.baby.name}! 🎉
        </motion.p>
      ) : (
        <div className="mx-auto mt-10 grid max-w-3xl grid-cols-2 gap-4 sm:grid-cols-4">
          {[
            [t.days, 'Days'],
            [t.hours, 'Hours'],
            [t.minutes, 'Minutes'],
            [t.seconds, 'Seconds'],
          ].map(([v, l], i) => (
            <motion.div key={l} animate={{ y: [0, -6, 0] }} transition={{ duration: 2.4, repeat: Infinity, delay: i * 0.2 }} className="rounded-[2rem] bg-surface py-7 shadow-md ring-1 ring-ink/5">
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.p key={v} initial={{ scale: 0.5, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 1.4, opacity: 0 }} className="font-display text-5xl tabular-nums text-primary">
                  {String(v).padStart(2, '0')}
                </motion.p>
              </AnimatePresence>
              <p className="mt-1 text-[10px] font-bold uppercase tracking-[0.25em] text-muted">{l}</p>
            </motion.div>
          ))}
        </div>
      )}
    </section>
  );
}

function Rsvp({ d, Divider }) {
  const r = d.rsvp;
  const [name, setName] = useState('');
  const [attending, setAttending] = useState(true);
  const [guests, setGuests] = useState(2);
  const [kids, setKids] = useState(1);
  const [note, setNote] = useState('');
  const [error, setError] = useState('');
  const msg = () =>
    rsvpMessage({ couple: `${d.baby.name}'s 1st Birthday`, name: name.trim(), attending, guests: `${guests} adults, ${kids} kids`, note: note.trim() });
  const ok = () => {
    if (!name.trim()) {
      setError(`Please add your name so ${d.baby.name} knows who’s coming!`);
      return false;
    }
    setError('');
    return true;
  };
  const Stepper = ({ label, value, set, min = 0 }) => (
    <div className="flex items-center justify-between">
      <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-primary">{label}</span>
      <div className="flex items-center gap-3">
        <button type="button" aria-label={`Fewer ${label.toLowerCase()}`} onClick={() => set(Math.max(min, value - 1))} className="grid h-9 w-9 place-items-center rounded-full bg-soft text-ink">
          <Minus size={14} />
        </button>
        <span className="w-6 text-center font-display text-2xl">{value}</span>
        <button type="button" aria-label={`More ${label.toLowerCase()}`} onClick={() => set(Math.min(10, value + 1))} className="grid h-9 w-9 place-items-center rounded-full bg-soft text-ink">
          <Plus size={14} />
        </button>
      </div>
    </div>
  );
  return (
    <section id="rsvp" className="bg-soft px-5 py-24 sm:py-32">
      <FBHeading eyebrow={`Kindly reply by ${r.deadline}`} title="Will You Come?" Divider={Divider} />
      <Reveal className="mx-auto mt-12 max-w-xl rounded-[2.5rem] bg-surface p-6 shadow-xl sm:p-10">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (ok()) window.open(whatsappUrl(r.whatsapp, msg()), '_blank', 'noopener');
          }}
          className="space-y-6"
        >
          <label className="block">
            <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-primary">Your name</span>
            <input value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. The Mehta family" className="mt-2 w-full rounded-2xl border border-ink/15 bg-bg px-4 py-3 outline-none focus:border-primary focus:ring-2 focus:ring-soft" />
            {error && <span className="mt-2 block text-sm font-semibold text-primary">{error}</span>}
          </label>
          <div className="grid grid-cols-2 gap-2">
            {[true, false].map((v) => (
              <button key={String(v)} type="button" onClick={() => setAttending(v)} className={`rounded-2xl px-4 py-3 text-sm font-bold transition ${attending === v ? 'bg-primary text-surface' : 'bg-soft text-ink'}`}>
                {v ? 'Yes, we’ll be there!' : 'Sorry, can’t make it'}
              </button>
            ))}
          </div>
          {attending && (
            <div className="space-y-4">
              <Stepper label="Adults" value={guests} set={setGuests} min={1} />
              <Stepper label="Kids" value={kids} set={setKids} />
            </div>
          )}
          <label className="block">
            <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-primary">A wish for {d.baby.name} (optional)</span>
            <textarea value={note} onChange={(e) => setNote(e.target.value)} rows={3} className="mt-2 w-full resize-none rounded-2xl border border-ink/15 bg-bg px-4 py-3 outline-none focus:border-primary" />
          </label>
          <div className="flex flex-col gap-2 sm:flex-row">
            <FBButton type="submit" icon={MessageCircle} className="flex-1">
              Reply on WhatsApp
            </FBButton>
            <FBButton variant="soft" icon={Mail} className="flex-1" onClick={() => ok() && (window.location.href = mailtoUrl(r.email, `RSVP — ${d.baby.name}'s 1st Birthday`, msg()))}>
              Email
            </FBButton>
          </div>
        </form>
      </Reveal>
    </section>
  );
}

function Finale({ d, art }) {
  return (
    <>
      <section className="relative h-[90svh] min-h-[560px] overflow-hidden">
        <Img src={d.finale.photo} alt={d.baby.name} className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/30 to-transparent" />
        <Floaters kind={art.floaters.kind} count={10} colors={art.floaters.colors} size={[16, 32]} />
        <motion.div className="relative flex h-full flex-col items-center justify-end px-6 pb-20 text-center text-surface" onViewportEnter={() => burst(art.confetti)} viewport={{ once: true, amount: 0.6 }}>
          <Reveal>
            <p className="text-xs font-bold uppercase tracking-[0.35em] text-accent">{d.finale.eyebrow}</p>
            <h2 className="mt-4 font-display text-5xl sm:text-7xl">{d.finale.title}</h2>
            <p className="mx-auto mt-4 max-w-md text-lg opacity-90">{d.finale.message}</p>
            <p className="mt-6 font-script text-4xl text-accent">— {d.invitation.hosts}</p>
          </Reveal>
        </motion.div>
      </section>
      <footer className="bg-bg px-6 py-8 text-center text-xs font-bold uppercase tracking-[0.2em] text-muted">
        <a href={dashboardUrl()} className="inline-flex items-center gap-2 hover:text-primary">
          <ArrowLeft size={13} /> The Invitation Atelier
        </a>
      </footer>
    </>
  );
}

const LINKS = [
  { id: 'invitation', label: 'Invitation' },
  { id: 'milestones', label: 'My Year' },
  { id: 'about', label: 'About Me' },
  { id: 'gallery', label: 'Album' },
  { id: 'party', label: 'Party' },
  { id: 'rsvp', label: 'RSVP' },
];

/**
 * The whole page. Apps pass their data, their own Intro and Hero, and `art`:
 * { Divider, floaters: {kind, colors}, cake, confetti, frame, navTheme, musicButton, brand }
 */
export function FirstBirthdayApp({ data, Intro, Hero, art }) {
  const [opened, setOpened] = useState(false);
  const music = useBackgroundMusic({ src: data.music, melody: data.melody || 'birthday' });
  useLockBodyScroll(!opened);
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  useEffect(() => {
    if (opened) initSmoothScroll();
  }, [opened]);

  return (
    <>
      <AnimatePresence>{!opened && <Intro key="intro" onStart={music.start} onOpen={() => setOpened(true)} />}</AnimatePresence>
      <SiteNav
        visible={opened}
        links={LINKS}
        brand={art.brand}
        theme={{
          scrolled: 'bg-bg/90 backdrop-blur-md shadow-sm',
          link: 'text-xs font-bold uppercase tracking-[0.16em] text-ink hover:text-primary',
          active: '!text-primary',
          button: 'text-ink',
          overlay: 'bg-bg',
          overlayLink: 'font-display text-4xl text-ink',
          ...art.navTheme,
        }}
      />
      {opened && <MusicControl music={music} buttonClass="bg-surface/90 text-ink shadow-md hover:bg-soft" className="text-primary" />}
      <main>
        <Hero ready={opened} />
        <Invitation d={data} Divider={art.Divider} />
        <Milestones d={data} Divider={art.Divider} frame={art.frame} />
        <AllAboutMe d={data} Divider={art.Divider} />
        <Gallery d={data} Divider={art.Divider} />
        <CakeSmash d={data} art={art} />
        <Party d={data} Divider={art.Divider} />
        <Countdown d={data} art={art} />
        <Rsvp d={data} Divider={art.Divider} />
        <Finale d={data} art={art} />
      </main>
    </>
  );
}
