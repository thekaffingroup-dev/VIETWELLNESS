import React, { useEffect, useMemo, useState } from 'react';
import { COPY } from '../data/copy';
import { EVENTS, Kind, KINDS, WellEvent } from '../data/events';
import { dateRange, firstDayOf, fromDay, googleCalendarUrl, monthName, monthOf, toDay, today, yearOf } from '../utils/dates';
import type { Lang } from '../utils/routes';
import { Go, Title, useLang } from './Site';

type View = 'calendar' | 'list' | 'saved';
type Where = 'all' | 'vietnam' | 'outside';
const MONTHS_SHOWN = 6;
const TINTS = ['bg-sun', 'bg-aqua', 'bg-seafoam', 'bg-foam', 'bg-sand', 'bg-lagoon'];
const SAVED_KEY = 'vietwell-saved-events';

export const placeOf = (e: WellEvent, lang: Lang) => (e.place ? `${e.place}, ${e.country[lang]}` : e.country[lang]);

/** Months from now (or from the first event) onwards. */
function shownMonths(): number[] {
  const months = EVENTS.flatMap((e) => [monthOf(toDay(e.start)), monthOf(toDay(e.end))]);
  const start = Math.min(Math.max(monthOf(today()), Math.min(...months)), Math.max(...months));
  return Array.from({ length: MONTHS_SHOWN }, (_, i) => start + i);
}

function Heart({ filled }: { filled: boolean }) {
  return (
    <svg viewBox="0 0 24 24" className="h-[19px] w-[19px]" aria-hidden="true" fill={filled ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.8">
      <path d="M12 20.5C4 15 3 11 3 8.5A4.7 4.7 0 0 1 12 6.5 4.700 4.700 0 0 1 21 8.500C21 11 20 15 12 20.500Z" />
    </svg>
  );
}

function Pill({ on, children, ...rest }: { on: boolean } & React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      type="button"
      aria-pressed={on}
      className={`min-h-[44px] rounded-full border px-[18px] text-[15px] transition-colors ${on ? 'border-deep bg-deep text-white' : 'border-deep/60 bg-white hover:bg-foam'}`}
      {...rest}
    >
      {children}
    </button>
  );
}

