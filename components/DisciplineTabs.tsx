import React, { useEffect, useMemo, useRef, useState } from 'react';
import { COPY } from '../data/copy';
import { DISCIPLINES } from '../data/disciplines';
import { EVENTS, KINDS, WellEvent } from '../data/events';
import { dateRange, toDay, today } from '../utils/dates';
import type { SportId } from '../utils/routes';
import { EventSocialLinks, KIND_THEME, placeOf } from './Calendar';
import { EventCard, EventPhoto, HeartIcon, TentativeBadge } from './EventCard';
import { Go, SportIcon, useLang } from './Site';
import { ArrowRight } from './Tiles';

type TabId = 'all' | SportId;

const h2 = 'text-balance text-[clamp(40px,5.6vw,80px)] leading-[1.02] tracking-[-0.035em]';
const SAVED_KEY = 'vietwell-saved-events';

function Chevron({ dir }: { dir: 'left' | 'right' }) {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <path d={dir === 'left' ? 'M15 6l-6 6 6 6' : 'M9 6l6 6-6 6'} />
    </svg>
  );
}

export default function DisciplineTabs() {
  const { lang, t } = useLang();
  const [activeTab, setActiveTab] = useState<TabId>('all');
  const [selectedEvent, setSelectedEvent] = useState<WellEvent | null>(null);
  const [saved, setSaved] = useState<string[]>([]);
  const railRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    try {
      const stored = JSON.parse(localStorage.getItem(SAVED_KEY) || '[]');
      if (Array.isArray(stored)) setSaved(stored.filter((id) => EVENTS.some((e) => e.id === id)));
    } catch { /* private browsing */ }
  }, []);

  useEffect(() => {
    if (!selectedEvent) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setSelectedEvent(null); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selectedEvent]);

  const toggleSave = (id: string) => {
    const next = saved.includes(id) ? saved.filter((x) => x !== id) : [...saved, id];
    setSaved(next);
    try { localStorage.setItem(SAVED_KEY, JSON.stringify(next)); } catch { /* private browsing */ }
  };

  const upcoming = useMemo(() => EVENTS.filter((e) => e.inVietnam && toDay(e.end) >= today()), []);
  const activeSport = DISCIPLINES.find((tab) => tab.id === activeTab);
  const filteredEvents = useMemo(
    () => (activeSport ? upcoming.filter((e) => activeSport.eventKinds.includes(e.kind)) : upcoming),
    [activeSport, upcoming],
  );

  useEffect(() => {
    railRef.current?.scrollTo({ left: 0, behavior: 'smooth' });
  }, [activeTab]);

  const scrollRail = (dir: 'left' | 'right') => {
    const rail = railRef.current;
    if (!rail) return;
    const amount = Math.max(300, Math.round(rail.clientWidth * 0.8));
    rail.scrollBy({ left: dir === 'left' ? -amount : amount, behavior: 'smooth' });
  };

  const closeLabel = t({ vi: 'Đóng', en: 'Close', ko: '닫기', zh: '关闭', es: 'Cerrar', fr: 'Fermer' });

  return (
    <>
      <section
        aria-label={t({ vi: 'Khám phá theo bộ môn', en: 'Explore by sport', ko: '종목별로 탐색', zh: '按运动项目浏览', es: 'Explorar por deporte', fr: 'Explorer par sport' })}
        className="pt-14 md:pt-20"
      >
        <div className="mx-auto max-w-[1380px] px-3.5 md:px-8">
          <h2 className={`${h2} px-1.5 md:px-0`}>{t(COPY.pickSport)}</h2>
          <div className="mt-6 grid grid-cols-2 gap-2.5 md:mt-9 md:grid-cols-3 md:gap-4 lg:grid-cols-5">
            {DISCIPLINES.map((tab, i) => (
              <Go
                key={tab.id}
                id={`discipline-tab-${tab.id}`}
                to={{ kind: 'sport', lang, id: tab.id }}
                className={`group flex flex-col rounded-[28px] p-2.5 md:rounded-[32px] md:p-3 ${i === 0 ? 'col-span-2 md:col-span-1' : ''} ${tab.accent}`}
              >
                <img
                  src={tab.image}
                  alt={t(tab.imageAlt)}
                  referrerPolicy="no-referrer"
                  style={{ objectPosition: tab.focus }}
                  onError={(e) => { e.currentTarget.style.visibility = 'hidden'; }}
                  className="block h-[116px] w-full rounded-[20px] object-cover md:h-[200px] md:rounded-[22px]"
                />
                <span className="flex flex-1 flex-col justify-between gap-4 px-1.5 pb-1.5 pt-3.5 md:gap-7 md:px-3 md:pb-3 md:pt-5">
                  <SportIcon id={tab.id} className="h-11 w-11 md:h-[68px] md:w-[68px]" />
                  <span>
                    <span className="block font-display text-[clamp(21px,2.3vw,32px)] font-extrabold leading-[1.08] tracking-[-0.025em] decoration-[3px] underline-offset-4 group-hover:underline">{t(tab.label)}</span>
                    <span className="mt-1.5 block text-[15px] font-medium leading-snug md:text-[16px]">{t(tab.kicker)}</span>
                  </span>
                </span>
              </Go>
            ))}
          </div>
        </div>
      </section>

      <section
        id="highlight-events-carousel"
        aria-label={t({ vi: 'Sự kiện nổi bật', en: 'Highlight events', ko: '주목할 이벤트', zh: '精选活动', es: 'Eventos destacados', fr: 'Événements à la une' })}
        className="pb-16 pt-16 md:pb-24 md:pt-24"
      >
        <div className="mx-auto max-w-[1380px] px-5 md:px-8">
          <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-4">
            <h2 className={h2}>
              {t({ vi: 'Sự kiện', en: 'Highlight', ko: '주목할', zh: '精选', es: 'Eventos', fr: 'Événements' })}{' '}
              {t({ vi: 'nổi bật', en: 'events', ko: '이벤트', zh: '活动', es: 'destacados', fr: 'à la une' })}
            </h2>
            <div className="hidden gap-2.5 sm:flex">
              <button
                type="button"
                aria-label={t({ vi: 'Xem trước', en: 'Previous events', ko: '이전 이벤트', zh: '上一组活动', es: 'Eventos anteriores', fr: 'Événements précédents' })}
                onClick={() => scrollRail('left')}
                className="round-btn"
              >
                <Chevron dir="left" />
              </button>
              <button
                type="button"
                aria-label={t({ vi: 'Xem tiếp', en: 'Next events', ko: '다음 이벤트', zh: '下一组活动', es: 'Siguientes eventos', fr: 'Événements suivants' })}
                onClick={() => scrollRail('right')}
                className="round-btn"
              >
                <Chevron dir="right" />
              </button>
            </div>
          </div>

          <div role="group" aria-label={t(COPY.activity)} className="mt-6 flex flex-wrap gap-2">
            <button type="button" aria-pressed={activeTab === 'all'} onClick={() => setActiveTab('all')} className={`chip ${activeTab === 'all' ? 'bg-deep text-white ring-deep' : 'chip-off'}`}>
              {t({ vi: 'Tất cả', en: 'All', ko: '전체', zh: '全部', es: 'Todos', fr: 'Tous' })}
            </button>
            {DISCIPLINES.map((tab) => (
              <button key={tab.id} type="button" aria-pressed={activeTab === tab.id} onClick={() => setActiveTab(tab.id)} className={`chip ${activeTab === tab.id ? `chip-on ${tab.accent}` : 'chip-off'}`}>
                {t(tab.label)}
              </button>
            ))}
          </div>

          <div ref={railRef} className="-mx-5 mt-7 flex snap-x snap-mandatory scroll-px-5 gap-4 overflow-x-auto px-5 pb-5 pt-1 md:-mx-8 md:scroll-px-8 md:gap-5 md:px-8" style={{ scrollbarWidth: 'thin' }}>
            {filteredEvents.map((e) => (
              <EventCard
                key={e.id}
                event={e}
                place={e.place || t(e.country)}
                saved={saved.includes(e.id)}
                onSave={() => toggleSave(e.id)}
                onOpen={() => setSelectedEvent(e)}
                className="w-[82%] flex-none snap-start sm:w-[46%] lg:w-[calc(25%-15px)]"
              />
            ))}

            {activeSport?.guideImage && (
              <Go to={activeSport.guideRoute(lang)} className="group flex w-[82%] flex-none snap-start flex-col rounded-[32px] bg-aqua p-3 sm:w-[46%] lg:w-[calc(25%-15px)]">
                <img
                  src={activeSport.guideImage}
                  alt={activeSport.guideImageAlt ? t(activeSport.guideImageAlt) : ''}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  style={{ objectPosition: activeSport.guideFocus || '50% 25%' }}
                  className="block h-[190px] w-full rounded-[22px] object-cover"
                />
                <span className="flex flex-1 flex-col px-3 pb-3 pt-4">
                  <span className="text-[15px] font-semibold">{t({ vi: 'Bài viết hướng dẫn', en: 'Editorial guide', ko: '가이드', zh: '精选指南', es: 'Guía', fr: 'Guide' })}</span>
                  <span className="mt-2 font-display text-[28px] font-extrabold leading-[1.08] tracking-[-0.03em] decoration-[3px] underline-offset-4 group-hover:underline">{t(activeSport.guideLabel)}</span>
                  <span className="mt-auto flex items-center justify-between pt-4 text-[16px] font-semibold">{t(COPY.readStory)}<ArrowRight /></span>
                </span>
              </Go>
            )}
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-3">
            <Go to={{ kind: 'events', lang }} className="btn">
              {t({ vi: 'Xem toàn bộ lịch sự kiện', en: 'Open full events calendar', ko: '전체 이벤트 달력 보기', zh: '查看完整活动日历', es: 'Abrir calendario completo', fr: 'Ouvrir le calendrier complet' })}
            </Go>
            {activeSport && (
              <Go to={activeSport.guideRoute(lang)} className="btn-line">
                {t(activeSport.guideLabel)}
              </Go>
            )}
          </div>
        </div>
      </section>

      {selectedEvent && (() => {
        const isSaved = saved.includes(selectedEvent.id);
        return (
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="event-poster-modal-title"
            className="fixed inset-0 z-50 flex items-center justify-center bg-deep/75 p-3.5"
            onClick={() => setSelectedEvent(null)}
          >
            <div
              className={`relative max-h-[92vh] w-full max-w-[560px] overflow-y-auto rounded-[36px] p-3 text-deep ${KIND_THEME[selectedEvent.kind].bg}`}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                autoFocus
                aria-label={closeLabel}
                onClick={() => setSelectedEvent(null)}
                className="absolute right-5 top-5 z-10 grid h-12 w-12 place-items-center rounded-full bg-white transition-colors hover:bg-deep hover:text-white"
              >
                <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round">
                  <path d="M6 6l12 12M18 6L6 18" />
                </svg>
              </button>
              <EventPhoto event={selectedEvent} className="aspect-[16/10]" />
              <div className="px-3 pb-4 pt-5 md:px-5">
                <p className="font-display text-[46px] font-extrabold leading-none tracking-[-0.04em]">{dateRange(selectedEvent, lang)}</p>
                <h3 id="event-poster-modal-title" className="mt-3 text-[28px] leading-[1.1] tracking-[-0.025em]">{selectedEvent.name}</h3>
                <p className="mt-2 text-[17px] font-semibold">{placeOf(selectedEvent, lang)} · {t(KINDS[selectedEvent.kind])}</p>
                {selectedEvent.tentative && <p className="mt-2"><TentativeBadge /></p>}
                <p className="mt-3 text-[17px] leading-relaxed">{t(selectedEvent.about)}</p>
                <div className="mt-5 flex flex-wrap gap-2.5">
                  {selectedEvent.url && (
                    <a href={selectedEvent.url} target="_blank" rel="noopener noreferrer" className="btn">
                      {t({ vi: 'Xem thông tin chính thức', en: 'Official event info', ko: '공식 정보 보기', zh: '查看官方信息', es: 'Información oficial', fr: 'Infos officielles' })}
                    </a>
                  )}
                  {!selectedEvent.url && selectedEvent.listing && (
                    <a href={selectedEvent.listing} target="_blank" rel="noopener noreferrer" className="btn">{t(COPY.seeListing)}</a>
                  )}
                  <button type="button" aria-pressed={isSaved} onClick={() => toggleSave(selectedEvent.id)} className="btn bg-white text-deep hover:bg-mist">
                    <HeartIcon filled={isSaved} />
                    {t(isSaved ? COPY.saved : COPY.save)}
                  </button>
                </div>
                {selectedEvent.socials && selectedEvent.socials.length > 0 && (
                  <div className="mt-6">
                    <p className="mb-2.5 text-[15px] font-semibold">
                      {t({ vi: 'Kênh chính thức', en: 'Official channels', ko: '공식 채널', zh: '官方渠道', es: 'Canales oficiales', fr: 'Réseaux officiels' })}
                    </p>
                    <EventSocialLinks socials={selectedEvent.socials} />
                  </div>
                )}
              </div>
            </div>
          </div>
        );
      })()}
    </>
  );
}
