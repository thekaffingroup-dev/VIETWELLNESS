import React, { useEffect, useMemo, useState } from 'react';
import { COPY } from '../data/copy';
import { eventImage, EVENTS, Kind, KINDS, WellEvent } from '../data/events';
import { dateRange, firstDayOf, fromDay, googleCalendarUrl, monthName, monthOf, toDay, today, yearOf } from '../utils/dates';
import { pickText, type Lang } from '../utils/routes';
import { Go, Title, useLang } from './Site';

type View = 'all' | 'saved';
type Where = 'all' | 'vietnam' | 'outside';

const MONTHS_SHOWN = 6;
const SAVED_KEY = 'vietwell-saved-events';

export const placeOf = (e: WellEvent, lang: Lang) => {
  const country = pickText(e.country, lang);
  return e.place ? `${e.place}, ${country}` : country;
};

/** Months from now (or from the first event) onwards. */
function shownMonths(): number[] {
  const months = EVENTS.flatMap((e) => [monthOf(toDay(e.start)), monthOf(toDay(e.end))]);
  const start = Math.min(Math.max(monthOf(today()), Math.min(...months)), Math.max(...months));
  return Array.from({ length: MONTHS_SHOWN }, (_, i) => start + i);
}

/** Compact day badge for a table row (e.g. "08–10" or "17"). */
function compactDay(e: WellEvent): string {
  const s = fromDay(toDay(e.start));
  const en = fromDay(toDay(e.end));
  const sd = String(s.getUTCDate()).padStart(2, '0');
  const ed = String(en.getUTCDate()).padStart(2, '0');
  if (e.start === e.end) return sd;
  if (s.getUTCMonth() === en.getUTCMonth()) return `${sd}–${ed}`;
  return `${sd}/${s.getUTCMonth() + 1}–${ed}/${en.getUTCMonth() + 1}`;
}

function Heart({ filled, className = 'h-[18px] w-[18px]' }: { filled: boolean; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill={filled ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2">
      <path d="M12 20.5C4 15 3 11 3 8.5A4.7 4.7 0 0 1 12 6.5 4.7 4.7 0 0 1 21 8.5C21 11 20 15 12 20.5Z" />
    </svg>
  );
}

function ArrowUpRight() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M7 17L17 7M9 7h8v8" />
    </svg>
  );
}

function KindDot({ inVietnam }: { inVietnam: boolean }) {
  return (
    <span
      aria-hidden="true"
      className={`inline-block h-2.5 w-2.5 shrink-0 rounded-full ${inVietnam ? 'bg-deep' : 'bg-aqua ring-1 ring-deep/40'}`}
    />
  );
}