export default function Calendar({ heading = true }: { heading?: boolean }) {
  const { lang, t } = useLang();
  const months = useMemo(shownMonths, []);
  const [view, setView] = useState<View>('calendar');
  const [month, setMonth] = useState(months[0]);
  const [kind, setKind] = useState<Kind | 'all'>('all');
  const [where, setWhere] = useState<Where>('vietnam');
  const [selectedId, setSelectedId] = useState('');
  const [saved, setSaved] = useState<string[]>([]);

  useEffect(() => {
    try {
      const stored = JSON.parse(localStorage.getItem(SAVED_KEY) || '[]');
      if (Array.isArray(stored)) setSaved(stored.filter((id) => EVENTS.some((e) => e.id === id)));
    } catch { /* private browsing: saving simply lasts until the page closes */ }
  }, []);

  const toggleSave = (id: string) => {
    const next = saved.includes(id) ? saved.filter((x) => x !== id) : [...saved, id];
    setSaved(next);
    try { localStorage.setItem(SAVED_KEY, JSON.stringify(next)); } catch { /* see above */ }
  };

  const firstShown = firstDayOf(months[0]);
  const events = EVENTS.filter(
    (e) => toDay(e.end) >= firstShown && (kind === 'all' || e.kind === kind) && (where === 'all' || (where === 'vietnam') === e.inVietnam),
  );
  const inMonth = (m: number) => events.filter((e) => toDay(e.start) < firstDayOf(m + 1) && toDay(e.end) >= firstDayOf(m));
  const here = inMonth(month);
  const upcoming = here.find((e) => toDay(e.end) >= today());
  const selected = here.find((e) => e.id === selectedId) || upcoming || here[0];
  const others = here.filter((e) => e !== selected);
  const tint = TINTS[months.indexOf(month)] || TINTS[0];

  const first = firstDayOf(month);
  const end = firstDayOf(month + 1);
  const weeks: number[] = [];
  for (let day = first - ((fromDay(first).getUTCDay() + 6) % 7); day < end; day += 7) weeks.push(day);

  const open = (e: WellEvent) => {
    // A saved event may be hidden by the filters, so clear them first
    if (!events.includes(e)) { setKind('all'); setWhere('all'); }
    if (!here.includes(e)) setMonth(Math.max(monthOf(toDay(e.start)), months[0]));
    setSelectedId(e.id);
    setView('calendar');
  };
  const count = (n: number) => (lang === 'vi' ? `${n} sự kiện` : `${n} ${n === 1 ? 'event' : 'events'}`);
  const listed = view === 'saved' ? EVENTS.filter((e) => saved.includes(e.id)) : events;
  const focusYear = yearOf(month);

  return (
    <section className="mx-auto max-w-[1280px] px-5 py-14 md:px-8 md:py-24">
      <div className="flex flex-wrap items-end justify-between gap-x-12 gap-y-6">
        <div className="flex-[1_1_340px]">
          {heading && <h2 className="text-[clamp(42px,5vw,68px)] leading-[1.05] tracking-[-0.02em]"><Title {...COPY.whatsOn} /></h2>}
          <p className={heading ? 'mt-3' : 'text-lg'}>{t(COPY.pick)}</p>
        </div>
        <div role="group" aria-label={t(COPY.view)} className="flex rounded-full bg-white p-1">
          {([['calendar', COPY.calendar], ['list', COPY.list], ['saved', COPY.saved]] as const).map(([id, label]) => (
            <button
              key={id}
              type="button"
              aria-pressed={view === id}
              onClick={() => setView(id)}
              className={`min-h-[44px] rounded-full px-5 text-[15px] font-medium ${view === id ? 'bg-deep text-white' : 'hover:bg-foam'}`}
            >
              {t(label)}{id === 'saved' && saved.length > 0 ? ` (${saved.length})` : ''}
            </button>
          ))}
        </div>
      </div>

      <div className="mb-9 mt-8 flex flex-wrap items-center justify-between gap-x-8 gap-y-3.5">
        <div role="group" aria-label={t(COPY.activity)} className="flex flex-wrap gap-2">
          <Pill on={kind === 'all'} onClick={() => setKind('all')}>{t(COPY.allActivities)}</Pill>
          {(Object.keys(KINDS) as Kind[]).map((k) => (
            <Pill key={k} on={kind === k} onClick={() => setKind(k)}>{t(KINDS[k])}</Pill>
          ))}
        </div>
        <select
          aria-label={t(COPY.place)}
          value={where}
          onChange={(e) => setWhere(e.target.value as Where)}
          className="h-[46px] rounded-full border border-deep/60 bg-white px-4 text-[15px]"
        >
          <option value="vietnam">{t(COPY.onlyVietnam)}</option>
          <option value="outside">{t(COPY.outsideVietnam)}</option>
          <option value="all">{t(COPY.anywhere)}</option>
        </select>
      </div>

      {view === 'calendar' ? (
        <>
          <div role="group" aria-label={t(COPY.month)} className="grid grid-cols-3 md:grid-cols-6">
            {months.map((m, i) => {
              const n = inMonth(m).length;
              return (
                <button
                  key={m}
                  type="button"
                  aria-pressed={m === month}
                  onClick={() => setMonth(m)}
                  className={`px-4 pb-5 pt-4 text-left ${TINTS[i]} ${m === month ? 'shadow-[inset_0_-6px_0_#0F3D4A]' : ''}`}
                >
                  <span className="block font-serif text-[23px] leading-tight md:text-[25px]">{monthName(m, lang)}</span>
                  <span className="text-sm">{yearOf(m) !== yearOf(months[0]) ? `${yearOf(m)} · ` : ''}{count(n)}</span>
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-stretch">
            <div className="min-w-[min(100%,300px)] flex-[2.4_1_560px] pb-6 pt-5 md:pr-7 md:pt-6">
              <div aria-hidden="true" className="grid grid-cols-7 pb-2 text-sm">
                {COPY.weekdays[lang].map((d) => <span key={d} className="pl-2.5">{d}</span>)}
              </div>
              <div className="overflow-hidden border border-[#C9DEDC] bg-white">
                {weeks.map((week) => {
                  const inWeek = events.filter((e) => toDay(e.start) < week + 7 && toDay(e.end) >= week);
                  const lanes: number[] = [];
                  const bars = inWeek.map((e) => {
                    const from = Math.max(toDay(e.start), week);
                    const to = Math.min(toDay(e.end), week + 6);
                    let lane = lanes.findIndex((last) => last < from);
                    if (lane < 0) lane = lanes.length;
                    lanes[lane] = to;
                    return { e, from, to, lane };
                  });
                  const rows = Math.max(lanes.length, 1);
                  return (
                    <div
                      key={week}
                      className={`grid grid-cols-7 border-t border-[#DCE8E6] first:border-t-0 [--lane:30px] ${rows > 1 ? 'md:[--lane:44px]' : 'md:[--lane:60px]'}`}
                      style={{ gridTemplateRows: `38px repeat(${rows}, minmax(var(--lane), auto))` }}
                    >
                      {[0, 1, 2, 3, 4, 5, 6].map((i) => {
                        const day = week + i;
                        const outside = day < first || day >= end;
                        const isToday = day === today();
                        return (
                          <span
                            key={i}
                            suppressHydrationWarning
                            style={{ gridColumn: i + 1, gridRow: '1 / -1' }}
                            className={`px-2.5 py-[7px] text-[15px] ${i ? 'border-l border-[#EAF1F0]' : ''} ${outside ? 'bg-sand/60 text-deep/70' : ''} ${isToday ? 'font-semibold underline decoration-2 underline-offset-4' : ''}`}
                          >
                            {fromDay(day).getUTCDate()}
                          </span>
                        );
                      })}
                      {bars.map(({ e, from, to, lane }) => (
                        <button
                          key={e.id}
                          type="button"
                          aria-label={`${e.name}, ${dateRange(e, lang)}`}
                          aria-pressed={e === selected}
                          onClick={() => { if (!here.includes(e)) setMonth(monthOf(toDay(e.start))); setSelectedId(e.id); }}
                          style={{ gridColumn: `${from - week + 1} / span ${to - from + 1}`, gridRow: lane + 2 }}
                          className={`mx-1 mb-1.5 min-h-[24px] min-w-0 self-start overflow-hidden text-left text-sm font-medium leading-tight md:min-h-[34px] md:px-2.5 md:py-2 ${e.inVietnam ? 'bg-deep text-white' : 'bg-aqua'} ${e === selected ? 'shadow-[0_0_0_2px_#fff,0_0_0_4px_#0F3D4A]' : ''}`}
                        >
                          <span className="hidden md:inline">{from === to ? e.short || e.name : e.name}</span>
                        </button>
                      ))}
                    </div>
                  );
                })}
              </div>
              <div className="mt-3.5 flex flex-wrap gap-x-6 gap-y-1.5 text-sm">
                <span className="inline-flex items-center gap-2"><span className="h-3 w-[22px] bg-deep" />{t(COPY.inVietnam)}</span>
                <span className="inline-flex items-center gap-2"><span className="h-3 w-[22px] bg-aqua" />{t(COPY.restOfAsia)}</span>
              </div>
            </div>

            <aside aria-live="polite" className={`min-w-0 flex-[1_1_300px] p-7 md:p-8 ${tint}`}>
              {selected ? (
                <>
                  <p className="text-[15px] font-medium">{dateRange(selected, lang)} · {focusYear}</p>
                  <h3 className="mt-1.5 text-[34px] leading-[1.12] tracking-[-0.01em]">{selected.name}</h3>
                  <p className="mt-2.5 text-[15px]">{placeOf(selected, lang)}<br />{t(KINDS[selected.kind])}</p>
                  <p className="mb-6 mt-4 text-base">{t(selected.about)}</p>
                  <div className="flex flex-wrap gap-2.5 text-[15px]">
                    <a href={googleCalendarUrl(selected, placeOf(selected, lang))} target="_blank" rel="noopener noreferrer" className="btn px-5">{t(COPY.googleCalendar)}</a>
                    <button type="button" aria-pressed={saved.includes(selected.id)} onClick={() => toggleSave(selected.id)} className="btn-line gap-2 bg-white px-[18px]">
                      <Heart filled={saved.includes(selected.id)} />{t(saved.includes(selected.id) ? COPY.saved : COPY.save)}
                    </button>
                  </div>
                  {selected.url && (
                    <a href={selected.url} target="_blank" rel="noopener noreferrer" className="mt-4 inline-block py-2 text-[15px] font-medium underline underline-offset-4">{t(COPY.official)}</a>
                  )}
                </>
              ) : (
                <>
                  <h3 className="text-[30px] leading-[1.15]">{t(COPY.nothingIn)} {lang === 'vi' ? monthName(month, lang).toLowerCase() : monthName(month, lang)}</h3>
                  <p className="mb-5 mt-3 text-base">{t(COPY.tryOther)}</p>
                  <button type="button" className="btn px-5 text-[15px]" onClick={() => { setKind('all'); setWhere('all'); }}>{t(COPY.showAll)}</button>
                </>
              )}
              {others.length > 0 && (
                <div className="mt-6 border-t border-deep pt-4">
                  <p className="mb-1 text-sm">{t(COPY.alsoIn)} {lang === 'vi' ? monthName(month, lang).toLowerCase() : monthName(month, lang)}</p>
                  {others.map((e) => (
                    <button key={e.id} type="button" onClick={() => setSelectedId(e.id)} className="flex min-h-[44px] w-full gap-3.5 py-2.5 text-left text-[15px] leading-snug underline-offset-4 hover:underline">
                      <span className="flex-[0_0_92px]">{dateRange(e, lang)}</span>
                      <span className="font-medium">{e.name}</span>
                    </button>
                  ))}
                </div>
              )}
            </aside>
          </div>
        </>
      ) : (
        <div className="border-t border-deep/30">
          {listed.map((e) => (
            <div key={e.id} className="flex flex-wrap items-center gap-x-7 gap-y-1 border-b border-deep/30 py-3.5">
              <span className="flex-[0_0_130px] font-medium">{dateRange(e, lang)}</span>
              <button type="button" onClick={() => open(e)} className="min-h-[44px] min-w-0 flex-[1_1_240px] text-left">
                <span className="block font-serif text-[25px] leading-tight underline-offset-4 hover:underline">{e.name}</span>
                <span className="text-sm">{placeOf(e, lang)}</span>
              </button>
              <span className="flex-[0_0_140px] text-sm">{t(KINDS[e.kind])}</span>
              <button
                type="button"
                aria-label={`${t(COPY.save)}: ${e.name}`}
                aria-pressed={saved.includes(e.id)}
                onClick={() => toggleSave(e.id)}
                className="grid h-[46px] w-[46px] flex-none place-items-center rounded-full border border-deep/40 bg-white"
              >
                <Heart filled={saved.includes(e.id)} />
              </button>
            </div>
          ))}
          {listed.length === 0 && <p className="border-b border-deep/30 py-8">{t(view === 'saved' && saved.length === 0 ? COPY.noneSaved : COPY.noMatch)}</p>}
        </div>
      )}

      <div className="mt-8 flex flex-wrap items-center justify-between gap-x-8 gap-y-4">
        <p className="max-w-[46em] text-sm">{t(COPY.infoOnly)} {t(COPY.datesChange)}</p>
        <Go to={{ kind: 'add', lang }} className="btn-line text-[15px]">{t(COPY.addEvent)}</Go>
      </div>
    </section>
  );
}
