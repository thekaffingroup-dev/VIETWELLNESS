import React from 'react';
import Calendar from '../components/Calendar';
import DisciplineTabs from '../components/DisciplineTabs';
import Newsletter from '../components/Newsletter';
import PartnerMarquee from '../components/PartnerMarquee';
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

        <section className="bg-mist py-14 md:py-20">
          <div className="mx-auto max-w-[1380px] px-5 md:px-8">
            <div className="mb-8 flex flex-wrap items-end justify-between gap-x-10 gap-y-4">
              <h2 className="text-[clamp(42px,5vw,68px)] leading-[1.01] tracking-[-0.03em]">
                <Title {...COPY.inTown} />
              </h2>
              <p className="max-w-[28em] text-[16px] leading-relaxed text-deep/80 md:text-[17px]">
                {t(COPY.inTownText)}
              </p>
            </div>
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {CITIES.map((city) => <CityTile key={city.id} city={city} />)}
            </div>
          </div>
        </section>

        <PartnerMarquee />

        <Newsletter />
      </main>
    </>
  );
}
