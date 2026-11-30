import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { Img, isHosted, siteUrl } from '@wedding/shared';

const ease = [0.22, 1, 0.36, 1];

/** Pings the invitation's dev server so the card can show whether it is running. */
function useSiteStatus(site) {
  const [status, setStatus] = useState('checking');
  useEffect(() => {
    let alive = true;
    const check = () =>
      fetch(`${siteUrl(site)}favicon.svg`, { mode: 'no-cors', cache: 'no-store' })
        .then(() => alive && setStatus('live'))
        .catch(() => alive && setStatus('offline'));
    check();
    const id = setInterval(check, 8000);
    return () => {
      alive = false;
      clearInterval(id);
    };
  }, [site]);
  return status;
}

export default function SiteCard({ site, index, onOpen }) {
  const status = useSiteStatus(site);

  return (
    <motion.article
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 1.1, ease, delay: 0.2 + index * 0.12 }}
      className="group relative"
    >
      <button
        onClick={onOpen}
        className="relative block w-full overflow-hidden rounded-[2px] text-left outline-none ring-champagne/60 focus-visible:ring-2"
        aria-label={`Open ${site.name} invitation${isHosted ? '' : ` (port ${site.port})`}`}
      >
        {/* image */}
        <div className="relative aspect-[3/4] overflow-hidden bg-cocoa">
          <Img
            src={site.cover}
            alt={`${site.couple} — ${site.name} preview`}
            sizes="(min-width: 768px) 33vw, 100vw"
            widths={[480, 768, 1080]}
            className="h-full w-full scale-[1.04] object-cover transition-transform duration-[1600ms] ease-[cubic-bezier(.22,1,.36,1)] group-hover:scale-[1.12]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-night from-15% via-night/60 via-45% to-night/10" />
          <div className="absolute inset-3 border border-parchment/15 transition-all duration-700 group-hover:inset-4 group-hover:border-champagne/50" />

          {/* top meta */}
          <div className="absolute left-7 right-7 top-7 flex items-start justify-between">
            <span className="font-serif text-4xl font-light italic text-champagne-light">{site.number}</span>
            <span className="flex items-center gap-2 rounded-full bg-night/60 px-3 py-1.5 text-[10px] uppercase tracking-[0.2em] text-parchment/80 backdrop-blur">
              <span
                className={`h-1.5 w-1.5 rounded-full ${
                  status === 'live' ? 'bg-emerald-400 shadow-[0_0_8px_#34d399]' : status === 'offline' ? 'bg-rose-400' : 'bg-mute'
                }`}
              />
              {status === 'live' ? 'Live' : status === 'offline' ? 'Offline' : '…'}{!isHosted && ` · :${site.port}`}
            </span>
          </div>

          {/* bottom content */}
          <div className="absolute inset-x-7 bottom-7">
            <p className="text-[10px] uppercase tracking-[0.4em] text-champagne">{site.style}</p>
            <h2 className="mt-2 font-serif text-4xl font-light leading-none text-parchment sm:text-[2.6rem]">{site.name}</h2>
            <p className="mt-3 font-serif text-lg italic text-parchment/80">
              {site.couple} <span className="text-champagne">·</span> {site.date}
            </p>
            <div className="mt-4 flex items-center gap-1.5">
              {site.palette.map((c) => (
                <span key={c} className="h-4 w-4 rounded-full ring-1 ring-parchment/25" style={{ background: c }} />
              ))}
              <span className="ml-auto flex items-center gap-2 text-[11px] uppercase tracking-[0.25em] text-parchment transition-colors group-hover:text-champagne-light">
                Open
                <span className="grid h-9 w-9 place-items-center rounded-full border border-parchment/30 transition-all duration-500 group-hover:rotate-45 group-hover:border-champagne group-hover:bg-champagne group-hover:text-night">
                  <ArrowUpRight size={16} strokeWidth={1.5} />
                </span>
              </span>
            </div>
          </div>
        </div>
      </button>

      <div className="mt-5 px-1">
        <p className="text-sm leading-relaxed text-mute">{site.description}</p>
        <ul className="mt-4 flex flex-wrap gap-2">
          {site.features.map((f) => (
            <li key={f} className="rounded-full border border-champagne/20 px-3 py-1 text-[10px] uppercase tracking-[0.18em] text-parchment/60">
              {f}
            </li>
          ))}
        </ul>
      </div>
    </motion.article>
  );
}
