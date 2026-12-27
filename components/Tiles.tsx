import React from 'react';
import type { City } from '../data/cities';
import type { Guide } from '../data/guides';
import type { Story } from '../data/stories';
import { Go, useLang } from './Site';

function ArrowRight() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0 transition-transform duration-150 group-hover:translate-x-0.5" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

/** Editorial issue card: framed photo beside a tinted story panel with bold ink border and offset shadow. */
export function StoryRow({ story, tone, flip }: { story: Story; tone: string; flip?: boolean }) {
  const { lang, t } = useLang();
  return (
    <Go
      to={{ kind: 'story', lang, id: story.id }}
      className={`group flex flex-col overflow-hidden rounded-3xl border-2 border-deep bg-white shadow-[6px_6px_0_#0F3D4A] transition-transform duration-150 hover:-translate-y-0.5 hover:shadow-[8px_8px_0_#0F3D4A] motion-reduce:transition-none md:flex-row ${
        flip ? 'md:flex-row-reverse' : ''
      }`}
    >
      <div className={`relative h-[clamp(260px,32vw,420px)] w-full shrink-0 overflow-hidden border-b-2 border-deep bg-deep/10 md:h-auto md:w-[48%] md:border-b-0 ${flip ? 'md:border-l-2' : 'md:border-r-2'}`}>
        <img
          src={story.image}
          alt={t(story.imageAlt)}
          loading="lazy"
          style={{ objectPosition: story.focus }}
          className="block h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
      </div>
      <span className={`flex min-w-0 flex-1 flex-col justify-between gap-8 p-6 md:p-10 ${tone}`}>
        <span className="text-[12px] font-bold uppercase tracking-[0.1em] text-sea">
          {t(story.topic)}
        </span>
        <span>
          <span className="block text-balance font-serif text-[clamp(34px,4vw,56px)] font-medium leading-[1.02] tracking-[-0.025em] text-deep decoration-2 underline-offset-8 group-hover:underline">
            {t(story.title.plain)} <em>{t(story.title.italic)}</em>
          </span>
          <span className="mt-4 block max-w-[34em] text-[16px] leading-relaxed text-deep/85">{t(story.summary)}</span>
        </span>
        <span className="inline-flex w-fit items-center gap-2 border-t-2 border-dashed border-deep/20 pt-4 text-[14px] font-semibold text-deep">
          <ArrowRight />
        </span>
      </span>
    </Go>
  );
}

/** Collectible city postcard matching the Event Pass visual grammar. */
export function CityTile({ city }: { city: City }) {
  const { lang, t } = useLang();
  return (
    <Go
      to={{ kind: 'city', lang, id: city.id }}
      className="group flex flex-col overflow-hidden rounded-3xl border-2 border-deep bg-white shadow-[5px_5px_0_#0F3D4A] transition-transform duration-150 hover:-translate-y-1 hover:shadow-[7px_7px_0_#0F3D4A] motion-reduce:transition-none"
    >
      <div className={`border-b-2 border-deep px-5 py-3 ${city.tone}`}>
        <span className="font-serif text-[clamp(30px,2.8vw,38px)] font-medium leading-[1.06] tracking-[-0.02em] text-deep decoration-2 underline-offset-4 group-hover:underline">
          {t(city.name)}
        </span>
      </div>
      <div className="flex flex-1 flex-col justify-between gap-5 p-5">
        <span className="text-[15px] leading-relaxed text-deep/85">{t(city.line)}</span>
        <span className="flex items-center justify-end border-t-2 border-dashed border-deep/15 pt-3.5 text-deep">
          <ArrowRight />
        </span>
      </div>
    </Go>
  );
}

export function GuideTile({ guide }: { guide: Guide }) {
  const { lang, t } = useLang();
  return (
    <Go
      to={{ kind: 'learn', lang }}
      hash={guide.id}
      className="group flex flex-col overflow-hidden rounded-3xl border-2 border-deep bg-white shadow-[5px_5px_0_#0F3D4A] transition-transform duration-150 hover:-translate-y-1 hover:shadow-[7px_7px_0_#0F3D4A] motion-reduce:transition-none"
    >
      <div className={`border-b-2 border-deep px-5 py-3 ${guide.tone}`}>
        <span className="font-serif text-[clamp(28px,2.6vw,36px)] font-medium leading-[1.06] tracking-[-0.02em] text-deep decoration-2 underline-offset-4 group-hover:underline">
          {t(guide.name)}
        </span>
      </div>
      <div className="flex flex-1 flex-col justify-between gap-5 p-5">
        <span className="text-[15px] leading-relaxed text-deep/85">{t(guide.line)}</span>
        <span className="flex items-center justify-end border-t-2 border-dashed border-deep/15 pt-3.5 text-deep">
          <ArrowRight />
        </span>
      </div>
    </Go>
  );
}
