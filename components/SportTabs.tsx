import React, { useRef, useState } from 'react';
import { COPY } from '../data/copy';
import { EVENTS } from '../data/events';
import { SPORTS } from '../data/sports';
import { dateRange, toDay, today } from '../utils/dates';
import { placeOf } from './Calendar';
import { Go, Title, useLang } from './Site';

export default function SportTabs() {
  const { lang, t } = useLang();
  const [open, setOpen] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  const onKeyDown = (e: React.KeyboardEvent) => {
    const last = SPORTS.length - 1;
    const next = { ArrowRight: open === last ? 0 : open + 1, ArrowLeft: open === 0 ? last : open - 1, Home: 0, End: last }[e.key];
    if (next === undefined) return;
    e.preventDefault();
    setOpen(next);
    tabs.current[next]?.focus();
  };

  return (
    <section aria-label={t(COPY.pickSport)}>
      <div role="tablist" aria-label={t(COPY.pickSport)} onKeyDown={onKeyDown} className="grid grid-cols-2 bg-deep md:grid-cols-4">
        {SPORTS.map((sport, i) => (
          <button
            key={sport.id}
            ref={(el) => { tabs.current[i] = el; }}
            type="button"
            role="tab"
            id={`tab-${sport.id}`}
            aria-selected={i === open}
            aria-controls={`panel-${sport.id}`}
            tabIndex={i === open ? 0 : -1}
            onClick={() => setOpen(i)}
            className={`min-h-[76px] px-[clamp(16px,2.4vw,40px)] py-5 text-left font-serif text-[clamp(22px,2.1vw,31px)] font-medium leading-[1.1] tracking-[-0.015em] transition-colors focus-visible:outline-offset-[-6px] md:min-h-[92px] ${i === open ? sport.tone : 'text-sand hover:bg-sea'}`}
          >
            {t(sport.tab)}
          </button>
        ))}
      </div>

      {SPORTS.map((sport, i) => {
        const next = EVENTS.find((e) => e.inVietnam && e.kind === sport.kind && toDay(e.end) >= today());
        return (
          <div key={sport.id} role="tabpanel" id={`panel-${sport.id}`} aria-labelledby={`tab-${sport.id}`} hidden={i !== open}>
            <div className="flex flex-wrap">
              <img
                src={sport.image}
                alt={t(sport.imageAlt)}
                loading={i === 0 ? 'eager' : 'lazy'}
                style={{ objectPosition: sport.focus }}
                className="block h-[clamp(340px,45vw,640px)] w-full min-w-0 flex-[1.2_1_380px] object-cover"
              />
              <div className={`pad flex min-w-0 flex-[1_1_380px] flex-col justify-end py-[clamp(36px,4.4vw,64px)] md:min-h-[clamp(340px,45vw,640px)] ${sport.tone}`}>
                <h2 className="text-balance text-[clamp(52px,6.2vw,88px)] leading-[0.98] tracking-[-0.035em]"><Title {...sport.title} /></h2>
                <p className="mb-7 mt-6 max-w-[27em] text-lg">{t(sport.text)}</p>
                <div>
                  {sport.story
                    ? <Go to={{ kind: 'story', lang, id: sport.story }} className="btn">{t(COPY.readStory)}</Go>
                    : <Go to={{ kind: 'learn', lang }} hash={sport.guide} className="btn">{t(COPY.readGuide)}</Go>}
                </div>
              </div>
            </div>
            <div className="grid md:grid-cols-2">
              <Go to={{ kind: 'events', lang }} className={`pad group flex flex-col justify-between gap-6 py-9 md:min-h-[230px] ${sport.tone2}`}>
                <span className="font-medium">{t(COPY.nextUp)}</span>
                {next ? (
                  <span className="flex flex-wrap items-end gap-x-9 gap-y-3">
                    <span className="whitespace-nowrap font-serif text-[clamp(52px,5vw,72px)] font-medium leading-[0.95] tracking-[-0.04em]">{dateRange(next, lang)}</span>
                    <span className="flex-[1_1_220px]">
                      <span className="block font-serif text-[26px] font-medium leading-[1.15] underline-offset-4 group-hover:underline">{next.name}</span>
                      <span className="mt-1 block">{placeOf(next, lang)}</span>
                    </span>
                  </span>
                ) : (
                  <span>
                    <span className="block font-serif text-[30px] font-medium leading-[1.15]">{t(COPY.noneYet)}</span>
                    <span className="mt-1.5 block underline underline-offset-4">{t(COPY.seeCalendar)}</span>
                  </span>
                )}
              </Go>
              <div className="pad flex flex-col justify-between gap-6 bg-sand py-9 md:min-h-[230px]">
                <p className="font-medium">{t(COPY.whatToBring)}</p>
                <p className="max-w-[24em] text-balance font-serif text-[27px] leading-[1.25]">{t(sport.bring)}</p>
              </div>
            </div>
          </div>
        );
      })}
    </section>
  );
}
