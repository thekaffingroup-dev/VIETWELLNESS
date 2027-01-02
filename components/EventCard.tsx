import React, { useState } from 'react';
import { COPY } from '../data/copy';
import { eventImage, KINDS, WellEvent } from '../data/events';
import { dateRange } from '../utils/dates';
import { KIND_THEME } from './Calendar';
import { useLang } from './Site';

export function HeartIcon({ filled, className = 'h-[22px] w-[22px]' }: { filled: boolean; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill={filled ? '#FF4F7B' : 'none'} stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round">
      <path d="M12 20S4 15 4 9.3A4.3 4.3 0 0 1 12 7.2 4.3 4.3 0 0 1 20 9.3C20 15 12 20 12 20Z" />
    </svg>
  );
}

/** The event's own picture, or its name on a soft colour when there is no picture or it cannot load. */
export function EventPhoto({ event, className = '' }: { event: WellEvent; className?: string }) {
  const { t } = useLang();
  const photo = eventImage(event);
  const [failed, setFailed] = useState('');
  if (photo && failed !== photo.src) {
    return (
      <img
        src={photo.src}
        alt={t(photo.alt)}
        loading="lazy"
        referrerPolicy="no-referrer"
        style={{ objectPosition: photo.focus }}
        onError={() => setFailed(photo.src)}
        className={`block w-full rounded-[22px] bg-white/50 object-cover ${className}`}
      />
    );
  }
  return (
    <div className={`flex w-full items-center justify-center overflow-hidden rounded-[22px] bg-white/55 p-5 text-center ${className}`}>
      <span className="text-balance font-display text-[24px] font-extrabold leading-[1.08] tracking-[-0.025em]">{event.short || event.name}</span>
    </div>
  );
}

export function TentativeBadge() {
  const { t } = useLang();
  return <span className="inline-block rounded-full bg-white px-3 py-0.5 text-[14px] font-semibold text-deep">{t(COPY.tentative)}</span>;
}

/** Event card in its sport's colour: picture, big date, name, place and a heart to save it. */
export function EventCard({ event, saved, onSave, onOpen, place, children, className = '' }: {
  event: WellEvent; saved: boolean; onSave: () => void; onOpen?: () => void; place: string; children?: React.ReactNode; className?: string;
}) {
  const { lang, t } = useLang();
  return (
    <article className={`relative flex flex-col rounded-[32px] p-3 ${KIND_THEME[event.kind].bg} ${className}`}>
      <EventPhoto event={event} className="h-[190px]" />
      <div className="flex flex-1 flex-col px-3 pb-2 pt-4">
        <p className="font-display text-[34px] font-extrabold leading-none tracking-[-0.035em]">{dateRange(event, lang)}</p>
        <h3 className="mt-3 font-sans text-[20px] font-bold leading-[1.25]">
          {onOpen
            ? <button type="button" onClick={onOpen} className="text-left after:absolute after:inset-0 after:rounded-[32px] hover:underline hover:decoration-2 hover:underline-offset-4 focus-visible:outline-none focus-visible:after:outline focus-visible:after:outline-[3px] focus-visible:after:outline-offset-2 focus-visible:after:outline-deep">{event.name}</button>
            : event.name}
        </h3>
        <p className="mt-1.5 text-[16px]">{place}</p>
        {event.tentative && <p className="mt-2"><TentativeBadge /></p>}
        {children}
        <div className="mt-auto flex items-center justify-between gap-3 pt-4">
          <span className="text-[15px] font-semibold">{t(KINDS[event.kind])}</span>
          <button
            type="button"
            aria-pressed={saved}
            aria-label={`${t(saved ? COPY.saved : COPY.save)}: ${event.name}`}
            onClick={onSave}
            className="relative z-10 grid h-12 w-12 shrink-0 place-items-center rounded-full bg-white transition-transform duration-150 hover:scale-110 motion-reduce:transition-none"
          >
            <HeartIcon filled={saved} />
          </button>
        </div>
      </div>
    </article>
  );
}
