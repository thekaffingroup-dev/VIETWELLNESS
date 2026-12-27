import React from 'react';
import type { Text } from '../utils/routes';
import { useLang } from './Site';

interface BrandItem {
  id: string;
  name: string;
  tag: Text;
  url: string;
  mark: 'clubhaus' | 'utmb' | 'vts' | 'hcmc' | 'hyrox' | 'danang' | 'ppa' | 'ironman';
}

/** Events listed on the calendar. They are not partners unless an agreement says so. */
const BRANDS: BrandItem[] = [
  {
    id: 'utmb',
    name: 'UTMB World Series',
    tag: { vi: 'Chạy địa hình', en: 'Trail Running', ko: '트레일 러닝', zh: '越野跑', es: 'Trail', fr: 'Trail' },
    url: 'https://vietnamhighlands.utmb.world/',
    mark: 'utmb',
  },
  {
    id: 'vts',
    name: 'Vietnam Trail Series',
    tag: { vi: 'Giải chạy núi', en: 'Mountain Series', ko: '마운틴 시리즈', zh: '山地越野系列', es: 'Serie de montaña', fr: 'Série montagne' },
    url: 'https://vietnamtrailseries.com/trail-marathon/',
    mark: 'vts',
  },
  {
    id: 'hcmc-marathon',
    name: 'HCMC Marathon',
    tag: { vi: 'Đường phố TP.HCM', en: 'City Marathon', ko: '시티 마라톤', zh: '城市马拉松', es: 'Maratón urbano', fr: 'Marathon urbain' },
    url: 'https://hcmcmarathon.com/',
    mark: 'hcmc',
  },
  {
    id: 'hyrox',
    name: 'HYROX',
    tag: { vi: 'Đua thể lực', en: 'Fitness Racing', ko: '피트니스 레이싱', zh: '综合体能赛', es: 'Fitness Racing', fr: 'Fitness Racing' },
    url: 'https://hyrox.com/event/hyrox-hanoi/',
    mark: 'hyrox',
  },
  {
    id: 'da-nang-marathon',
    name: 'Da Nang Marathon',
    tag: { vi: 'Quốc tế Đà Nẵng', en: 'Coastal Marathon', ko: '해안 마라톤', zh: '海滨马拉松', es: 'Maratón costero', fr: 'Marathon côtier' },
    url: 'https://rundanang.com/',
    mark: 'danang',
  },
  {
    id: 'ppa-asia',
    name: 'PPA Tour Asia',
    tag: { vi: 'Pickleball chuyên nghiệp', en: 'Pro Pickleball', ko: '프로 피클볼', zh: '职业匹克球', es: 'Pickleball Pro', fr: 'Pickleball Pro' },
    url: 'https://www.ppatour-asia.com/tournament/2027/ho-chi-minh-city-open-2027/',
    mark: 'ppa',
  },
  {
    id: 'ironman',
    name: 'IRONMAN 70.3',
    tag: { vi: 'Ba môn phối hợp', en: 'Triathlon', ko: '트라이애슬론', zh: '铁人三项', es: 'Triatlón', fr: 'Triathlon' },
    url: 'https://www.ironman.com/races/im703-da-nang',
    mark: 'ironman',
  },
];

