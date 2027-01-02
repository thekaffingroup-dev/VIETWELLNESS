import React, { useEffect, useMemo, useRef, useState } from 'react';
import { COPY } from '../data/copy';
import { EVENTS, EventSocial, Kind, KINDS, WellEvent } from '../data/events';
import { dateRange, firstDayOf, fromDay, monthName, monthOf, toDay, today, yearOf } from '../utils/dates';
import { pickText, type Lang } from '../utils/routes';
import { EventPhoto, HeartIcon, TentativeBadge } from './EventCard';
import { Go, Title, useLang } from './Site';

type View = 'all' | 'saved';

const MONTHS_SHOWN = 12;
const SAVED_KEY = 'vietwell-saved-events';

export const KIND_THEME: Record<Kind, { bg: string; soft: string }> = {
  running: { bg: 'bg-run', soft: 'bg-run/25' },
  trail: { bg: 'bg-leaf', soft: 'bg-leaf/30' },
  hyrox: { bg: 'bg-sun', soft: 'bg-sun/30' },
  pickleball: { bg: 'bg-pool', soft: 'bg-pool/25' },
  triathlon: { bg: 'bg-rose', soft: 'bg-rose/35' },
  wellness: { bg: 'bg-lilac', soft: 'bg-lilac/40' },
};

export const placeOf = (e: WellEvent, lang: Lang) => {
  const country = pickText(e.country, lang);
  return e.place ? `${e.place}, ${country}` : country;
};

/** Months from now (or from the first event) onwards, keeping only months with events. */
function shownMonths(): number[] {
  const eventMonths = Array.from(new Set(EVENTS.flatMap((e) => [monthOf(toDay(e.start)), monthOf(toDay(e.end))]))).sort((a, b) => a - b);
  if (eventMonths.length === 0) return [monthOf(today())];
  const upcoming = eventMonths.filter((m) => m >= monthOf(today()));
  return (upcoming.length > 0 ? upcoming : eventMonths).slice(0, MONTHS_SHOWN);
}

/** Compact day badge for a ticket stub (e.g. "08–10" or "17"). */
function compactDay(e: WellEvent): string {
  const s = fromDay(toDay(e.start));
  const en = fromDay(toDay(e.end));
  const sd = String(s.getUTCDate()).padStart(2, '0');
  const ed = String(en.getUTCDate()).padStart(2, '0');
  if (e.start === e.end) return sd;
  if (s.getUTCMonth() === en.getUTCMonth()) return `${sd}–${ed}`;
  return `${sd}/${s.getUTCMonth() + 1}–${ed}/${en.getUTCMonth() + 1}`;
}

function shortMonthTag(m: number, lang: Lang): string {
  const num = String((m % 12) + 1).padStart(2, '0');
  if (lang === 'vi') return `THG ${num}`;
  if (lang === 'ko') return `${(m % 12) + 1}월`;
  if (lang === 'zh') return `${(m % 12) + 1}月`;
  const names = {
    en: ['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN', 'JUL', 'AUG', 'SEP', 'OCT', 'NOV', 'DEC'],
    es: ['ENE', 'FEB', 'MAR', 'ABR', 'MAY', 'JUN', 'JUL', 'AGO', 'SEP', 'OCT', 'NOV', 'DIC'],
    fr: ['JAN', 'FÉV', 'MAR', 'AVR', 'MAI', 'JUIN', 'JUIL', 'AOÛ', 'SEP', 'OCT', 'NOV', 'DÉC'],
  };
  return names[lang][m % 12];
}

function ArrowUpRight() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinecap="round" strokeLinejoin="round">
      <path d="M7 17L17 7M9 7h8v8" />
    </svg>
  );
}

function SparkleIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3Z" />
      <path d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8L19 15Z" />
    </svg>
  );
}

function PinIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-3.5 w-3.5 shrink-0" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 21s-6.5-5.6-6.5-10.5a6.5 6.5 0 0 1 13 0C18.5 15.4 12 21 12 21Z" />
      <circle cx="12" cy="10.5" r="2.2" />
    </svg>
  );
}

