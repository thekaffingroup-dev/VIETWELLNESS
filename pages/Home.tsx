import React from 'react';
import Calendar from '../components/Calendar';
import DisciplineTabs from '../components/DisciplineTabs';
import Newsletter from '../components/Newsletter';
import PartnerMarquee from '../components/PartnerMarquee';
import { Hero, Title, useLang } from '../components/Site';
import { CityBand, GuideTile } from '../components/Tiles';
import { CITIES } from '../data/cities';
import { COPY } from '../data/copy';
import { GUIDES } from '../data/guides';

const h2 = 'text-balance text-[clamp(40px,5.6vw,80px)] leading-[1.02] tracking-[-0.035em]';

export default function Home() {
  const { t } = useLang();

  return (
    <>
      <Hero />
      <main id="content">
        <DisciplineTabs />

        <Calendar />

        <section className="bg-fruit py-16 md:py-24">
          <div className="mx-auto max-w-[1380px] px-5 md:px-8">
            <h2 className={h2}><Title {...COPY.startHere} /></h2>
            <p className="mt-4 max-w-[32em] text-[18px] font-medium leading-relaxed md:text-[20px]">{t(COPY.startHereText)}</p>
            <div className="mt-9 grid grid-cols-1 gap-4 sm:grid-cols-2 md:gap-5 lg:grid-cols-3">
              {GUIDES.map((guide) => <GuideTile key={guide.id} guide={guide} />)}
            </div>
          </div>
        </section>

        <section>
          <div className="mx-auto max-w-[1380px] px-5 pb-9 pt-16 md:px-8 md:pb-12 md:pt-24">
            <h2 className={h2}><Title {...COPY.inTown} /></h2>
            <p className="mt-4 max-w-[32em] text-[17px] leading-relaxed md:text-[19px]">{t(COPY.inTownText)}</p>
          </div>
          {CITIES.map((city) => <CityBand key={city.id} city={city} />)}
        </section>

        <PartnerMarquee />

        <Newsletter />
      </main>
    </>
  );
}
