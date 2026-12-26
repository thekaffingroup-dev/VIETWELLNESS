import React from 'react';
import Calendar from '../components/Calendar';
import Newsletter from '../components/Newsletter';
import SportTabs from '../components/SportTabs';
import { Go, Hero, Title, useLang } from '../components/Site';
import { CityTile, GuideTile, StoryRow } from '../components/Tiles';
import { CITIES } from '../data/cities';
import { COPY } from '../data/copy';
import { GUIDES } from '../data/guides';
import { SPORTS } from '../data/sports';
import { STORIES } from '../data/stories';

export default function Home() {
  const { lang, t } = useLang();
  const fresh = STORIES.filter((s) => !SPORTS.some((sport) => sport.story === s.id)).slice(0, 2);
  const tones = ['bg-foam', 'bg-sun'];

  return (
    <>
      <Hero />
      <main id="content">
        <SportTabs />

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
          {fresh.map((story, i) => <StoryRow key={story.id} story={story} tone={tones[i]} flip={i % 2 === 1} />)}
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