function BrandEmblem({ mark }: { mark: BrandItem['mark'] }) {
  switch (mark) {
    case 'clubhaus':
      return (
        <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border-2 border-deep bg-seafoam text-deep">
          <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round">
            <path d="M4 11l8-6 8 6v8H4v-8Z" />
            <path d="M9.5 19v-5h5v5" />
          </svg>
        </span>
      );
    case 'utmb':
      return (
        <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border-2 border-deep bg-sun text-deep">
          <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round">
            <path d="M3 18L9.5 6l4 7 2.5-3.5L21 18H3Z" />
          </svg>
        </span>
      );
    case 'vts':
      return (
        <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border-2 border-deep bg-foam text-deep">
          <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round">
            <path d="M4 17c3-2 4-8 8-8s5 6 8 8" />
            <circle cx="12" cy="5.5" r="1.5" fill="currentColor" stroke="none" />
          </svg>
        </span>
      );
    case 'hcmc':
      return (
        <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border-2 border-deep bg-sun text-deep">
          <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round">
            <path d="M4 18h16M7 18V9l5-3 5 3v9M10 18v-4h4v4" />
          </svg>
        </span>
      );
    case 'hyrox':
      return (
        <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border-2 border-deep bg-deep text-sun">
          <span className="font-sans text-[14px] font-black tracking-tighter">HX</span>
        </span>
      );
    case 'danang':
      return (
        <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border-2 border-deep bg-aqua text-deep">
          <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round">
            <path d="M3 16c2.5-2 5-2 7.5 0s5 2 7.5 0 2.5-1 3 0" />
            <circle cx="12" cy="8.5" r="3" />
          </svg>
        </span>
      );
    case 'ppa':
      return (
        <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border-2 border-deep bg-seafoam text-deep">
          <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="10.5" cy="10.5" r="5.5" />
            <path d="M14.5 14.5L20 20" />
          </svg>
        </span>
      );
    case 'ironman':
      return (
        <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border-2 border-deep bg-foam text-deep">
          <span className="font-sans text-[11px] font-black leading-none tracking-tight">70.3</span>
        </span>
      );
  }
}

function BrandCard({ item, lang, dup = false }: { item: BrandItem; lang: ReturnType<typeof useLang>['lang']; dup?: boolean }) {
  return (
    <a
      href={item.url}
      target="_blank"
      rel="noopener noreferrer"
      tabIndex={dup ? -1 : undefined}
      className="group flex shrink-0 items-center gap-3.5 rounded-2xl border-2 border-deep bg-white px-5 py-3.5 shadow-[4px_4px_0_#0F3D4A] transition-transform duration-150 hover:-translate-y-0.5 hover:bg-creme hover:shadow-[6px_6px_0_#0F3D4A] motion-reduce:transition-none"
    >
      <BrandEmblem mark={item.mark} />
      <div className="min-w-0">
        <p className="whitespace-nowrap font-serif text-[20px] font-semibold leading-tight tracking-[-0.015em] text-deep">
          {item.name}
        </p>
        <p className="whitespace-nowrap text-[11.5px] font-bold uppercase tracking-[0.08em] text-sea">
          {item.tag[lang]}
        </p>
      </div>
    </a>
  );
}

export default function PartnerMarquee() {
  const { lang, t } = useLang();

  return (
    <section
      aria-label={t({
        vi: 'Sự kiện chúng tôi theo dõi',
        en: 'Events we follow',
        ko: '우리가 주목하는 이벤트',
        zh: '我们关注的赛事',
        es: 'Eventos que seguimos',
        fr: 'Les événements que nous suivons',
      })}
      className="overflow-hidden border-t-2 border-deep bg-sun py-6 md:py-7"
    >
      <p className="mx-auto mb-4 max-w-[1380px] px-5 font-serif text-[24px] font-medium leading-none text-deep md:px-8">
        {t({ vi: 'Sự kiện chúng tôi theo dõi', en: 'Events we follow', ko: '우리가 주목하는 이벤트', zh: '我们关注的赛事', es: 'Eventos que seguimos', fr: 'Les événements que nous suivons' })}
      </p>
      <div className="marquee-shell relative w-full overflow-hidden py-1">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-gradient-to-r from-sun to-transparent sm:w-20"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l from-sun to-transparent sm:w-20"
        />

        <div className="marquee-track">
          <div className="flex shrink-0 items-center gap-4 pr-4">
            {BRANDS.map((item) => (
              <BrandCard key={item.id} item={item} lang={lang} />
            ))}
          </div>
          <div className="flex shrink-0 items-center gap-4 pr-4 motion-reduce:hidden" aria-hidden="true">
            {BRANDS.map((item) => (
              <BrandCard key={`dup-${item.id}`} item={item} lang={lang} dup />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
