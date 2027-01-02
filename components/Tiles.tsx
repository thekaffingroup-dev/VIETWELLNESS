import React from 'react';
import type { City } from '../data/cities';
import type { Guide } from '../data/guides';
import type { Story } from '../data/stories';
import { Go, useLang } from './Site';

export function ArrowRight({ className = 'h-6 w-6' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={`shrink-0 transition-transform duration-150 group-hover:translate-x-1 motion-reduce:transition-none ${className}`} aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

/** A story: photo beside its title, on one bright colour. */
export function StoryRow({ story, tone, flip }: { story: Story; tone: string; flip?: boolean }) {
  const { lang, t } = useLang();
  return (
    <Go to={{ kind: 'story', lang, id: story.id }} className={`group flex flex-col gap-2 rounded-[36px] p-3 md:flex-row ${flip ? 'md:flex-row-reverse' : ''} ${tone}`}>
      <img
        src={story.image}
        alt={t(story.imageAlt)}
        loading="lazy"
        style={{ objectPosition: story.focus }}
        className="block h-[clamp(260px,32vw,420px)] w-full shrink-0 rounded-[26px] object-cover md:w-[48%]"
      />
      <span className="flex min-w-0 flex-1 flex-col justify-between gap-7 p-4 md:p-9">
        <span className="text-[16px] font-semibold">{t(story.topic)}</span>
        <span>
          <span className="block text-balance font-display text-[clamp(34px,4.2vw,60px)] font-extrabold leading-[1.03] tracking-[-0.035em] decoration-[4px] underline-offset-8 group-hover:underline">
            {t(story.title.plain)} {t(story.title.italic)}
          </span>
          <span className="mt-4 block max-w-[32em] text-[17px] leading-relaxed">{t(story.summary)}</span>
        </span>
        <ArrowRight className="h-9 w-9" />
      </span>
    </Go>
  );
}

/** A city as a full-width band of colour. */
export function CityBand({ city }: { city: City }) {
  const { lang, t } = useLang();
  return (
    <Go to={{ kind: 'city', lang, id: city.id }} className={`group block ${city.tone}`}>
      <span className="mx-auto flex max-w-[1380px] items-center justify-between gap-5 px-5 py-6 md:px-8 md:py-7">
        <span className="flex min-w-0 flex-1 flex-col gap-x-12 gap-y-2 lg:flex-row lg:items-center lg:justify-between">
          <span className="font-display text-[clamp(42px,7.4vw,108px)] font-extrabold leading-[1.05] tracking-[-0.035em]">{t(city.name)}</span>
          <span className="max-w-[24em] text-[16px] font-medium leading-relaxed md:text-[17px] lg:basis-[24em]">{t(city.line)}</span>
        </span>
        <ArrowRight className="h-[clamp(34px,5vw,72px)] w-[clamp(34px,5vw,72px)]" />
      </span>
    </Go>
  );
}

export function GuideTile({ guide }: { guide: Guide }) {
  const { lang, t } = useLang();
  return (
    <Go to={{ kind: 'learn', lang }} hash={guide.id} className="group flex min-h-[190px] flex-col justify-between gap-6 rounded-[32px] bg-white p-6 md:p-7">
      <span>
        <span className="block font-display text-[clamp(26px,2.5vw,34px)] font-extrabold leading-[1.06] tracking-[-0.03em] decoration-[3px] underline-offset-4 group-hover:underline">{t(guide.name)}</span>
        <span className="mt-2.5 block text-[16px] leading-relaxed">{t(guide.line)}</span>
      </span>
      <ArrowRight />
    </Go>
  );
}
