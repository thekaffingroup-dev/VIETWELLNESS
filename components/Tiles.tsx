import React from 'react';
import type { City } from '../data/cities';
import type { Guide } from '../data/guides';
import type { Story } from '../data/stories';
import { Go, useLang } from './Site';

/** A photo beside a colour block. `flip` puts the photo on the right. */
export function StoryRow({ story, tone, flip }: { story: Story; tone: string; flip?: boolean }) {
  const { lang, t } = useLang();
  return (
    <Go to={{ kind: 'story', lang, id: story.id }} className={`group flex ${flip ? 'flex-wrap md:flex-row-reverse' : 'flex-wrap'}`}>
      <img
        src={story.image}
        alt={t(story.imageAlt)}
        loading="lazy"
        style={{ objectPosition: story.focus }}
        className="block h-[clamp(340px,38vw,520px)] w-full min-w-0 flex-[1_1_380px] object-cover"
      />
      <span className={`pad flex min-w-0 flex-[1_1_380px] flex-col justify-between gap-12 py-10 ${tone}`}>
        <span className="font-medium">{t(story.topic)}</span>
        <span>
          <span className="block text-balance font-serif text-[clamp(40px,4.6vw,64px)] font-medium leading-none tracking-[-0.025em] decoration-2 underline-offset-8 group-hover:underline">
            {t(story.title.plain)} <em>{t(story.title.italic)}</em>
          </span>
          <span className="mt-4 block max-w-[28em]">{t(story.summary)}</span>
        </span>
      </span>
    </Go>
  );
}

export function CityTile({ city }: { city: City }) {
  const { lang, t } = useLang();
  return (
    <Go to={{ kind: 'city', lang, id: city.id }} className={`group flex min-h-[clamp(150px,18.4vw,250px)] flex-col justify-between gap-7 px-[clamp(20px,2.4vw,32px)] py-7 ${city.tone}`}>
      <span className="font-serif text-[42px] font-medium leading-[1.06] tracking-[-0.02em] decoration-2 underline-offset-8 group-hover:underline">{t(city.name)}</span>
      <span>{t(city.line)}</span>
    </Go>
  );
}

export function GuideTile({ guide }: { guide: Guide }) {
  const { lang, t } = useLang();
  return (
    <Go to={{ kind: 'learn', lang }} hash={guide.id} className={`group flex min-h-[clamp(150px,17vw,230px)] flex-col justify-between gap-7 px-[clamp(20px,2.8vw,40px)] py-7 ${guide.tone}`}>
      <span className="font-serif text-[clamp(32px,2.9vw,42px)] font-medium leading-[1.06] tracking-[-0.02em] decoration-2 underline-offset-8 group-hover:underline">{t(guide.name)}</span>
      <span>{t(guide.line)}</span>
    </Go>
  );
}
