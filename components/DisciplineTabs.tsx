import React, { useEffect, useMemo, useRef, useState } from 'react';
import { COPY } from '../data/copy';
import { DISCIPLINES } from '../data/disciplines';
import { eventImage, EVENTS, KINDS, WellEvent } from '../data/events';
import { dateRange, toDay, today } from '../utils/dates';
import type { SportId } from '../utils/routes';
import { EventSocialLinks, KIND_THEME, placeOf } from './Calendar';
import { Go, useLang } from './Site';

type TabId = 'all' | SportId;

const SAVED_KEY = 'vietwell-saved-events';

function HeartIcon({ filled }: { filled: boolean }) {
  return (
    <svg viewBox="0 0 24 24" className="h-[19px] w-[19px]" aria-hidden="true" fill={filled ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.8">
      <path d="M12 20.5C4 15 3 11 3 8.5A4.7 4.7 0 0 1 12 6.5 4.700 4.700 0 0 1 21 8.500C21 11 20 15 12 20.500Z" />
    </svg>
  );
}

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
  const [failedImages, setFailedImages] = useState<Record<string, true>>({});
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

  return (
    <>
      <section
        aria-label={t({ vi: 'Khám phá theo bộ môn', en: 'Explore by sport', ko: '종목별로 탐색', zh: '按运动项目浏览', es: 'Explorar por deporte', fr: 'Explorer par sport' })}
        className="bg-mist pb-6 pt-10 md:pt-14"
      >
        <div className="mx-auto max-w-[1380px] px-5 md:px-8">
          <div className="grid grid-cols-2 gap-3 md:gap-4 lg:grid-cols-4 lg:gap-5">
            {DISCIPLINES.map((tab) => (
              <Go
                key={tab.id}
                id={`discipline-tab-${tab.id}`}
                to={{ kind: 'sport', lang, id: tab.id }}
                className="group flex flex-col overflow-hidden rounded-2xl border-2 border-deep bg-white text-left shadow-[3px_3px_0_#0F3D4A] transition-transform duration-150 hover:-translate-y-0.5 hover:shadow-[5px_5px_0_#0F3D4A] focus-visible:z-10 motion-reduce:transition-none md:rounded-3xl md:shadow-[4px_4px_0_#0F3D4A] md:hover:shadow-[6px_6px_0_#0F3D4A]"
              >
                <div className="relative hidden aspect-[16/10] w-full overflow-hidden border-b-2 border-deep bg-deep/10 md:block">
                  <img
                    src={tab.image}
                    alt={t(tab.imageAlt)}
                    referrerPolicy="no-referrer"
                    style={{ objectPosition: tab.focus }}
                    className="block h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col justify-center gap-0.5 bg-white px-4 py-3.5 transition-colors group-hover:bg-foam/60 md:justify-between md:gap-1 md:px-5 md:py-4">
                  <span className="hidden text-[11px] font-bold uppercase tracking-[0.08em] text-sea sm:block">
                    {t(tab.kicker)}
                  </span>
                  <span className="flex items-center justify-between gap-2 font-serif text-[clamp(18px,2vw,27px)] font-medium leading-[1.1] tracking-[-0.02em] text-deep">
                    <span>{t(tab.label)}</span>
                    <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0 text-deep/70 transition-transform group-hover:translate-x-0.5 group-hover:text-deep md:h-5 md:w-5" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M5 12h14M13 6l6 6-6 6" />
                    </svg>
                  </span>
                </div>
              </Go>
            ))}
          </div>
        </div>
      </section>

      <section
        id="highlight-events-carousel"
        aria-label={t({ vi: 'Sự kiện nổi bật', en: 'Highlight events', ko: '주목할 이벤트', zh: '精选活动', es: 'Eventos destacados', fr: 'Événements à la une' })}
        className="bg-mist pb-14 pt-6 text-deep md:pb-20 md:pt-8"
      >
        <div className="mx-auto max-w-[1380px] px-5 md:px-8">
          <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-4">
            <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
              <h2 className="font-serif text-[clamp(32px,3.6vw,48px)] font-medium leading-none tracking-[-0.025em] text-deep">
                {t({ vi: 'Sự kiện', en: 'Highlight', ko: '주목할', zh: '精选', es: 'Eventos', fr: 'Événements' })}{' '}
                <em className="text-sea">{t({ vi: 'nổi bật', en: 'events', ko: '이벤트', zh: '活动', es: 'destacados', fr: 'à la une' })}</em>
              </h2>
              <div role="group" aria-label={t(COPY.activity)} className="flex flex-wrap gap-2">
                <button
                  type="button"
                  aria-pressed={activeTab === 'all'}
                  onClick={() => setActiveTab('all')}
                  className={`min-h-[38px] whitespace-nowrap rounded-full border-2 border-deep px-4 text-[13px] font-semibold transition-transform duration-150 hover:-translate-y-0.5 motion-reduce:transition-none ${
                    activeTab === 'all'
                      ? 'bg-deep text-sand shadow-[2px_2px_0_#2F7280]'
                      : 'bg-white text-deep hover:bg-foam'
                  }`}
                >
                  {t({ vi: 'Tất cả', en: 'All', ko: '전체', zh: '全部', es: 'Todos', fr: 'Tous' })}
                </button>
                {DISCIPLINES.map((tab) => {
                  const on = activeTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      aria-pressed={on}
                      onClick={() => setActiveTab(tab.id)}
                      className={`min-h-[38px] whitespace-nowrap rounded-full border-2 border-deep px-4 text-[13px] font-semibold transition-transform duration-150 hover:-translate-y-0.5 motion-reduce:transition-none ${
                        on
                          ? `${tab.accent} text-deep shadow-[2px_2px_0_#0F3D4A]`
                          : 'bg-white text-deep hover:bg-foam'
                      }`}
                    >
                      {t(tab.label)}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                aria-label={t({ vi: 'Xem trước', en: 'Previous events', ko: '이전 이벤트', zh: '上一组活动', es: 'Eventos anteriores', fr: 'Événements précédents' })}
                onClick={() => scrollRail('left')}
                className="grid h-11 w-11 place-items-center rounded-xl border-2 border-deep bg-white text-deep shadow-[3px_3px_0_#0F3D4A] transition-transform duration-150 hover:-translate-y-0.5 hover:bg-sun active:translate-y-0.5 motion-reduce:transition-none"
              >
                <Chevron dir="left" />
              </button>
              <button
                type="button"
                aria-label={t({ vi: 'Xem tiếp', en: 'Next events', ko: '다음 이벤트', zh: '下一组活动', es: 'Siguientes eventos', fr: 'Événements suivants' })}
                onClick={() => scrollRail('right')}
                className="grid h-11 w-11 place-items-center rounded-xl border-2 border-deep bg-white text-deep shadow-[3px_3px_0_#0F3D4A] transition-transform duration-150 hover:-translate-y-0.5 hover:bg-sun active:translate-y-0.5 motion-reduce:transition-none"
              >
                <Chevron dir="right" />
              </button>
            </div>
          </div>

          <div
            ref={railRef}
            className="mt-7 flex snap-x snap-mandatory gap-5 overflow-x-auto pb-4 pr-2 pt-1"
            style={{ scrollbarWidth: 'thin' }}
          >
            {filteredEvents.map((e) => {
              const poster = eventImage(e);
              const isSaved = saved.includes(e.id);
              const theme = KIND_THEME[e.kind];
              return (
                <button
                  key={e.id}
                  type="button"
                  onClick={() => setSelectedEvent(e)}
                  className="group flex w-[80%] flex-none snap-start flex-col overflow-hidden rounded-3xl border-2 border-deep bg-white text-left shadow-[5px_5px_0_#0F3D4A] transition-transform duration-150 hover:-translate-y-1 hover:shadow-[7px_7px_0_#0F3D4A] motion-reduce:transition-none sm:w-[46%] lg:w-[calc(25%-15px)]"
                >
                  {/* Color-coded pass top bar */}
                  <div className={`flex items-center justify-between gap-2 border-b-2 border-deep px-4 py-2.5 ${theme.bg}`}>
                    <span className="truncate text-[11px] font-bold uppercase tracking-[0.08em] text-deep">
                      {dateRange(e, lang)}
                    </span>
                    {isSaved && (
                      <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full border border-deep bg-deep text-sun" aria-label={t(COPY.saved)}>
                        <HeartIcon filled />
                      </span>
                    )}
                  </div>

                  {/* Framed poster photo */}
                  <div className="p-3.5 pb-0">
                    <div className={`aspect-[4/3] w-full overflow-hidden rounded-2xl border-2 border-deep ${poster && !failedImages[poster.src] ? 'bg-deep/10' : theme.soft}`}>
                      {poster && !failedImages[poster.src] ? (
                        <img
                          src={poster.src}
                          alt={t(poster.alt)}
                          loading="lazy"
                          referrerPolicy="no-referrer"
                          style={{ objectPosition: poster.focus }}
                          onError={() => setFailedImages((prev) => ({ ...prev, [poster.src]: true }))}
                          className="block h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                        />
                      ) : (
                        <div className="flex h-full w-full flex-col items-center justify-center p-4 text-center text-deep">
                          <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-sea">{t(KINDS[e.kind])}</span>
                          <span className="mt-1.5 text-balance font-serif text-[20px] font-medium leading-tight">{e.short || e.name}</span>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Perforated divider */}
                  <div className="relative my-3.5 flex items-center" aria-hidden="true">
                    <span className="absolute -left-2.5 h-5 w-5 rounded-full border-2 border-deep bg-mist" />
                    <div className="w-full border-t-2 border-dashed border-deep/20" />
                    <span className="absolute -right-2.5 h-5 w-5 rounded-full border-2 border-deep bg-mist" />
                  </div>

                  <div className="flex flex-1 flex-col justify-between px-4 pb-4">
                    <div>
                      <p className="text-[11px] font-bold uppercase tracking-[0.08em] text-sea">
                        {t(KINDS[e.kind])} · {e.place || t(e.country)}
                        {e.tentative && <span className="ml-2 inline-block rounded-full border border-deep bg-white px-2 py-px text-[10px] font-bold normal-case tracking-normal text-deep">{t(COPY.tentative)}</span>}
                      </p>
                      <h3 className="mt-1 font-serif text-[22px] font-medium leading-[1.12] tracking-[-0.015em] text-deep group-hover:underline group-hover:decoration-2 group-hover:underline-offset-4">
                        {e.name}
                      </h3>
                    </div>
                    <span className="mt-3.5 inline-flex items-center gap-1.5 text-[13px] font-semibold text-deep">
                      {t({ vi: 'Xem chi tiết', en: 'View details', ko: '자세히 보기', zh: '查看详情', es: 'Ver ficha', fr: 'Voir la fiche' })}
                      <svg viewBox="0 0 24 24" className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M5 12h14M13 6l6 6-6 6" />
                      </svg>
                    </span>
                  </div>
                </button>
              );
            })}

            {activeSport?.guideImage && (
              <Go
                to={activeSport.guideRoute(lang)}
                className="group flex w-[80%] flex-none snap-start flex-col overflow-hidden rounded-3xl border-2 border-deep bg-white text-left shadow-[5px_5px_0_#0F3D4A] transition-transform duration-150 hover:-translate-y-1 hover:shadow-[7px_7px_0_#0F3D4A] motion-reduce:transition-none sm:w-[46%] lg:w-[calc(25%-15px)]"
              >
                <div className="flex items-center justify-between gap-2 border-b-2 border-deep bg-foam px-4 py-2.5">
                  <span className="text-[11px] font-bold uppercase tracking-[0.08em] text-deep">
                    {t({ vi: 'Bài viết hướng dẫn', en: 'Editorial guide', ko: '가이드', zh: '精选指南', es: 'Guía', fr: 'Guide' })}
                  </span>
                </div>
                <div className="p-3.5 pb-0">
                  <div className="aspect-[4/3] w-full overflow-hidden rounded-2xl border-2 border-deep bg-deep/10">
                    <img
                      src={activeSport.guideImage}
                      alt={activeSport.guideImageAlt ? t(activeSport.guideImageAlt) : ''}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      style={{ objectPosition: activeSport.guideFocus || '50% 25%' }}
                      className="block h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                </div>
                <div className="relative my-3.5 flex items-center" aria-hidden="true">
                  <span className="absolute -left-2.5 h-5 w-5 rounded-full border-2 border-deep bg-mist" />
                  <div className="w-full border-t-2 border-dashed border-deep/20" />
                  <span className="absolute -right-2.5 h-5 w-5 rounded-full border-2 border-deep bg-mist" />
                </div>
                <div className="flex flex-1 flex-col justify-between px-4 pb-4">
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-[0.08em] text-sea">
                      {t(activeSport.label)}
                    </p>
                    <h3 className="mt-1 font-serif text-[22px] font-medium leading-[1.12] tracking-[-0.015em] text-deep group-hover:underline group-hover:decoration-2 group-hover:underline-offset-4">
                      {t(activeSport.guideLabel)}
                    </h3>
                  </div>
                  <span className="mt-3.5 inline-flex items-center gap-1.5 text-[13px] font-semibold text-deep">
                    {t(COPY.readStory)}
                    <svg viewBox="0 0 24 24" className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M5 12h14M13 6l6 6-6 6" />
                    </svg>
                  </span>
                </div>
              </Go>
            )}
          </div>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t-2 border-dashed border-deep/20 pt-5">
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
        const photo = eventImage(selectedEvent);
        const isSaved = saved.includes(selectedEvent.id);
        const theme = KIND_THEME[selectedEvent.kind];
        return (
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="event-poster-modal-title"
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#0C2B34]/70 p-4 backdrop-blur-sm"
            onClick={() => setSelectedEvent(null)}
          >
            <div
              className="relative max-h-[90vh] w-full max-w-[540px] overflow-y-auto rounded-3xl border-2 border-deep bg-white text-deep shadow-[10px_10px_0_#0F3D4A]"
              onClick={(e) => e.stopPropagation()}
            >
              <div className={`flex items-center justify-between gap-3 border-b-2 border-deep px-5 py-3 ${theme.bg}`}>
                <span className="text-[11px] font-bold uppercase tracking-[0.12em] text-deep">
                  {dateRange(selectedEvent, lang)} · {t(KINDS[selectedEvent.kind])}
                </span>
                <button
                  type="button"
                  aria-label={t({ vi: 'Đóng', en: 'Close', ko: '닫기', zh: '关闭', es: 'Cerrar', fr: 'Fermer' })}
                  onClick={() => setSelectedEvent(null)}
                  className="grid h-9 w-9 shrink-0 place-items-center rounded-full border-2 border-deep bg-white text-deep transition-colors hover:bg-deep hover:text-sun"
                >
                  <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
                    <path d="M6 6l12 12M18 6L6 18" />
                  </svg>
                </button>
              </div>
              <div className="p-5 pb-0">
                <div className={`aspect-[16/10] w-full overflow-hidden rounded-2xl border-2 border-deep ${photo && !failedImages[photo.src] ? 'bg-deep/10' : theme.soft}`}>
                  {photo && !failedImages[photo.src] ? (
                    <img
                      src={photo.src}
                      alt={t(photo.alt)}
                      referrerPolicy="no-referrer"
                      style={{ objectPosition: photo.focus }}
                      onError={() => setFailedImages((prev) => ({ ...prev, [photo.src]: true }))}
                      className="block h-full w-full object-cover"
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center p-6 text-center text-deep">
                      <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-sea">{t(KINDS[selectedEvent.kind])}</span>
                      <span className="mt-2 text-balance font-serif text-[28px] font-medium leading-tight">{selectedEvent.name}</span>
                      {selectedEvent.place && <span className="mt-2 text-[13px] font-semibold text-deep/70">{selectedEvent.place}</span>}
                    </div>
                  )}
                </div>
              </div>
              <div className="relative my-5 flex items-center" aria-hidden="true">
                <div className="w-full border-t-2 border-dashed border-deep/25" />
              </div>
              <div className="px-6 pb-6 md:px-7 md:pb-7">
                <h3 id="event-poster-modal-title" className="font-serif text-[32px] font-medium leading-[1.08] tracking-[-0.02em] text-deep">
                  {selectedEvent.name}
                </h3>
                <p className="mt-2 text-[15px] font-semibold text-sea">
                  {placeOf(selectedEvent, lang)}
                  {selectedEvent.tentative && <span className="ml-2 inline-block rounded-full border border-deep bg-white px-2 py-px text-[10px] font-bold normal-case tracking-normal text-deep">{t(COPY.tentative)}</span>}
                </p>
                <p className="mb-5 mt-3 text-[15px] leading-relaxed text-deep/85">{t(selectedEvent.about)}</p>
                <div className="flex flex-wrap gap-2.5 text-[14px]">
                  {!selectedEvent.url && selectedEvent.listing && (
                    <a href={selectedEvent.listing} target="_blank" rel="noopener noreferrer" className="btn-line">
                      {t(COPY.seeListing)}
                    </a>
                  )}
                  {selectedEvent.url && (
                    <a
                      href={selectedEvent.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn"
                    >
                      {t({
                        vi: 'Xem thông tin chính thức',
                        en: 'Official event info',
                        ko: '공식 정보 보기',
                        zh: '查看官方信息',
                        es: 'Información oficial',
                        fr: 'Infos officielles',
                      })}
                    </a>
                  )}
                  <button
                    type="button"
                    aria-pressed={isSaved}
                    onClick={() => toggleSave(selectedEvent.id)}
                    className={isSaved ? 'btn-sun' : 'btn-line'}
                  >
                    <HeartIcon filled={isSaved} />
                    {t(isSaved ? COPY.saved : COPY.save)}
                  </button>
                </div>
                {selectedEvent.socials && selectedEvent.socials.length > 0 && (
                  <div className="mt-5 border-t-2 border-dashed border-deep/15 pt-4">
                    <p className="mb-2.5 text-[11px] font-bold uppercase tracking-[0.1em] text-deep/65">
                      {t({
                        vi: 'Kênh chính thức',
                        en: 'Official channels',
                        ko: '공식 채널',
                        zh: '官方渠道',
                        es: 'Canales oficiales',
                        fr: 'Réseaux officiels',
                      })}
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
