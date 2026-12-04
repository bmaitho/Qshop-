// TILL DAWN 2.0 event space (/events/till-dawn-2), in THE HIVE's style.
// Everything comes from the till-dawn entry in collabs.js (MCM's own posters).
// Tickets are sold by the organiser on Passly.
import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { CalendarDays, Clock, MapPin, ExternalLink, ArrowRight, Ticket } from 'lucide-react';
import HiveShell, { useCountdown } from '../hive/HiveShell';
import HiveShare from '../hive/HiveShare';
import { getCollab, isEnded } from './collabs';
import '../hive/hive.css';

export const TILL_DAWN_EVENT = 'till-dawn-2';
const LP = '/collabs/till-dawn/lineup';
// MCM's artist posters (Kash has none yet).
const POSTERS = { Jaynacy: 'jaynacy', 'DJ Syd': 'dj-syd', 'Calvin the Curator': 'calvin', Cagirae: 'cagirae', 'DJ Godi': 'dj-godi', 'Mr. Tee': 'mr-tee', Kahush: 'kahush', Zanela: 'zanela', Mumelo: 'mumelo', 'MC Nate': 'mc-nate', 'Piccasso & Fringe': 'piccasso-fringe' };
const MAP = 'https://www.google.com/maps/search/?api=1&query=Skate+City+Diamond+Plaza+Parklands+Nairobi';

const Chip = ({ icon: Icon, children }) => (
  <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-black/35 px-3 py-1.5 text-xs sm:text-sm text-white/90">
    {Icon && <Icon className="w-3.5 h-3.5 text-[var(--hive-gold)]" aria-hidden="true" />}{children}
  </span>
);
const H2 = ({ kicker, children }) => (
  <div>
    {kicker && <p className="text-[11px] tracking-[0.35em] text-[var(--hive-ember)] font-semibold uppercase">{kicker}</p>}
    <h2 className="hive-display hive-gold-text text-3xl sm:text-4xl font-extrabold mt-1">{children}</h2>
  </div>
);

function TicketsButton({ c, ended }) {
  if (ended) return null;
  return (
    <a href={c.cta.href} target="_blank" rel="noreferrer" className="hive-btn-gold rounded-full px-7 py-4 text-sm font-extrabold inline-flex items-center gap-2">
      <Ticket className="w-4 h-4" aria-hidden="true" /> Get tickets on Passly <ExternalLink className="w-4 h-4" aria-hidden="true" />
    </a>
  );
}

