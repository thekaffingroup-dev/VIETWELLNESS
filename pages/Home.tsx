import React from 'react';
import Calendar, { placeOf } from '../components/Calendar';
import Newsletter from '../components/Newsletter';
import { Go, Hero, Title, useLang } from '../components/Site';
import { CityTile, GuideTile, StoryRow } from '../components/Tiles';
import { CITIES } from '../data/cities';
import { COPY } from '../data/copy';
import { EVENTS } from '../data/events';
import { GUIDES } from '../data/guides';
import { STORIES } from '../data/stories';
import { dateRange, toDay, today } from '../utils/dates';

export default function Home() {
  const { lang, t } = useLang();
  const [lead, second, ...rest] = STORIES;
  const next = EVENTS.find((e) => e.inVietnam && toDay(e.end) >= today());
  const tones = ['bg-foam', 'bg-sun'];

  return (
    <>
      <Hero />
      <main id="content">
        <section className="flex flex-wrap">
          <img src={lead.image} alt={t(lead.imageAlt)} style={{ objectPosition: lead.focus }} className="block h-[clamp(320px,45vw,620px)] w-full min-w-0 flex-[1.2_1_380px] object-cover" />
          <div className="pad flex min-w-0 flex-[1_1_380px] flex-col justify-between gap-9 bg-aqua py-[clamp(36px,4.4vw,64px)]">
            <p className="font-medium">{t(COPY.thisWeek)}</p>
            <div>
              <h2 className="text-[clamp(52px,6.4vw,90px)] leading-[0.98] tracking-[-0.035em]">
                <span className="block">{t(lead.title.plain)}</span> <em>{t(lead.title.italic)}</em>
              </h2>
              <p className="mb-7 mt-6 max-w-[27em] text-lg">{t(lead.summary)}</p>
              <Go to={{ kind: 'story', lang, id: lead.id }} className="btn">{t(COPY.readStory)}</Go>
            </div>
          </div>
        </section>

        <section className="flex flex-wrap">
          <Go to={{ kind: 'events', lang }} className="group flex min-h-[clamp(270px,30vw,400px)] min-w-0 flex-[1_1_300px] flex-col justify-between gap-8 bg-seafoam px-[clamp(20px,3vw,40px)] py-9">
            <span className="font-medium">{t(COPY.nextUp)}</span>
            <span>
              <span className="block whitespace-nowrap font-serif text-[clamp(60px,6.4vw,92px)] font-medium leading-[0.95] tracking-[-0.04em]">{next ? dateRange(next, lang) : t(COPY.calendar)}</span>
              <span className="mt-4 block font-serif text-[28px] font-medium leading-[1.15] underline-offset-4 group-hover:underline">{next ? next.name : t(COPY.events)}</span>
              {next && <span className="mt-1.5 block">{placeOf(next, lang)}</span>}
            </span>
          </Go>
          <img src={second.image} alt={t(second.imageAlt)} style={{ objectPosition: second.focus }} loading="lazy" className="block h-[clamp(360px,32.5vw,440px)] w-full min-w-0 flex-[1_1_300px] object-cover" />
          <Go to={{ kind: 'story', lang, id: second.id }} className="group flex min-h-[clamp(270px,30vw,400px)] min-w-0 flex-[1_1_300px] flex-col justify-between gap-8 bg-sun px-[clamp(20px,3vw,40px)] py-9">
            <span className="font-medium">{t(second.topic)}</span>
            <span className="font-serif text-[clamp(36px,3.5vw,48px)] font-medium leading-[1.06] tracking-[-0.02em] decoration-2 underline-offset-8 group-hover:underline">
              {t(second.title.plain)} <em>{t(second.title.italic)}</em>
            </span>
          </Go>
        </section>

        <section>
          <div className="pad flex flex-wrap items-end justify-between gap-x-12 gap-y-4 bg-mist py-[clamp(52px,6vw,84px)]">
            <h2 className="text-[clamp(44px,6vw,84px)] leading-none tracking-[-0.03em]"><Title {...COPY.startHere} /></h2>
            <p className="max-w-[26em]">{t(COPY.startHereText)}</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3">
            {GUIDES.map((guide) => <GuideTile key={guide.id} guide={guide} />)}
          </div>
        </section>

        <section>
          <div className="pad flex flex-wrap items-baseline justify-between gap-x-8 gap-y-1 bg-deep py-7 text-sand">
            <h2 className="text-[clamp(38px,4.4vw,60px)] leading-[1.1] tracking-[-0.025em]"><Title {...COPY.fresh} /></h2>
            <Go to={{ kind: 'stories', lang }} className="py-2 font-medium underline underline-offset-4">{t(COPY.allStories)}</Go>
          </div>
          {rest.slice(0, 2).map((story, i) => <StoryRow key={story.id} story={story} tone={tones[i]} flip={i % 2 === 1} />)}
        </section>

        <section>
          <div className="pad flex flex-wrap items-end justify-between gap-x-12 gap-y-4 bg-sand py-[clamp(52px,6vw,84px)]">
            <h2 className="text-[clamp(44px,6vw,84px)] leading-none tracking-[-0.03em]"><Title {...COPY.inTown} /></h2>
            <p className="max-w-[24em]">{t(COPY.inTownText)}</p>
          </div>
          <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,260px),1fr))]">
            {CITIES.map((city) => <CityTile key={city.id} city={city} />)}
          </div>
        </section>

        <Calendar />

        <Newsletter />
      </main>
    </>
  );
}
