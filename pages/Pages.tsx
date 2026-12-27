import React, { useState } from 'react';
import Calendar, { KIND_THEME } from '../components/Calendar';
import { sendForm, SendState, StatusLine } from '../components/forms';
import Newsletter from '../components/Newsletter';
import PartnerMarquee from '../components/PartnerMarquee';
import { Go, PageHeader, Title, useLang } from '../components/Site';
import { CityTile, StoryRow } from '../components/Tiles';
import { CITIES } from '../data/cities';
import { COPY } from '../data/copy';
import { EVENTS, KINDS } from '../data/events';
import { GUIDES } from '../data/guides';
import { STORIES } from '../data/stories';
import { dateRange, toDay, today } from '../utils/dates';

const TONES = ['bg-foam', 'bg-sun', 'bg-aqua', 'bg-seafoam'];
const h2 = 'text-[clamp(34px,4vw,52px)] leading-[1.05] tracking-[-0.025em]';

export function LearnPage() {
  const { lang, t } = useLang();
  const [activeGuide, setActiveGuide] = useState<string>('all');
  const shown = activeGuide === 'all' ? GUIDES : GUIDES.filter((g) => g.id === activeGuide);

  return (
    <>
      <PageHeader intro={t(COPY.startHereText)}><Title {...COPY.startHere} /></PageHeader>
      <main id="content" className="bg-mist">
        <div className="mx-auto max-w-[1380px] px-5 py-12 md:px-8 md:py-16">
          {/* Interactive sport guide filter tabs matching Calendar controls */}
          <div role="tablist" aria-label={t(COPY.pickSport)} className="mb-8 flex flex-wrap gap-2">
            <button
              type="button"
              role="tab"
              aria-selected={activeGuide === 'all'}
              onClick={() => setActiveGuide('all')}
              className={`min-h-[40px] whitespace-nowrap rounded-full border-2 border-deep px-5 text-[13px] font-semibold transition-transform duration-150 hover:-translate-y-0.5 motion-reduce:transition-none ${
                activeGuide === 'all'
                  ? 'bg-deep text-sand shadow-[3px_3px_0_#2F7280]'
                  : 'bg-white text-deep hover:bg-foam'
              }`}
            >
              {t(COPY.allActivities)}
            </button>
            {GUIDES.map((g) => {
              const on = activeGuide === g.id;
              return (
                <button
                  key={g.id}
                  type="button"
                  role="tab"
                  aria-selected={on}
                  onClick={() => setActiveGuide(g.id)}
                  className={`min-h-[40px] whitespace-nowrap rounded-full border-2 border-deep px-4 text-[13px] font-semibold transition-transform duration-150 hover:-translate-y-0.5 motion-reduce:transition-none ${
                    on
                      ? `${g.tone} text-deep shadow-[3px_3px_0_#0F3D4A]`
                      : 'bg-white text-deep hover:bg-foam'
                  }`}
                >
                  {t(g.name)}
                </button>
              );
            })}
          </div>

          <div className="space-y-8">
            {shown.map((g) => {
              const story = STORIES.find((s) => s.id === g.story);
              return (
                <section
                  key={g.id}
                  id={g.id}
                  className="overflow-hidden rounded-3xl border-2 border-deep bg-white shadow-[6px_6px_0_#0F3D4A]"
                >
                  <div className={`flex flex-wrap items-end justify-between gap-4 border-b-2 border-deep px-6 py-6 md:px-9 md:py-7 ${g.tone}`}>
                    <div>
                      <h2 className={h2}>{t(g.name)}</h2>
                      <p className="mt-2 max-w-[38em] text-[17px] text-deep/90">{t(g.line)}</p>
                    </div>
                    {story && (
                      <Go to={{ kind: 'story', lang, id: story.id }} className="btn">
                        {t(COPY.readStory)}
                      </Go>
                    )}
                  </div>
                  <div className="grid gap-6 p-6 md:grid-cols-3 md:gap-8 md:p-9">
                    {([[COPY.why, g.why], [COPY.firstTime, g.first], [COPY.inVietnamTip, g.local]] as const).map(([label, text]) => (
                      <div key={label.en} className="border-t-2 border-dashed border-deep/20 pt-4">
                        <h3 className="text-[23px] leading-tight text-deep">{t(label)}</h3>
                        <p className="mt-2.5 text-[15.5px] leading-relaxed text-deep/85">{t(text)}</p>
                      </div>
                    ))}
                  </div>
                </section>
              );
            })}
          </div>

          <div className="mt-10 rounded-2xl border-2 border-dashed border-deep/25 bg-white px-6 py-5 text-[15px] leading-relaxed text-deep/85">
            {t(COPY.careNote)}
          </div>
        </div>
        <Newsletter />
      </main>
    </>
  );
}

export function EventsPage() {
  return (
    <>
      <PageHeader><Title {...COPY.whatsOn} /></PageHeader>
      <main id="content"><Calendar heading={false} /><Newsletter /></main>
    </>
  );
}

export function StoriesPage() {
  const { t } = useLang();
  return (
    <>
      <PageHeader>{t(COPY.stories)}</PageHeader>
      <main id="content" className="bg-mist">
        <div className="mx-auto max-w-[1380px] space-y-8 px-5 py-14 md:px-8 md:py-20">
          {STORIES.map((s, i) => <StoryRow key={s.id} story={s} tone={TONES[i % 4]} flip={i % 2 === 1} />)}
        </div>
        <Newsletter />
      </main>
    </>
  );
}

export function StoryPage({ id }: { id: string }) {
  const { t } = useLang();
  const index = STORIES.findIndex((s) => s.id === id);
  const story = STORIES[index];
  const more = [1, 2].map((n) => STORIES[(index + n) % STORIES.length]);
  return (
    <>
      <PageHeader intro={t(story.summary)}><Title {...story.title} /></PageHeader>
      <main id="content" className="bg-mist">
        <div className="mx-auto max-w-[960px] px-5 pt-12 md:px-8 md:pt-16">
          <div className="overflow-hidden rounded-3xl border-2 border-deep bg-white p-3 shadow-[8px_8px_0_#0F3D4A] md:p-4">
            <img
              src={story.image}
              alt={t(story.imageAlt)}
              className="mx-auto block h-auto max-h-[680px] w-full rounded-2xl border-2 border-deep object-cover"
              style={{ objectPosition: story.focus }}
            />
          </div>
        </div>

        <article className="mx-auto max-w-[780px] px-5 py-10 md:px-8 md:py-14">
          <div className="rounded-3xl border-2 border-deep bg-white p-6 text-lg leading-relaxed shadow-[6px_6px_0_#0F3D4A] md:p-11">
            {story.body.map((part, i) => (
              <section key={i} className={i > 0 ? 'mt-8 border-t-2 border-dashed border-deep/15 pt-8' : ''}>
                {part.heading && <h2 className="mb-3 text-[32px] leading-[1.15] tracking-[-0.015em] text-deep">{t(part.heading)}</h2>}
                <p className={i === 0 ? 'font-serif text-[25px] leading-[1.42] text-deep md:text-[27px]' : 'text-[17px] leading-[1.7] text-deep/90'}>{t(part.text)}</p>
              </section>
            ))}
          </div>
        </article>

        <section className="border-t-2 border-deep/15 bg-sand py-14 md:py-20">
          <div className="mx-auto max-w-[1380px] px-5 md:px-8">
            <h2 className={`mb-8 ${h2}`}><Title {...COPY.moreStories} /></h2>
            <div className="space-y-8">
              {more.map((s, i) => <StoryRow key={s.id} story={s} tone={TONES[i]} flip={i % 2 === 1} />)}
            </div>
          </div>
        </section>
      </main>
    </>
  );
}

export function CitiesPage() {
  const { t } = useLang();
  return (
    <>
      <PageHeader intro={t(COPY.inTownText)}><Title {...COPY.inTown} /></PageHeader>
      <main id="content" className="bg-mist">
        <div className="mx-auto max-w-[1380px] px-5 py-14 md:px-8 md:py-20">
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {CITIES.map((c) => <CityTile key={c.id} city={c} />)}
          </div>
        </div>
        <Newsletter />
      </main>
    </>
  );
}

export function CityPage({ id }: { id: string }) {
  const { lang, t } = useLang();
  const city = CITIES.find((c) => c.id === id)!;
  const events = EVENTS.filter((e) => e.city === id && toDay(e.end) >= today());
  return (
    <>
      <PageHeader intro={t(city.intro)}>{t(city.name)}</PageHeader>
      <main id="content">
        <section className="bg-mist py-14 md:py-20">
          <div className="mx-auto max-w-[1380px] px-5 md:px-8">
            <h2 className={h2}><Title {...COPY.goodPlaces} /></h2>
            <div className="mt-8 grid gap-5 md:grid-cols-2">
              {city.spots.map((s) => (
                <div
                  key={s.name.en}
                  className="overflow-hidden rounded-3xl border-2 border-deep bg-white shadow-[5px_5px_0_#0F3D4A]"
                >
                  <div className={`border-b-2 border-deep px-6 py-4 ${city.tone}`}>
                    <h3 className="text-[28px] leading-tight text-deep">{t(s.name)}</h3>
                  </div>
                  <p className="p-6 text-[16px] leading-relaxed text-deep/85">{t(s.text)}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="border-t-2 border-deep/15 bg-sand py-14 md:py-20">
          <div className="mx-auto max-w-[1380px] px-5 md:px-8">
            <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
              <h2 className={h2}><Title {...COPY.comingUp} /></h2>
              <Go to={{ kind: 'events', lang }} className="btn">{t(COPY.calendar)}</Go>
            </div>
            <div className="rounded-3xl border-2 border-deep bg-white p-5 shadow-[6px_6px_0_#0F3D4A] md:p-7">
              <ul className="space-y-3">
                {events.map((e) => {
                  const theme = KIND_THEME[e.kind];
                  return (
                    <li
                      key={e.id}
                      className="flex flex-wrap items-stretch overflow-hidden rounded-2xl border-2 border-deep bg-white"
                    >
                      <span className={`flex min-w-[150px] items-center justify-center border-b-2 border-dashed border-deep/25 px-4 py-3 text-[13px] font-bold uppercase tracking-[0.06em] text-deep sm:border-b-0 sm:border-r-2 ${theme.bg}`}>
                        {dateRange(e, lang)}
                      </span>
                      <span className="flex flex-1 flex-wrap items-center justify-between gap-x-6 gap-y-1 px-5 py-3.5">
                        <span className="font-serif text-[24px] font-medium leading-tight text-deep">{e.name}</span>
                        <span className="text-[12px] font-bold uppercase tracking-[0.08em] text-sea">{t(KINDS[e.kind])}</span>
                      </span>
                    </li>
                  );
                })}
                {events.length === 0 && (
                  <li className="rounded-2xl border-2 border-dashed border-deep/25 bg-mist/60 p-8 text-center text-[15px] text-deep/80">
                    {t(COPY.noCityEvents)}
                  </li>
                )}
              </ul>
            </div>
          </div>
        </section>
        <Newsletter />
      </main>
    </>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return <label className="block"><span className="mb-1.5 block text-[14px] font-semibold text-deep">{label}</span>{children}</label>;
}

export function AddEventPage() {
  const { lang, t } = useLang();
  const [state, setState] = useState<SendState>('idle');
  const [start, setStart] = useState('');
  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    setState('sending');
    const result = await sendForm('event', form, lang);
    setState(result);
    if (result === 'done') { form.reset(); setStart(''); }
  };
  return (
    <>
      <PageHeader intro={t(COPY.addText)}><Title {...COPY.addTitle} /></PageHeader>
      <main id="content" className="bg-mist py-14 md:py-20">
        <div className="mx-auto max-w-[780px] px-5 md:px-8">
          <div className="overflow-hidden rounded-3xl border-2 border-deep bg-white shadow-[8px_8px_0_#0F3D4A]">
            <div className="border-b-2 border-deep bg-sun px-6 py-4 md:px-10">
              <p className="text-[12px] font-bold uppercase tracking-[0.1em] text-deep">
                {t(COPY.addEvent)}
              </p>
            </div>
            <form onSubmit={submit} className="grid gap-6 p-6 md:p-10">
              <Field label={t(COPY.eventName)}><input name="name" required maxLength={200} className="field" /></Field>
              <div className="grid gap-6 sm:grid-cols-2">
                <Field label={t(COPY.startDate)}><input type="date" name="startDate" required value={start} onChange={(e) => setStart(e.target.value)} className="field" /></Field>
                <Field label={t(COPY.endDate)}><input type="date" name="endDate" required min={start || undefined} className="field" /></Field>
              </div>
              <Field label={t(COPY.venue)}><input name="venue" required maxLength={300} className="field" /></Field>
              <Field label={t(COPY.activity)}>
                <select name="activity" className="field">
                  {Object.entries(KINDS).map(([k, label]) => <option key={k} value={k}>{t(label)}</option>)}
                  <option value="other">{t({ vi: 'Khác', en: 'Something else', ko: '기타', zh: '其他', es: 'Otra actividad', fr: 'Autre activité' })}</option>
                </select>
              </Field>
              <Field label={t(COPY.link)}><input type="url" name="link" maxLength={500} placeholder="https://" className="field" /></Field>
              <Field label={t(COPY.details)}><textarea name="details" rows={5} maxLength={2000} className="field" /></Field>
              <Field label={t(COPY.yourEmail)}><input type="email" name="email" required maxLength={200} autoComplete="email" className="field" /></Field>
              <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
              <div className="border-t-2 border-dashed border-deep/15 pt-5">
                <button type="submit" disabled={state === 'sending'} className="btn">{t(state === 'sending' ? COPY.sending : COPY.sendEvent)}</button>
                <StatusLine state={state} done={COPY.eventSent} />
              </div>
            </form>
          </div>
        </div>
      </main>
    </>
  );
}

export function AboutPage() {
  const { t } = useLang();
  return (
    <>
      <PageHeader><Title {...COPY.aboutTitle} /></PageHeader>
      <main id="content" className="bg-mist">
        <div className="mx-auto max-w-[800px] px-5 py-14 md:px-8 md:py-20">
          <div className="rounded-3xl border-2 border-deep bg-white p-7 text-lg leading-relaxed shadow-[6px_6px_0_#0F3D4A] md:p-12">
            {COPY.aboutBody.map((p, i) => (
              <p
                key={i}
                className={
                  i === 0
                    ? 'mb-8 border-b-2 border-dashed border-deep/15 pb-8 font-serif text-[28px] leading-[1.35] text-deep md:text-[32px]'
                    : 'mb-6 text-[17px] leading-[1.7] text-deep/90 last:mb-0'
                }
              >
                {t(p)}
              </p>
            ))}
          </div>
        </div>
        <PartnerMarquee />
        <Newsletter />
      </main>
    </>
  );
}

export function NotFoundPage() {
  const { lang, t } = useLang();
  return (
    <>
      <PageHeader intro={t(COPY.notFoundText)}><Title {...COPY.notFound} /></PageHeader>
      <main id="content" className="bg-mist py-14 md:py-20">
        <div className="mx-auto max-w-[680px] px-5">
          <div className="flex flex-wrap justify-center gap-3 rounded-3xl border-2 border-deep bg-white p-8 shadow-[6px_6px_0_#0F3D4A]">
            <Go to={{ kind: 'home', lang }} className="btn">{t(COPY.home)}</Go>
            <Go to={{ kind: 'events', lang }} className="btn-line">{t(COPY.events)}</Go>
          </div>
        </div>
      </main>
    </>
  );
}