export default function TillDawnEvent() {
  const c = getCollab('till-dawn');
  const ended = isEnded(c);
  const cd = useCountdown(c.startsAt);
  const live = cd.done && !ended;
  useEffect(() => { document.title = `${c.name} — Sat 5 Dec, Skate City`; }, [c]);

  return (
    <HiveShell theme="decembaa">
      {/* Hero */}
      <section className="relative overflow-hidden lg:grid lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:min-h-[80vh]">
        <div className="relative aspect-[4/5] lg:aspect-auto bg-black">
          <img src={c.hero.src} alt={c.hero.alt} className="absolute inset-0 w-full h-full object-cover hive-drift" />
          <HiveShare className="absolute top-4 right-4" path={`/events/${TILL_DAWN_EVENT}`} title={`${c.name} — Sat 5 Dec, Skate City`} text={c.tagline} />
        </div>
        <div className="px-4 sm:px-8 lg:px-12 py-8 lg:py-16 flex flex-col justify-center bg-[radial-gradient(80%_60%_at_80%_20%,rgba(255,94,98,0.3),transparent_70%)]">
          <p className="hive-accent text-[var(--hive-gold)] text-2xl sm:text-3xl -rotate-2 mb-2">KE Decembaa ☀️🌴</p>
          <p className="text-[11px] tracking-[0.4em] text-[var(--hive-ember)] font-semibold uppercase">{ended ? 'It happened · ' : live ? 'Happening now · ' : ''}{c.kicker}</p>
          <h1 className="hive-display hive-gold-text text-5xl sm:text-7xl font-extrabold leading-[0.98] mt-2">{c.name}</h1>
          <p className="hive-accent text-white/85 text-xl sm:text-2xl mt-3 max-w-xl">{c.tagline}</p>
          <div className="flex flex-wrap gap-2 mt-5">
            <Chip icon={CalendarDays}>{c.chips[0]}</Chip>
            <Chip icon={Clock}>{c.chips[1]}</Chip>
            <Chip icon={MapPin}>{c.chips[2]}</Chip>
          </div>
          {!ended && !live && (
            <div className="flex gap-3 mt-6" aria-label="Countdown">
              {[['days', cd.days], ['hrs', cd.hours], ['min', cd.mins], ['sec', cd.secs]].map(([k, v]) => (
                <div key={k} className="w-16 sm:w-20 rounded-2xl border border-white/10 bg-white/[0.04] py-2 text-center">
                  <p className="hive-display text-white text-2xl sm:text-3xl font-extrabold tabular-nums">{String(v).padStart(2, '0')}</p>
                  <p className="text-[10px] tracking-[0.25em] uppercase text-white/45">{k}</p>
                </div>
              ))}
            </div>
          )}
          <div className="flex flex-wrap gap-3 mt-6">
            <TicketsButton c={c} ended={ended} />
            <a href="#lineup" className="rounded-full border border-white/25 px-6 py-4 text-sm font-bold text-white hover:border-white/60 inline-flex items-center gap-2">Line-up <ArrowRight className="w-4 h-4" aria-hidden="true" /></a>
          </div>
          {!ended && <p className="text-white/45 text-xs mt-3 max-w-xl">{c.ctaNote}</p>}
        </div>
      </section>

      {/* Intro */}
      <section className="px-4 sm:px-8 lg:px-12 py-12 max-w-4xl">
        <p className="hive-display text-[var(--hive-gold)] text-2xl sm:text-4xl font-bold leading-tight">Decembaa is here. Sun up to sun up — till dawn.</p>
        <p className="text-white/75 text-base sm:text-lg mt-4 leading-relaxed">{c.role} Gates open at noon: a vendor pop-up, a runway model competition, then the after party runs from 6PM until 3AM.</p>
      </section>

      {/* Line-up */}
      <section id="lineup" className="px-4 sm:px-8 lg:px-12 pb-12 scroll-mt-20">
        <H2 kicker="After party · 6PM – 3AM">The line-up</H2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 mt-6">
          {c.lineup.map(([t, who]) => (
            <div key={who} className="rounded-[20px] overflow-hidden border border-white/10 bg-[linear-gradient(160deg,rgba(255,94,98,0.18),rgba(255,255,255,0.02))] flex flex-col">
              {POSTERS[who]
                ? <img src={`${LP}/${POSTERS[who]}.webp`} alt={`${who} — Till Dawn 2.0`} loading="lazy" className="w-full aspect-[4/5] object-cover object-top" />
                : <div className="w-full aspect-[4/5] flex items-center justify-center bg-[radial-gradient(90%_70%_at_30%_20%,rgba(255,196,77,0.3),transparent_60%),radial-gradient(80%_60%_at_80%_90%,rgba(255,94,98,0.5),transparent_60%),#06141f]"><p className="hive-display hive-gold-text text-4xl font-extrabold">{who}</p></div>}
              <div className="px-4 py-3">
                <p className="text-[11px] tracking-[0.2em] uppercase text-[var(--hive-gold)]">{t}</p>
                <p className="hive-display text-white text-lg font-extrabold mt-0.5">{who}</p>
              </div>
            </div>
          ))}
        </div>
        <h3 className="hive-display text-white text-xl font-bold mt-8">Also on the bill</h3>
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-5 gap-3 mt-3">
          {c.alsoOn.map((who) => (
            <figure key={who} className="rounded-[20px] overflow-hidden border border-white/10">
              <img src={`${LP}/${POSTERS[who]}.webp`} alt={`${who} — Till Dawn 2.0`} loading="lazy" className="w-full aspect-[4/5] object-cover object-top" />
              <figcaption className="px-4 py-3 hive-display text-white text-lg font-extrabold">{who}</figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* The day */}
      <section className="px-4 sm:px-8 lg:px-12 pb-12 grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div>
          <H2 kicker="Event day">The day</H2>
          <ol className="mt-5 divide-y divide-white/10 rounded-[22px] border border-white/10 bg-white/[0.03]">
            {c.timetable.map(([t, what]) => (
              <li key={what} className="grid grid-cols-[140px_1fr] gap-3 px-5 py-3.5">
                <span className="text-[11px] tracking-[0.2em] uppercase text-[var(--hive-gold)] pt-1">{t}</span>
                <span className="text-white/85">{what}</span>
              </li>
            ))}
          </ol>
        </div>
        <div>
          <H2 kicker="Good to know">The details</H2>
          <dl className="mt-5 divide-y divide-white/10 rounded-[22px] border border-white/10 bg-white/[0.03]">
            {c.facts.map(([k, v]) => (
              <div key={k} className="grid grid-cols-[90px_1fr] gap-3 px-5 py-3.5">
                <dt className="text-[11px] tracking-[0.25em] uppercase text-[var(--hive-gold)] pt-0.5">{k}</dt>
                <dd className="text-white/80 text-sm sm:text-base">{v}</dd>
              </div>
            ))}
          </dl>
          <a href={MAP} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 mt-4 rounded-full border border-white/25 px-5 py-2.5 text-sm font-bold text-white hover:border-white/60"><MapPin className="w-4 h-4" aria-hidden="true" /> Open in Maps</a>
        </div>
      </section>

      {/* Faces of Till Dawn */}
      <section className="px-4 sm:px-8 lg:px-12 pb-12">
        <div className="rounded-[28px] overflow-hidden border border-[var(--hive-gold)]/30 bg-[linear-gradient(160deg,#0b2a3a,#06141f)] md:grid md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
          <img src={c.feature.img} alt="Faces of Till Dawn" loading="lazy" className="w-full h-full object-cover aspect-[4/5] md:aspect-auto" />
          <div className="p-6 sm:p-10 flex flex-col justify-center">
            <p className="text-[11px] tracking-[0.35em] text-[var(--hive-ember)] font-semibold uppercase">{c.feature.kicker} · 2:30 – 5:30 PM</p>
            <h2 className="hive-display hive-gold-text text-3xl sm:text-5xl font-extrabold mt-2">{c.feature.title}</h2>
            <p className="text-white/75 mt-3 text-lg">{c.feature.body}</p>
            <p className="text-[11px] tracking-[0.3em] text-white/50 uppercase mt-6">Runway openers</p>
            <div className="flex flex-wrap gap-2 mt-2">{c.openers.map((n) => <Chip key={n}>{n}</Chip>)}</div>
          </div>
        </div>
        <img src="/collabs/till-dawn/faces-contestants.webp" alt="Faces of Till Dawn models" loading="lazy" className="mt-4 w-full max-w-xl rounded-[22px]" />
      </section>

      {/* Artwork */}
      <section className="px-4 sm:px-8 lg:px-12 pb-12">
        <H2>The artwork</H2>
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 mt-5">
          {c.gallery.filter((g) => !g.src.includes('faces-')).map((g) => (
            <figure key={g.src}>
              <img src={g.src} alt={g.caption || ''} loading="lazy" className="w-full rounded-2xl" />
              {g.caption && <figcaption className="text-white/45 text-xs mt-1.5">{g.caption}</figcaption>}
            </figure>
          ))}
        </div>
      </section>

      {/* Tickets + partners */}
      <section className="px-4 sm:px-8 lg:px-12 pb-16">
        {!ended && (
          <div className="rounded-[28px] border border-[#ff8a5c]/40 bg-[radial-gradient(100%_80%_at_100%_0%,rgba(255,94,98,0.45),transparent_60%),linear-gradient(160deg,#0b2a3a,#06141f)] p-6 sm:p-10 mb-10">
            <H2 kicker="Sat 5 Dec · Skate City">Don’t be the one who hears about it.</H2>
            <p className="text-white/70 mt-2">{c.ctaNote}</p>
            <div className="mt-5"><TicketsButton c={c} ended={ended} /></div>
          </div>
        )}
        <h2 className="hive-display text-white text-2xl sm:text-3xl font-bold">Follow</h2>
        <div className="flex flex-wrap gap-3 mt-4">
          {c.partners.map((p) => (
            <div key={p.name} className="rounded-2xl border border-white/10 bg-white/[0.03] px-5 py-4">
              <p className="text-white font-bold">{p.name}</p>
              <div className="flex flex-wrap gap-x-4 gap-y-1 mt-1.5 text-sm">
                {p.links.map(([label, href]) => <a key={href} href={href} target="_blank" rel="noreferrer" className="text-[var(--hive-gold)] hover:underline">{label} ↗</a>)}
              </div>
            </div>
          ))}
        </div>
        <p className="text-white/40 text-xs mt-5">{c.credit} <Link to="/collabs/till-dawn" className="underline">Collab page</Link></p>
      </section>
    </HiveShell>
  );
}