const SOCIAL_LABELS: Record<EventSocial['platform'], string> = {
  facebook: 'Facebook',
  instagram: 'Instagram',
  youtube: 'YouTube',
  tiktok: 'TikTok',
};

export function SocialIcon({ platform }: { platform: EventSocial['platform'] }) {
  if (platform === 'facebook') {
    return (
      <svg viewBox="0 0 24 24" className="h-[18px] w-[18px] shrink-0" aria-hidden="true" fill="currentColor">
        <path d="M13.5 21v-7.5H16l.4-3h-2.9V8.6c0-.9.3-1.5 1.5-1.5h1.5V4.4c-.3 0-1.2-.1-2.2-.1-2.2 0-3.7 1.3-3.7 3.8v2.4H8v3h2.6V21h2.9Z" />
      </svg>
    );
  }
  if (platform === 'instagram') {
    return (
      <svg viewBox="0 0 24 24" className="h-[18px] w-[18px] shrink-0" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2">
        <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.2" cy="6.8" r="1" fill="currentColor" stroke="none" />
      </svg>
    );
  }
  if (platform === 'youtube') {
    return (
      <svg viewBox="0 0 24 24" className="h-[18px] w-[18px] shrink-0" aria-hidden="true" fill="currentColor">
        <path d="M21.6 7.2a2.8 2.8 0 0 0-2-2C17.8 4.7 12 4.7 12 4.7s-5.8 0-7.6.5a2.8 2.8 0 0 0-2 2A29 29 0 0 0 2 12a29 29 0 0 0 .4 4.8 2.8 2.8 0 0 0 2 2c1.8.5 7.6.5 7.6.5s5.8 0 7.6-.5a2.8 2.8 0 0 0 2-2A29 29 0 0 0 22 12a29 29 0 0 0-.4-4.8ZM10 15.2V8.8L15.4 12 10 15.2Z" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" className="h-[18px] w-[18px] shrink-0" aria-hidden="true" fill="currentColor">
      <path d="M16.6 5.8A4.1 4.1 0 0 1 15 2.5h-3v12.8a2.3 2.3 0 1 1-1.6-2.2V10a5.3 5.3 0 1 0 4.6 5.3V9a7 7 0 0 0 4 1.2v-3a4 4 0 0 1-2.4-1.4Z" />
    </svg>
  );
}

export function EventSocialLinks({ socials, className = '' }: { socials?: EventSocial[]; className?: string }) {
  if (!socials || socials.length === 0) return null;
  return (
    <div className={`flex flex-wrap items-center gap-2 ${className}`}>
      {socials.map((s) => (
        <a
          key={s.platform}
          href={s.url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={SOCIAL_LABELS[s.platform]}
          title={SOCIAL_LABELS[s.platform]}
          className="grid h-12 w-12 place-items-center rounded-full bg-white text-deep transition-colors duration-150 hover:bg-deep hover:text-white motion-reduce:transition-none"
        >
          <SocialIcon platform={s.platform} />
        </a>
      ))}
    </div>
  );
}

function countdownLabel(e: WellEvent, lang: Lang): string {
  const diff = toDay(e.start) - today();
  const endDiff = toDay(e.end) - today();
  if (diff <= 0 && endDiff >= 0) {
    return {
      vi: 'Đang diễn ra!',
      en: 'Happening now!',
      ko: '진행 중!',
      zh: '正在进行！',
      es: '¡En curso!',
      fr: 'En cours !',
    }[lang];
  }
  if (endDiff < 0) {
    return {
      vi: 'Đã kết thúc',
      en: 'Finished',
      ko: '종료됨',
      zh: '已结束',
      es: 'Finalizado',
      fr: 'Terminé',
    }[lang];
  }
  if (diff === 1) {
    return {
      vi: 'Ngày mai',
      en: 'Tomorrow',
      ko: '내일',
      zh: '明天',
      es: 'Mañana',
      fr: 'Demain',
    }[lang];
  }
  switch (lang) {
    case 'vi': return `Còn ${diff} ngày`;
    case 'ko': return `D-${diff}`;
    case 'zh': return `还有 ${diff} 天`;
    case 'es': return `En ${diff} días`;
    case 'fr': return `Dans ${diff} j`;
    default: return `In ${diff} days`;
  }
}

export default function Calendar({ heading = true }: { heading?: boolean }) {
  const { lang, t } = useLang();
  const months = useMemo(shownMonths, []);
  const [view, setView] = useState<View>('all');
  const [activeMonth, setActiveMonth] = useState<number>(() => months[0]);
  const [kind, setKind] = useState<Kind | 'all'>('all');
  const [selectedId, setSelectedId] = useState('');
  const [saved, setSaved] = useState<string[]>([]);
  const [justSaved, setJustSaved] = useState('');
  const detailRef = useRef<HTMLElement>(null);

  useEffect(() => {
    try {
      const stored = JSON.parse(localStorage.getItem(SAVED_KEY) || '[]');
      if (Array.isArray(stored)) setSaved(stored.filter((id) => EVENTS.some((e) => e.id === id)));
    } catch { /* private browsing */ }
  }, []);

  const toggleSave = (id: string) => {
    const adding = !saved.includes(id);
    const next = adding ? [...saved, id] : saved.filter((x) => x !== id);
    setSaved(next);
    if (adding) {
      setJustSaved(id);
      window.setTimeout(() => setJustSaved((curr) => (curr === id ? '' : curr)), 350);
    }
    try { localStorage.setItem(SAVED_KEY, JSON.stringify(next)); } catch { /* private browsing */ }
  };

  const firstShown = firstDayOf(months[0]);

  const filteredEvents = useMemo(() => {
    return EVENTS
      .filter((e) => e.inVietnam)
      .filter((e) => toDay(e.end) >= firstShown)
      .filter((e) => kind === 'all' || e.kind === kind)
      .filter((e) => view === 'all' || saved.includes(e.id))
      .sort((a, b) => a.start.localeCompare(b.start) || a.end.localeCompare(b.end));
  }, [firstShown, kind, view, saved]);

  const monthIndex = Math.max(0, months.indexOf(activeMonth));

  const groupedByMonth = useMemo(() => {
    const targetMonths = view === 'saved' ? months : [activeMonth];
    return targetMonths
      .map((m) => ({
        month: m,
        year: yearOf(m),
        events: filteredEvents
          .filter((e) => toDay(e.start) < firstDayOf(m + 1) && toDay(e.end) >= firstDayOf(m))
          .sort((a, b) => a.start.localeCompare(b.start)),
      }))
      .filter((group) => group.events.length > 0);
  }, [months, activeMonth, view, filteredEvents]);

  const visibleEvents = useMemo(
    () => groupedByMonth.flatMap((g) => g.events),
    [groupedByMonth],
  );

  const upcomingDefault = visibleEvents.find((e) => toDay(e.end) >= today());
  const selected = visibleEvents.find((e) => e.id === selectedId) || upcomingDefault || visibleEvents[0];

  const countLabel = (n: number) => {
    switch (lang) {
      case 'vi': return `${n} sự kiện`;
      case 'ko': return `${n}개 이벤트`;
      case 'zh': return `${n} 场活动`;
      case 'es': return `${n} ${n === 1 ? 'evento' : 'eventos'}`;
      case 'fr': return `${n} ${n === 1 ? 'événement' : 'événements'}`;
      default: return `${n} ${n === 1 ? 'event' : 'events'}`;
    }
  };

  /** On a phone the details sit below the list, so bring them into view. */
  const choose = (id: string) => {
    setSelectedId(id);
    if (window.innerWidth < 1024) window.requestAnimationFrame(() => detailRef.current?.scrollIntoView({ block: 'start' }));
  };

  const resetFilters = () => {
    setKind('all');
    setView('all');
  };

  const stepMonth = (delta: number) => {
    const next = months[Math.min(months.length - 1, Math.max(0, monthIndex + delta))];
    if (next !== undefined) setActiveMonth(next);
  };

  const pickSurprise = () => {
    const pool = EVENTS.filter((e) => e.inVietnam && toDay(e.end) >= firstShown);
    if (pool.length === 0) return;
    const candidates = pool.length > 1 ? pool.filter((e) => e.id !== selected?.id) : pool;
    const pick = candidates[Math.floor(Math.random() * candidates.length)];
    setView('all');
    setKind('all');
    setActiveMonth(monthOf(toDay(pick.start)));
    setSelectedId(pick.id);
  };

  const availableKinds = useMemo(
    () => (Object.keys(KINDS) as Kind[]).filter((k) => EVENTS.some((e) => e.kind === k)),
    [],
  );

  const L = {
    byMonth: { vi: 'Theo tháng', en: 'By month', ko: '월별', zh: '按月份', es: 'Por mes', fr: 'Par mois' },
    prevMonth: { vi: 'Tháng trước', en: 'Previous month', ko: '이전 달', zh: '上个月', es: 'Mes anterior', fr: 'Mois précédent' },
    nextMonth: { vi: 'Tháng sau', en: 'Next month', ko: '다음 달', zh: '下个月', es: 'Mes siguiente', fr: 'Mois suivant' },
    surprise: { vi: 'Chọn ngẫu nhiên', en: 'Surprise me', ko: '랜덤 추천', zh: '随机挑一个', es: 'Sorpréndeme', fr: 'Au hasard' },
    schedule: { vi: 'Lịch sự kiện', en: 'Lineup', ko: '라인업', zh: '活动排期', es: 'Agenda', fr: 'Programme' },
    officialChannels: { vi: 'Kênh chính thức', en: 'Official channels', ko: '공식 채널', zh: '官方渠道', es: 'Canales oficiales', fr: 'Réseaux officiels' },
    viewEvent: { vi: 'Xem thông tin chính thức', en: 'Official event info', ko: '공식 정보 보기', zh: '查看官方信息', es: 'Información oficial', fr: 'Infos officielles' },
  };

  return (
    <section className="bg-mist">
      <div className="mx-auto max-w-[1380px] px-3.5 py-16 md:px-8 md:py-24">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-x-8 gap-y-5 px-1.5 md:px-0">
          <div className="max-w-3xl flex-[1_1_360px]">
            {heading && (
              <h2 className="text-balance text-[clamp(40px,5.6vw,80px)] leading-[1.02] tracking-[-0.035em]">
                <Title {...COPY.whatsOn} />
              </h2>
            )}
            <p className={`${heading ? 'mt-4' : ''} max-w-[34em] text-[17px] leading-relaxed md:text-[19px]`}>{t(COPY.pick)}</p>
          </div>
          <button type="button" onClick={pickSurprise} className="btn-fruit">
            <SparkleIcon />
            <span>{t(L.surprise)}</span>
          </button>
        </div>

        <div className="grid grid-cols-1 items-start gap-5 lg:grid-cols-[minmax(0,1.18fr)_minmax(340px,0.94fr)]">
          {/* Events, one month at a time */}
          <div className="min-w-0 rounded-[32px] bg-white p-4 md:p-7">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h3 className="text-[30px] leading-none tracking-[-0.03em] md:text-[36px]">{t(L.schedule)} {yearOf(activeMonth)}</h3>
              <div role="group" aria-label={t(COPY.view)} className="inline-flex rounded-full bg-mist p-1">
                {([['all', t(L.byMonth)], ['saved', `${t(COPY.saved)}${saved.length > 0 ? ` (${saved.length})` : ''}`]] as const).map(([id, label]) => (
                  <button
                    key={id}
                    type="button"
                    aria-pressed={view === id}
                    onClick={() => setView(id)}
                    className={`min-h-[42px] rounded-full px-4 text-[15px] font-semibold tabular-nums transition-colors ${view === id ? 'bg-deep text-white' : 'hover:bg-white'}`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>

            {view === 'all' && (() => {
              const activeCount = filteredEvents.filter(
                (e) => toDay(e.start) < firstDayOf(activeMonth + 1) && toDay(e.end) >= firstDayOf(activeMonth),
              ).length;
              return (
                <div role="group" aria-label={t(COPY.month)} className="mt-5 flex items-center justify-between gap-3 rounded-[30px] bg-aqua p-2.5">
                  <button type="button" aria-label={t(L.prevMonth)} disabled={monthIndex <= 0} onClick={() => stepMonth(-1)} className="round-btn">
                    <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"><path d="M15 6l-6 6 6 6" /></svg>
                  </button>
                  <div className="flex min-w-0 flex-1 flex-col items-center text-center" aria-live="polite">
                    <span className="font-display text-[28px] font-extrabold leading-none tracking-[-0.03em] sm:text-[34px]">{monthName(activeMonth, lang)} {yearOf(activeMonth)}</span>
                    <span className="mt-1.5 text-[15px] font-semibold tabular-nums">{countLabel(activeCount)}</span>
                  </div>
                  <button type="button" aria-label={t(L.nextMonth)} disabled={monthIndex >= months.length - 1} onClick={() => stepMonth(1)} className="round-btn">
                    <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"><path d="M9 6l6 6-6 6" /></svg>
                  </button>
                </div>
              );
            })()}

            <div role="group" aria-label={t(COPY.activity)} className="mt-4 flex flex-wrap gap-2">
              <button type="button" aria-pressed={kind === 'all'} onClick={() => setKind('all')} className={`chip ${kind === 'all' ? 'bg-deep text-white ring-deep' : 'chip-off'}`}>
                {t(COPY.allActivities)}
              </button>
              {availableKinds.map((k) => (
                <button key={k} type="button" aria-pressed={kind === k} onClick={() => setKind(k)} className={`chip ${kind === k ? `chip-on ${KIND_THEME[k].bg}` : 'chip-off'}`}>
                  <span aria-hidden="true" className={`mr-2 h-3 w-3 rounded-full ${kind === k ? 'bg-deep' : KIND_THEME[k].bg}`} />
                  {t(KINDS[k])}
                </button>
              ))}
            </div>

            <div className="mt-5 space-y-6">
              {groupedByMonth.map(({ month, year, events }) => (
                <div key={month}>
                  {view === 'saved' && (
                    <div className="mb-3 flex items-baseline justify-between gap-2 px-1">
                      <h4 className="font-display text-[26px] font-extrabold leading-none tracking-[-0.03em]">{monthName(month, lang)} {year}</h4>
                      <span className="text-[15px] font-semibold tabular-nums">{countLabel(events.length)}</span>
                    </div>
                  )}

                  <div className="space-y-2.5">
                    {events.map((e) => {
                      const isSelected = e.id === selected?.id;
                      const isSaved = saved.includes(e.id);
                      const theme = KIND_THEME[e.kind];
                      return (
                        <div key={e.id} className={`flex items-center gap-1 rounded-[26px] p-2 transition-colors duration-150 motion-reduce:transition-none ${isSelected ? theme.bg : `${theme.soft} hover:bg-mist`}`}>
                          <button type="button" aria-pressed={isSelected} onClick={() => choose(e.id)} className="flex min-w-0 flex-1 items-center gap-3 rounded-[20px] text-left sm:gap-4">
                            <span className={`flex min-h-[78px] w-[76px] shrink-0 flex-col items-center justify-center self-stretch rounded-[20px] px-1 text-center sm:w-[104px] ${isSelected ? 'bg-white' : theme.bg}`}>
                              <span className="text-[14px] font-semibold">{shortMonthTag(monthOf(toDay(e.start)), lang)}</span>
                              <span className={`font-display font-extrabold leading-none tracking-[-0.04em] tabular-nums ${compactDay(e).length > 6 ? 'text-[17px] sm:text-[21px]' : 'text-[25px] sm:text-[32px]'}`}>{compactDay(e)}</span>
                            </span>
                            <span className="min-w-0 flex-1 py-1">
                              <span className="block text-pretty text-[17px] font-bold leading-[1.25] sm:text-[19px]">{e.name}</span>
                              <span className="mt-1 flex items-start gap-1 text-[15px] leading-snug"><span className="mt-[3px]"><PinIcon /></span>{e.place || pickText(e.country, lang)}</span>
                              <span className="mt-0.5 block text-[15px] font-semibold">{t(KINDS[e.kind])}</span>
                              {e.tentative && <span className="mt-1.5 block"><TentativeBadge /></span>}
                            </span>
                          </button>
                          <button
                            type="button"
                            aria-label={`${t(isSaved ? COPY.saved : COPY.save)}: ${e.name}`}
                            aria-pressed={isSaved}
                            onClick={() => toggleSave(e.id)}
                            className={`grid h-12 w-12 shrink-0 place-items-center rounded-full bg-white transition-transform duration-150 motion-reduce:transition-none ${justSaved === e.id ? 'scale-125' : 'hover:scale-110'}`}
                          >
                            <HeartIcon filled={isSaved} />
                          </button>
                        </div>
                      );
                    })}
                  </div>
                </div>
              ))}

              {groupedByMonth.length === 0 && (
                <div className="rounded-[26px] bg-mist p-8 text-center">
                  <p className="text-[17px]">{t(view === 'saved' && saved.length === 0 ? COPY.noneSaved : COPY.noMatch)}</p>
                  <button type="button" onClick={resetFilters} className="btn mt-5">{t(COPY.showAll)}</button>
                </div>
              )}
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-deep/15 pt-5">
              <p className="max-w-[40em] flex-[1_1_280px] text-[15px] leading-relaxed">{t(COPY.noTickets)} {t(COPY.datesChange)}</p>
              <Go to={{ kind: 'add', lang }} className="btn-line">{t(COPY.addEvent)}</Go>
            </div>
          </div>

          {/* Details of the chosen event */}
          <aside ref={detailRef} aria-live="polite" className="min-w-0 scroll-mt-4 lg:sticky lg:top-5">
            {selected ? (() => {
              const isSaved = saved.includes(selected.id);
              return (
                <div className={`rounded-[36px] p-3 ${KIND_THEME[selected.kind].bg}`}>
                  <EventPhoto event={selected} className="aspect-[16/10]" />
                  <div className="px-3 pb-4 pt-5 md:px-5">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <p className="font-display text-[clamp(42px,4.6vw,62px)] font-extrabold leading-none tracking-[-0.04em]">{dateRange(selected, lang)}</p>
                      <span suppressHydrationWarning className="rounded-full bg-deep px-4 py-1.5 text-[15px] font-semibold text-white">{countdownLabel(selected, lang)}</span>
                    </div>
                    <h4 className="mt-3.5 text-balance font-display text-[clamp(26px,2.5vw,34px)] font-extrabold leading-[1.08] tracking-[-0.03em]">{selected.name}</h4>
                    <p className="mt-2.5 flex items-center gap-1.5 text-[17px] font-semibold"><PinIcon />{placeOf(selected, lang)}</p>
                    <p className="mt-1 text-[16px] font-semibold">{t(KINDS[selected.kind])}, {yearOf(monthOf(toDay(selected.start)))}</p>
                    {selected.tentative && <p className="mt-2"><TentativeBadge /></p>}
                    <p className="mt-3 text-[17px] leading-relaxed">{t(selected.about)}</p>

                    <div className="mt-5 flex flex-wrap gap-2.5">
                      {!selected.url && selected.listing && (
                        <a href={selected.listing} target="_blank" rel="noopener noreferrer" className="btn">{t(COPY.seeListing)}<ArrowUpRight /></a>
                      )}
                      {selected.url && (
                        <a href={selected.url} target="_blank" rel="noopener noreferrer" className="btn">{t(L.viewEvent)}<ArrowUpRight /></a>
                      )}
                      <button type="button" aria-pressed={isSaved} onClick={() => toggleSave(selected.id)} className="btn bg-white text-deep hover:bg-mist">
                        <HeartIcon filled={isSaved} />
                        {t(isSaved ? COPY.saved : COPY.save)}
                      </button>
                    </div>

                    {selected.socials && selected.socials.length > 0 && (
                      <div className="mt-6">
                        <p className="mb-2.5 text-[15px] font-semibold">{t(L.officialChannels)}</p>
                        <EventSocialLinks socials={selected.socials} />
                      </div>
                    )}
                  </div>
                </div>
              );
            })() : (
              <div className="rounded-[36px] bg-white p-10 text-center">
                <p className="text-[17px]">{t(view === 'saved' && saved.length === 0 ? COPY.noneSaved : COPY.noMatch)}</p>
              </div>
            )}
          </aside>
        </div>
      </div>
    </section>
  );
}