export default function Calendar({ heading = true }: { heading?: boolean }) {
  const { lang, t } = useLang();
  const months = useMemo(shownMonths, []);
  const [view, setView] = useState<View>('all');
  const [activeMonth, setActiveMonth] = useState<number>(() => months[0]);
  const [kind, setKind] = useState<Kind | 'all'>('all');
  const [where, setWhere] = useState<Where>('all');
  const [selectedId, setSelectedId] = useState('');
  const [saved, setSaved] = useState<string[]>([]);

  useEffect(() => {
    try {
      const stored = JSON.parse(localStorage.getItem(SAVED_KEY) || '[]');
      if (Array.isArray(stored)) setSaved(stored.filter((id) => EVENTS.some((e) => e.id === id)));
    } catch { /* private browsing */ }
  }, []);

  const toggleSave = (id: string) => {
    const next = saved.includes(id) ? saved.filter((x) => x !== id) : [...saved, id];
    setSaved(next);
    try { localStorage.setItem(SAVED_KEY, JSON.stringify(next)); } catch { /* private browsing */ }
  };

  const firstShown = firstDayOf(months[0]);

  const filteredEvents = useMemo(() => {
    return EVENTS
      .filter((e) => toDay(e.end) >= firstShown)
      .filter((e) => kind === 'all' || e.kind === kind)
      .filter((e) => where === 'all' || (where === 'vietnam') === e.inVietnam)
      .filter((e) => view === 'all' || saved.includes(e.id))
      .sort((a, b) => a.start.localeCompare(b.start) || a.end.localeCompare(b.end));
  }, [firstShown, kind, where, view, saved]);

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
    setWhere('all');
    setView('all');
  };

  const stepMonth = (delta: number) => {
    const next = months[Math.min(months.length - 1, Math.max(0, monthIndex + delta))];
    if (next !== undefined) setActiveMonth(next);
  };

  const L = {
    byMonth: { vi: 'Theo tháng', en: 'By month', ko: '월별', zh: '按月份', es: 'Por mes', fr: 'Par mois' },
    prevMonth: { vi: 'Tháng trước', en: 'Previous month', ko: '이전 달', zh: '上个月', es: 'Mes anterior', fr: 'Mois précédent' },
    nextMonth: { vi: 'Tháng sau', en: 'Next month', ko: '다음 달', zh: '下个月', es: 'Mes siguiente', fr: 'Mois suivant' },
    colDate: { vi: 'Ngày', en: 'Date', ko: '날짜', zh: '日期', es: 'Fecha', fr: 'Date' },
    colEvent: { vi: 'Sự kiện', en: 'Event', ko: '이벤트', zh: '活动', es: 'Evento', fr: 'Événement' },
    colSport: { vi: 'Bộ môn', en: 'Sport', ko: '종목', zh: '项目', es: 'Deporte', fr: 'Sport' },
    upcoming: { vi: 'Đang chú ý', en: 'Spotlight', ko: '주목할 일정', zh: '焦点活动', es: 'Destacado', fr: 'À la une' },
    schedule: { vi: 'Lịch trình', en: 'Schedule', ko: '일정표', zh: '日程表', es: 'Agenda', fr: 'Programme' },
  };

  return (
    <section className="mx-auto max-w-[1380px] px-5 py-14 md:px-8 md:py-20">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-x-8 gap-y-4">
        <div className="max-w-2xl flex-[1_1_360px]">
          {heading && (
            <h2 className="text-balance text-[clamp(40px,4.8vw,64px)] leading-[1.03] tracking-[-0.03em]">
              <Title {...COPY.whatsOn} />
            </h2>
          )}
          <p className={`${heading ? 'mt-2.5' : ''} text-[16px] text-deep/80 md:text-[17px]`}>
            {t(COPY.pick)}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5 text-[13px] font-medium text-deep/80">
          <span className="inline-flex items-center gap-2">
            <KindDot inVietnam />
            {t(COPY.inVietnam)}
          </span>
          <span className="inline-flex items-center gap-2">
            <KindDot inVietnam={false} />
            {t(COPY.restOfAsia)}
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[minmax(0,1.22fr)_minmax(340px,0.92fr)]">
        {/* LEFT COLUMN: Clean white schedule panel, events listed in date order per month */}
        <div className="min-w-0 rounded-3xl border-2 border-deep/15 bg-white p-5 shadow-[0_12px_32px_rgba(15,61,74,0.06)] md:p-7">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h3 className="font-serif text-[26px] font-medium leading-none tracking-[-0.02em] text-deep md:text-[30px]">
              {t(L.schedule)} <em className="text-sea">{yearOf(months[0])}</em>
            </h3>

            <div
              role="group"
              aria-label={t(COPY.view)}
              className="inline-flex overflow-hidden rounded-xl border border-deep/20 bg-mist p-1"
            >
              <button
                type="button"
                aria-pressed={view === 'all'}
                onClick={() => setView('all')}
                className={`min-h-[38px] rounded-lg px-4 text-[13px] font-semibold transition-colors ${
                  view === 'all' ? 'bg-sun text-deep shadow-sm' : 'text-deep/75 hover:text-deep'
                }`}
              >
                {t(L.byMonth)}
              </button>
              <button
                type="button"
                aria-pressed={view === 'saved'}
                onClick={() => setView('saved')}
                className={`min-h-[38px] rounded-lg px-4 text-[13px] font-semibold tabular-nums transition-colors ${
                  view === 'saved' ? 'bg-deep text-white' : 'text-deep/75 hover:text-deep'
                }`}
              >
                {t(COPY.saved)}{saved.length > 0 ? ` (${saved.length})` : ''}
              </button>
            </div>
          </div>

          {/* Segmented region toggle bar matching the clean dual-button style */}
          <div role="group" aria-label={t(COPY.place)} className="mt-4 grid grid-cols-3 gap-2">
            {([
              ['all', COPY.anywhere],
              ['vietnam', COPY.onlyVietnam],
              ['outside', COPY.outsideVietnam],
            ] as const).map(([val, label]) => {
              const on = where === val;
              return (
                <button
                  key={val}
                  type="button"
                  aria-pressed={on}
                  onClick={() => setWhere(val)}
                  className={`min-h-[40px] rounded-xl px-3 text-[13px] font-semibold transition-colors ${
                    on
                      ? 'bg-deep text-white'
                      : 'border border-deep/15 bg-mist text-deep/80 hover:border-deep/40 hover:bg-white'
                  }`}
                >
                  {t(label)}
                </button>
              );
            })}
          </div>

          {/* Activity + month jump strip */}
          <div className="mt-4 flex flex-wrap items-center gap-1.5">
            <button
              type="button"
              aria-pressed={kind === 'all'}
              onClick={() => setKind('all')}
              className={`min-h-[34px] rounded-full border px-3.5 text-[12px] font-semibold transition-colors ${
                kind === 'all' ? 'border-deep bg-deep text-sand' : 'border-deep/15 bg-white text-deep/80 hover:border-deep/50'
              }`}
            >
              {t(COPY.allActivities)}
            </button>
            {(Object.keys(KINDS) as Kind[]).map((k) => {
              const on = kind === k;
              return (
                <button
                  key={k}
                  type="button"
                  aria-pressed={on}
                  onClick={() => setKind(k)}
                  className={`min-h-[34px] rounded-full border px-3.5 text-[12px] font-semibold transition-colors ${
                    on ? 'border-deep bg-deep text-sand' : 'border-deep/15 bg-white text-deep/80 hover:border-deep/50'
                  }`}
                >
                  {t(KINDS[k])}
                </button>
              );
            })}
          </div>

          {view === 'all' && (
            <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-b border-deep/10 pb-4">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  aria-label={t(L.prevMonth)}
                  disabled={monthIndex <= 0}
                  onClick={() => stepMonth(-1)}
                  className="grid h-9 w-9 place-items-center rounded-lg border border-deep/20 bg-white text-deep transition-colors hover:border-deep hover:bg-sun disabled:cursor-not-allowed disabled:opacity-35"
                >
                  <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M15 6l-6 6 6 6" />
                  </svg>
                </button>

                <select
                  aria-label={t(COPY.month)}
                  value={activeMonth}
                  onChange={(e) => setActiveMonth(Number(e.target.value))}
                  className="h-9 rounded-lg border border-deep/25 bg-sun/40 px-3 pr-8 text-[14px] font-semibold text-deep focus:border-deep focus:outline-none"
                >
                  {months.map((m) => {
                    const count = filteredEvents.filter(
                      (e) => toDay(e.start) < firstDayOf(m + 1) && toDay(e.end) >= firstDayOf(m),
                    ).length;
                    return (
                      <option key={m} value={m}>
                        {monthName(m, lang)} {yearOf(m)} ({count})
                      </option>
                    );
                  })}
                </select>

                <button
                  type="button"
                  aria-label={t(L.nextMonth)}
                  disabled={monthIndex >= months.length - 1}
                  onClick={() => stepMonth(1)}
                  className="grid h-9 w-9 place-items-center rounded-lg border border-deep/20 bg-white text-deep transition-colors hover:border-deep hover:bg-sun disabled:cursor-not-allowed disabled:opacity-35"
                >
                  <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M9 6l6 6-6 6" />
                  </svg>
                </button>
              </div>

              <div role="group" aria-label={t(COPY.month)} className="flex flex-wrap gap-1">
                {months.map((m) => {
                  const on = activeMonth === m;
                  const num = String((m % 12) + 1).padStart(2, '0');
                  return (
                    <button
                      key={m}
                      type="button"
                      aria-pressed={on}
                      title={`${monthName(m, lang)} ${yearOf(m)}`}
                      onClick={() => setActiveMonth(m)}
                      className={`min-h-[32px] min-w-[38px] rounded-lg px-2 text-[12px] font-semibold tabular-nums transition-colors ${
                        on ? 'bg-deep text-white' : 'bg-mist text-deep/70 hover:bg-sun/60 hover:text-deep'
                      }`}
                    >
                      {num}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Dark navy column header bar */}
          <div
            aria-hidden="true"
            className="mt-5 grid grid-cols-[68px_minmax(0,1fr)_auto] items-center gap-3 rounded-xl bg-deep px-4 py-3 text-[12px] font-semibold uppercase tracking-[0.06em] text-white sm:grid-cols-[84px_minmax(0,1fr)_128px_40px]"
          >
            <span>{t(L.colDate)}</span>
            <span>{t(L.colEvent)}</span>
            <span className="hidden sm:block">{t(L.colSport)}</span>
            <span className="sr-only">{t(COPY.save)}</span>
          </div>

          {/* Grouped by month, strictly sorted by date */}
          <div className="mt-4 space-y-6">
            {groupedByMonth.map(({ month, year, events }) => (
              <div key={month}>
                <div className="mb-2.5 flex items-baseline justify-between gap-2 px-1">
                  <h4 className="font-serif text-[22px] font-medium leading-none tracking-[-0.015em] text-deep">
                    {monthName(month, lang)} <span className="font-sans text-[13px] font-medium tabular-nums text-deep/60">{year}</span>
                  </h4>
                  <span className="text-[12px] font-medium tabular-nums text-deep/60">{countLabel(events.length)}</span>
                </div>

                <div className="space-y-2">
                  {events.map((e) => {
                    const isSelected = e.id === selected?.id;
                    const isSaved = saved.includes(e.id);
                    return (
                      <div
                        key={e.id}
                        className={`grid grid-cols-[68px_minmax(0,1fr)_auto] items-center gap-3 rounded-xl border px-4 py-3 transition-colors sm:grid-cols-[84px_minmax(0,1fr)_128px_40px] ${
                          isSelected
                            ? 'border-deep bg-sun/25 shadow-[0_2px_0_#0F3D4A]'
                            : 'border-deep/15 bg-white hover:border-deep/45 hover:bg-mist/50'
                        }`}
                      >
                        <button
                          type="button"
                          onClick={() => setSelectedId(e.id)}
                          className="text-left text-[14px] font-bold tabular-nums text-deep"
                        >
                          {compactDay(e)}
                        </button>

                        <button
                          type="button"
                          onClick={() => setSelectedId(e.id)}
                          className="min-w-0 text-left"
                        >
                          <span className="flex items-center gap-2">
                            <KindDot inVietnam={e.inVietnam} />
                            <span className="truncate text-[15px] font-semibold text-deep">{e.name}</span>
                          </span>
                          <span className="mt-0.5 block truncate pl-[18px] text-[12px] text-deep/65">
                            {placeOf(e, lang)}
                            <span className="sm:hidden"> · {t(KINDS[e.kind])}</span>
                          </span>
                        </button>

                        <button
                          type="button"
                          onClick={() => setSelectedId(e.id)}
                          className="hidden truncate text-left text-[13px] font-medium text-deep/75 sm:block"
                        >
                          {t(KINDS[e.kind])}
                        </button>

                        <button
                          type="button"
                          aria-label={`${t(COPY.save)}: ${e.name}`}
                          aria-pressed={isSaved}
                          onClick={() => toggleSave(e.id)}
                          className={`grid h-9 w-9 place-items-center rounded-full border transition-colors ${
                            isSaved
                              ? 'border-deep bg-deep text-sun'
                              : 'border-deep/15 bg-white text-deep/60 hover:border-deep hover:text-deep'
                          }`}
                        >
                          <Heart filled={isSaved} className="h-[16px] w-[16px]" />
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}

            {groupedByMonth.length === 0 && (
              <div className="rounded-2xl border border-dashed border-deep/25 bg-mist/60 p-8 text-center">
                <p className="text-[15px] text-deep/85">
                  {t(view === 'saved' && saved.length === 0 ? COPY.noneSaved : COPY.noMatch)}
                </p>
                <button
                  type="button"
                  onClick={resetFilters}
                  className="mt-4 inline-flex min-h-[42px] items-center justify-center rounded-full border border-deep bg-white px-5 text-[13px] font-semibold text-deep transition-colors hover:bg-sun"
                >
                  {t(COPY.showAll)}
                </button>
              </div>
            )}
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-deep/10 pt-5">
            <p className="text-[13px] text-deep/70">{t(COPY.datesChange)}</p>
            <Go
              to={{ kind: 'add', lang }}
              className="inline-flex min-h-[42px] items-center justify-center rounded-full border border-deep/25 bg-white px-5 text-[13px] font-semibold text-deep transition-colors hover:border-deep hover:bg-sun"
            >
              {t(COPY.addEvent)}
            </Go>
          </div>
        </div>

        {/* RIGHT COLUMN: Soft sun-tinted spotlight & visual event cards */}
        <aside
          aria-live="polite"
          className="min-w-0 rounded-3xl border-2 border-sun bg-[#FCF9DE] p-5 md:p-7 lg:sticky lg:top-6"
        >
          <div className="flex items-baseline justify-between gap-2">
            <h3 className="font-serif text-[26px] font-medium leading-none tracking-[-0.02em] text-deep md:text-[30px]">
              {t(L.upcoming)}
            </h3>
            {selected && (
              <span className="text-[12px] font-semibold tabular-nums text-deep/70">
                {dateRange(selected, lang)} · {yearOf(monthOf(toDay(selected.start)))}
              </span>
            )}
          </div>

          {selected ? (() => {
            const photo = eventImage(selected);
            const isSaved = saved.includes(selected.id);
            return (
              <div className="mt-4 overflow-hidden rounded-2xl border border-deep/15 bg-white shadow-sm">
                <div className="aspect-[16/10] w-full overflow-hidden bg-deep/10">
                  <img
                    key={selected.id}
                    src={photo.src}
                    alt={t(photo.alt)}
                    referrerPolicy="no-referrer"
                    style={{ objectPosition: photo.focus }}
                    className="block h-full w-full object-cover"
                  />
                </div>
                <div className="p-5">
                  <p className="flex flex-wrap items-center gap-2 text-[12px] font-semibold uppercase tracking-[0.06em] text-sea">
                    <KindDot inVietnam={selected.inVietnam} />
                    <span>{t(KINDS[selected.kind])}</span>
                    <span>·</span>
                    <span>{selected.inVietnam ? t(COPY.inVietnam) : t(COPY.restOfAsia)}</span>
                  </p>
                  <h4 className="mt-1.5 text-balance font-serif text-[28px] font-medium leading-[1.08] tracking-[-0.02em] text-deep">
                    {selected.name}
                  </h4>
                  <p className="mt-1.5 text-[14px] font-medium text-deep/75">
                    {placeOf(selected, lang)}
                  </p>
                  <p className="mt-3 text-[15px] leading-relaxed text-deep/85">
                    {t(selected.about)}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-2 text-[13px]">
                    <a
                      href={googleCalendarUrl(selected, placeOf(selected, lang))}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[42px] items-center justify-center whitespace-nowrap rounded-full bg-deep px-5 font-semibold text-white transition-colors hover:bg-sea"
                    >
                      {t(COPY.googleCalendar)}
                    </a>
                    <button
                      type="button"
                      aria-pressed={isSaved}
                      onClick={() => toggleSave(selected.id)}
                      className={`inline-flex min-h-[42px] items-center justify-center gap-1.5 whitespace-nowrap rounded-full border px-4 font-semibold transition-colors ${
                        isSaved
                          ? 'border-deep bg-sun text-deep'
                          : 'border-deep/25 bg-white text-deep hover:border-deep'
                      }`}
                    >
                      <Heart filled={isSaved} className="h-[16px] w-[16px]" />
                      {t(isSaved ? COPY.saved : COPY.save)}
                    </button>
                  </div>

                  {selected.url && (
                    <a
                      href={selected.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-4 inline-flex items-center gap-1.5 text-[13px] font-semibold text-deep underline underline-offset-4 hover:text-sea"
                    >
                      {t(COPY.official)}
                      <ArrowUpRight />
                    </a>
                  )}
                </div>
              </div>
            );
          })() : (
            <div className="mt-4 rounded-2xl border border-dashed border-deep/25 bg-white/80 p-8 text-center">
              <p className="text-[15px] text-deep/80">
                {t(view === 'saved' && saved.length === 0 ? COPY.noneSaved : COPY.noMatch)}
              </p>
            </div>
          )}
        </aside>
      </div>
    </section>
  );
}
