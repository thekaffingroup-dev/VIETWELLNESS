import React, { useEffect, useMemo, useState } from 'react';
import { COPY } from '../data/copy';
import { eventImage, EVENTS, EventSocial, Kind, KINDS, WellEvent } from '../data/events';
import { firstDayOf, fromDay, monthName, monthOf, toDay, today, yearOf } from '../utils/dates';
import { pickText, type Lang } from '../utils/routes';
import { Go, Title, useLang } from './Site';

type View = 'all' | 'saved';

const MONTHS_SHOWN = 12;
const SAVED_KEY = 'vietwell-saved-events';

export const KIND_THEME: Record<Kind, { bg: string; soft: string; badge: string }> = {
  running: { bg: 'bg-sun', soft: 'bg-sun/35', badge: 'bg-sun text-deep' },
  hyrox: { bg: 'bg-aqua', soft: 'bg-aqua/40', badge: 'bg-aqua text-deep' },
  pickleball: { bg: 'bg-seafoam', soft: 'bg-seafoam/45', badge: 'bg-seafoam text-deep' },
  triathlon: { bg: 'bg-foam', soft: 'bg-foam/60', badge: 'bg-foam text-deep' },
  wellness: { bg: 'bg-sun', soft: 'bg-sun/35', badge: 'bg-sun text-deep' },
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

function Heart({ filled, className = 'h-[18px] w-[18px]' }: { filled: boolean; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill={filled ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2.1">
      <path d="M12 20.5C4 15 3 11 3 8.5A4.7 4.7 0 0 1 12 6.5 4.7 4.7 0 0 1 21 8.5C21 11 20 15 12 20.5Z" />
    </svg>
  );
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
          className="grid h-10 w-10 place-items-center rounded-full border-2 border-deep bg-white text-deep transition-transform duration-150 hover:-translate-y-0.5 hover:bg-sun hover:shadow-[2px_2px_0_#0F3D4A] motion-reduce:transition-none"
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
  const [failedImages, setFailedImages] = useState<Record<string, true>>({});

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
    passLabel: { vi: 'THẺ SỰ KIỆN', en: 'EVENT CARD', ko: '이벤트 카드', zh: '活动卡片', es: 'FICHA', fr: 'FICHE' },
  };

  return (
    <section className="border-y-2 border-deep/15 bg-sand">
      <div className="mx-auto max-w-[1380px] px-5 py-14 md:px-8 md:py-20">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-x-8 gap-y-4">
        <div className="max-w-2xl flex-[1_1_360px]">
          {heading && (
            <h2 className="text-balance text-[clamp(42px,5vw,68px)] leading-[1.01] tracking-[-0.03em]">
              <Title {...COPY.whatsOn} />
            </h2>
          )}
          <p className={`${heading ? 'mt-3' : ''} text-[16px] leading-relaxed text-deep/80 md:text-[17px]`}>
            {t(COPY.pick)}
          </p>
        </div>

        <button
          type="button"
          onClick={pickSurprise}
          className="inline-flex min-h-[44px] items-center gap-2 rounded-full border-2 border-deep bg-sun px-5 text-[14px] font-semibold text-deep shadow-[4px_4px_0_#0F3D4A] transition-transform duration-150 hover:-translate-y-0.5 hover:shadow-[5px_5px_0_#0F3D4A] active:translate-y-0.5 active:shadow-[2px_2px_0_#0F3D4A] motion-reduce:transition-none"
        >
          <SparkleIcon />
          <span>{t(L.surprise)}</span>
        </button>
      </div>

      <div className="grid grid-cols-1 items-start gap-7 lg:grid-cols-[minmax(0,1.18fr)_minmax(340px,0.94fr)]">
        {/* LEFT COLUMN: Collectible ticket-stub lineup, one month at a time */}
        <div className="min-w-0 rounded-3xl border-2 border-deep bg-white p-5 shadow-[6px_6px_0_#0F3D4A] md:p-7">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h3 className="font-serif text-[28px] font-medium leading-none tracking-[-0.025em] text-deep md:text-[32px]">
              {t(L.schedule)} <em className="text-sea">{yearOf(activeMonth)}</em>
            </h3>

            <div
              role="group"
              aria-label={t(COPY.view)}
              className="inline-flex overflow-hidden rounded-full border-2 border-deep bg-mist p-0.5"
            >
              <button
                type="button"
                aria-pressed={view === 'all'}
                onClick={() => setView('all')}
                className={`min-h-[36px] rounded-full px-4 text-[13px] font-semibold transition-colors ${
                  view === 'all' ? 'bg-deep text-sand' : 'text-deep/75 hover:text-deep'
                }`}
              >
                {t(L.byMonth)}
              </button>
              <button
                type="button"
                aria-pressed={view === 'saved'}
                onClick={() => setView('saved')}
                className={`min-h-[36px] rounded-full px-4 text-[13px] font-semibold tabular-nums transition-colors ${
                  view === 'saved' ? 'bg-sun text-deep' : 'text-deep/75 hover:text-deep'
                }`}
              >
                {t(COPY.saved)}{saved.length > 0 ? ` (${saved.length})` : ''}
              </button>
            </div>
          </div>

          {/* Back-and-forth month stepper */}
          {view === 'all' && (() => {
            const activeCount = filteredEvents.filter(
              (e) => toDay(e.start) < firstDayOf(activeMonth + 1) && toDay(e.end) >= firstDayOf(activeMonth),
            ).length;
            return (
              <div
                role="group"
                aria-label={t(COPY.month)}
                className="mt-5 flex items-center justify-between gap-3 border-y-2 border-dashed border-deep/15 py-4"
              >
                <button
                  type="button"
                  aria-label={t(L.prevMonth)}
                  disabled={monthIndex <= 0}
                  onClick={() => stepMonth(-1)}
                  className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border-2 border-deep bg-white text-deep shadow-[3px_3px_0_#0F3D4A] transition-transform duration-150 hover:-translate-y-0.5 hover:bg-sun active:translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-30 disabled:shadow-none disabled:hover:translate-y-0 disabled:hover:bg-white motion-reduce:transition-none"
                >
                  <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M15 6l-6 6 6 6" />
                  </svg>
                </button>

                <div className="flex min-w-0 flex-1 flex-col items-center text-center">
                  <span className="font-serif text-[26px] font-medium leading-none tracking-[-0.02em] text-deep sm:text-[30px]">
                    {monthName(activeMonth, lang)}{' '}
                    <span className="font-sans text-[14px] font-semibold tabular-nums text-sea">{yearOf(activeMonth)}</span>
                  </span>
                  <span className="mt-1.5 text-[12px] font-semibold tabular-nums text-deep/65">
                    {countLabel(activeCount)}
                  </span>
                </div>

                <button
                  type="button"
                  aria-label={t(L.nextMonth)}
                  disabled={monthIndex >= months.length - 1}
                  onClick={() => stepMonth(1)}
                  className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border-2 border-deep bg-white text-deep shadow-[3px_3px_0_#0F3D4A] transition-transform duration-150 hover:-translate-y-0.5 hover:bg-sun active:translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-30 disabled:shadow-none disabled:hover:translate-y-0 disabled:hover:bg-white motion-reduce:transition-none"
                >
                  <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M9 6l6 6-6 6" />
                  </svg>
                </button>
              </div>
            );
          })()}

          {/* Sport filter chips */}
          <div role="group" aria-label={t(COPY.activity)} className="mt-4 flex flex-wrap gap-2">
            <button
              type="button"
              aria-pressed={kind === 'all'}
              onClick={() => setKind('all')}
              className={`min-h-[36px] rounded-full border-2 border-deep px-4 text-[13px] font-semibold transition-transform duration-150 hover:-translate-y-0.5 motion-reduce:transition-none ${
                kind === 'all' ? 'bg-deep text-sand shadow-[2px_2px_0_#2F7280]' : 'bg-white text-deep hover:bg-mist'
              }`}
            >
              {t(COPY.allActivities)}
            </button>
            {availableKinds.map((k) => {
              const on = kind === k;
              const theme = KIND_THEME[k];
              return (
                <button
                  key={k}
                  type="button"
                  aria-pressed={on}
                  onClick={() => setKind(k)}
                  className={`min-h-[36px] rounded-full border-2 border-deep px-4 text-[13px] font-semibold transition-transform duration-150 hover:-translate-y-0.5 motion-reduce:transition-none ${
                    on ? `${theme.bg} text-deep shadow-[2px_2px_0_#0F3D4A]` : 'bg-white text-deep hover:bg-mist'
                  }`}
                >
                  {t(KINDS[k])}
                </button>
              );
            })}
          </div>

          {/* Ticket-stub rows sorted by date */}
          <div className="mt-5 space-y-6">
            {groupedByMonth.map(({ month, year, events }) => (
              <div key={month}>
                {view === 'saved' && (
                  <div className="mb-3 flex items-baseline justify-between gap-2 px-1">
                    <h4 className="font-serif text-[24px] font-medium leading-none tracking-[-0.02em] text-deep">
                      {monthName(month, lang)} <span className="font-sans text-[13px] font-semibold tabular-nums text-deep/55">{year}</span>
                    </h4>
                    <span className="text-[12px] font-semibold tabular-nums text-deep/65">{countLabel(events.length)}</span>
                  </div>
                )}

                <div className="space-y-3">
                  {events.map((e) => {
                    const isSelected = e.id === selected?.id;
                    const isSaved = saved.includes(e.id);
                    const theme = KIND_THEME[e.kind];
                    const mNum = monthOf(toDay(e.start));
                    return (
                      <div
                        key={e.id}
                        className={`group relative flex items-stretch overflow-hidden rounded-2xl border-2 border-deep transition-transform duration-150 motion-reduce:transition-none ${
                          isSelected
                            ? `-translate-y-0.5 ${theme.soft} shadow-[5px_5px_0_#0F3D4A]`
                            : 'bg-white hover:-translate-y-0.5 hover:shadow-[4px_4px_0_#0F3D4A]'
                        }`}
                      >
                        {/* Left date stub */}
                        <button
                          type="button"
                          onClick={() => setSelectedId(e.id)}
                          className={`flex w-[72px] shrink-0 flex-col items-center justify-center border-r-2 border-dashed border-deep/30 px-2 py-3 text-center sm:w-[98px] ${
                            isSelected ? theme.bg : 'bg-mist/70 group-hover:bg-sun/60'
                          }`}
                        >
                          <span className="text-[10px] font-bold tracking-[0.08em] text-deep/70">
                            {shortMonthTag(mNum, lang)}
                          </span>
                          <span className="mt-0.5 font-serif text-[22px] font-semibold leading-none tabular-nums text-deep">
                            {compactDay(e)}
                          </span>
                        </button>

                        {/* Middle event info */}
                        <button
                          type="button"
                          onClick={() => setSelectedId(e.id)}
                          className="flex min-w-0 flex-1 flex-col justify-center px-3 py-3 text-left sm:px-4"
                        >
                          <span className="text-[11px] font-bold uppercase tracking-[0.08em] text-sea">
                            {t(KINDS[e.kind])}
                            {e.tentative && <span className="ml-2 inline-block rounded-full border border-deep bg-white px-2 py-px text-[10px] font-bold normal-case tracking-normal text-deep">{t(COPY.tentative)}</span>}
                          </span>
                          <span className="mt-0.5 text-pretty font-serif text-[19px] font-medium leading-tight text-deep sm:text-[22px]">
                            {e.name}
                          </span>
                          <span className="mt-1 inline-flex items-center gap-1 text-[13px] font-medium text-deep/75">
                            <PinIcon />
                            <span className="truncate">{e.place || pickText(e.country, lang)}</span>
                          </span>
                        </button>

                        {/* Save heart button */}
                        <div className="flex items-center pr-3.5">
                          <button
                            type="button"
                            aria-label={`${t(COPY.save)}: ${e.name}`}
                            aria-pressed={isSaved}
                            onClick={() => toggleSave(e.id)}
                            className={`grid h-10 w-10 shrink-0 place-items-center rounded-full border-2 border-deep transition-transform duration-150 motion-reduce:transition-none ${
                              justSaved === e.id ? 'scale-125' : 'hover:scale-105'
                            } ${
                              isSaved
                                ? 'bg-deep text-sun'
                                : 'bg-white text-deep/70 hover:bg-sun hover:text-deep'
                            }`}
                          >
                            <Heart filled={isSaved} className="h-[17px] w-[17px]" />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}

            {groupedByMonth.length === 0 && (
              <div className="rounded-2xl border-2 border-dashed border-deep/30 bg-mist/60 p-8 text-center">
                <p className="text-[15px] text-deep/85">
                  {t(view === 'saved' && saved.length === 0 ? COPY.noneSaved : COPY.noMatch)}
                </p>
                <button
                  type="button"
                  onClick={resetFilters}
                  className="mt-4 inline-flex min-h-[42px] items-center justify-center rounded-full border-2 border-deep bg-white px-5 text-[13px] font-semibold text-deep shadow-[3px_3px_0_#0F3D4A] transition-transform hover:-translate-y-0.5 hover:bg-sun motion-reduce:transition-none"
                >
                  {t(COPY.showAll)}
                </button>
              </div>
            )}
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t-2 border-dashed border-deep/15 pt-5">
            <p className="max-w-[44em] text-[13px] text-deep/75">{t(COPY.noTickets)} {t(COPY.datesChange)}</p>
            <Go
              to={{ kind: 'add', lang }}
              className="inline-flex min-h-[42px] items-center justify-center rounded-full border-2 border-deep bg-white px-5 text-[13px] font-semibold text-deep shadow-[3px_3px_0_#0F3D4A] transition-transform hover:-translate-y-0.5 hover:bg-sun motion-reduce:transition-none"
            >
              {t(COPY.addEvent)}
            </Go>
          </div>
        </div>

        {/* RIGHT COLUMN: Collectible Event Pass for ONLY the selected event */}
        <aside aria-live="polite" className="min-w-0 lg:sticky lg:top-6">
          {selected ? (() => {
            const photo = eventImage(selected);
            const isSaved = saved.includes(selected.id);
            const theme = KIND_THEME[selected.kind];
            const passIndex = String(EVENTS.findIndex((x) => x.id === selected.id) + 1).padStart(2, '0');
            const mNum = monthOf(toDay(selected.start));
            return (
              <div className="overflow-hidden rounded-3xl border-2 border-deep bg-white shadow-[8px_8px_0_#0F3D4A]">
                {/* Pass top color bar */}
                <div className={`flex flex-wrap items-center justify-between gap-2 border-b-2 border-deep px-5 py-3 ${theme.bg}`}>
                  <span className="text-[11px] font-bold tracking-[0.12em] text-deep">
                    {t(L.passLabel)} · #VN-{passIndex}
                  </span>
                  <span
                    suppressHydrationWarning
                    className="rounded-full border border-deep bg-deep px-3 py-0.5 text-[11px] font-bold tracking-wide text-sun"
                  >
                    {countdownLabel(selected, lang)}
                  </span>
                </div>

                {/* Clean framed photo */}
                <div className="p-5 pb-0">
                  <div className={`aspect-[16/10] w-full overflow-hidden rounded-2xl border-2 border-deep ${photo && !failedImages[photo.src] ? 'bg-deep/10' : theme.soft}`}>
                    {photo && !failedImages[photo.src] ? (
                      <img
                        key={selected.id}
                        src={photo.src}
                        alt={t(photo.alt)}
                        referrerPolicy="no-referrer"
                        style={{ objectPosition: photo.focus }}
                        onError={() => setFailedImages((prev) => ({ ...prev, [photo.src]: true }))}
                        className="block h-full w-full object-cover"
                      />
                    ) : (
                      <div className="flex h-full w-full flex-col items-center justify-center p-6 text-center text-deep">
                        <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-sea">{t(KINDS[selected.kind])}</span>
                        <span className="mt-2 text-balance font-serif text-[clamp(22px,2.4vw,30px)] font-medium leading-tight">{selected.name}</span>
                        {selected.place && <span className="mt-2 text-[13px] font-semibold text-deep/70">{selected.place}</span>}
                      </div>
                    )}
                  </div>
                </div>

                {/* Perforated ticket divider with notch cutouts */}
                <div className="relative my-5 flex items-center" aria-hidden="true">
                  <span className="absolute -left-3 h-6 w-6 rounded-full border-2 border-deep bg-sand" />
                  <div className="w-full border-t-2 border-dashed border-deep/25" />
                  <span className="absolute -right-3 h-6 w-6 rounded-full border-2 border-deep bg-sand" />
                </div>

                {/* Pass body: ONLY info for the chosen event */}
                <div className="px-6 pb-6">
                  <div className="flex flex-wrap items-center gap-2 text-[12px] font-bold uppercase tracking-[0.06em] text-sea">
                    <span>{shortMonthTag(mNum, lang)} {compactDay(selected)}, {yearOf(mNum)}</span>
                    <span>·</span>
                    <span>{t(KINDS[selected.kind])}</span>
                    {selected.tentative && <span className="ml-2 inline-block rounded-full border border-deep bg-white px-2 py-px text-[10px] font-bold normal-case tracking-normal text-deep">{t(COPY.tentative)}</span>}
                  </div>

                  <h4 className="mt-2 text-balance font-serif text-[clamp(28px,3vw,36px)] font-medium leading-[1.06] tracking-[-0.025em] text-deep">
                    {selected.name}
                  </h4>

                  <p className="mt-2 inline-flex items-center gap-1.5 text-[15px] font-semibold text-deep/80">
                    <PinIcon />
                    <span>{placeOf(selected, lang)}</span>
                  </p>

                  <p className="mt-3 text-[15px] leading-relaxed text-deep/85">
                    {t(selected.about)}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-2.5 text-[14px]">
                    {!selected.url && selected.listing && (
                      <a href={selected.listing} target="_blank" rel="noopener noreferrer" className="btn-line">
                        {t(COPY.seeListing)}
                      </a>
                    )}
                    {selected.url && (
                      <a
                        href={selected.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[44px] items-center justify-center gap-1.5 whitespace-nowrap rounded-full border-2 border-deep bg-deep px-5 font-semibold text-sand shadow-[3px_3px_0_#2F7280] transition-transform duration-150 hover:-translate-y-0.5 motion-reduce:transition-none"
                      >
                        {t(L.viewEvent)}
                        <ArrowUpRight />
                      </a>
                    )}
                    <button
                      type="button"
                      aria-pressed={isSaved}
                      onClick={() => toggleSave(selected.id)}
                      className={`inline-flex min-h-[44px] items-center justify-center gap-1.5 whitespace-nowrap rounded-full border-2 border-deep px-4 font-semibold transition-transform duration-150 motion-reduce:transition-none ${
                        justSaved === selected.id ? 'scale-105' : 'hover:-translate-y-0.5'
                      } ${
                        isSaved
                          ? 'bg-sun text-deep shadow-[3px_3px_0_#0F3D4A]'
                          : 'bg-white text-deep shadow-[3px_3px_0_#0F3D4A]'
                      }`}
                    >
                      <Heart filled={isSaved} className="h-[17px] w-[17px]" />
                      {t(isSaved ? COPY.saved : COPY.save)}
                    </button>
                  </div>

                  {selected.socials && selected.socials.length > 0 && (
                    <div className="mt-5 border-t-2 border-dashed border-deep/15 pt-4">
                      <p className="mb-2.5 text-[11px] font-bold uppercase tracking-[0.1em] text-deep/65">
                        {t(L.officialChannels)}
                      </p>
                      <EventSocialLinks socials={selected.socials} />
                    </div>
                  )}
                </div>
              </div>
            );
          })() : (
            <div className="rounded-3xl border-2 border-dashed border-deep/30 bg-white/90 p-10 text-center">
              <p className="text-[16px] text-deep/80">
                {t(view === 'saved' && saved.length === 0 ? COPY.noneSaved : COPY.noMatch)}
              </p>
            </div>
          )}
        </aside>
      </div>
      </div>
    </section>
  );
}
