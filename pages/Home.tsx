import React from 'react';
import Calendar from '../components/Calendar';
import DisciplineTabs from '../components/DisciplineTabs';
import Newsletter from '../components/Newsletter';
import { Hero, Title, useLang } from '../components/Site';
import { CityTile } from '../components/Tiles';
import { CITIES } from '../data/cities';
import { COPY } from '../data/copy';

export default function Home() {
  const { t } = useLang();

  return (
    <>
      <Hero />
      <main id="content">
        <DisciplineTabs />

        <Calendar />

        <section>
          <div className="pad flex flex-wrap items-end justify-between gap-x-12 gap-y-4 bg-sand py-[clamp(52px,6vw,84px)]">
            <h2 className="text-[clamp(44px,6vw,84px)] leading-none tracking-[-0.03em]"><Title {...COPY.inTown} /></h2>
            <p className="max-w-[24em]">{t(COPY.inTownText)}</p>
          </div>
          <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,260px),1fr))]">
            {CITIES.map((city) => <CityTile key={city.id} city={city} />)}
          </div>
        </section>

        <Newsletter />
      </main>
    </>
  );
}
