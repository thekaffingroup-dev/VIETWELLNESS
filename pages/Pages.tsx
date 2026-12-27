import React, { useState } from 'react';
import Calendar from '../components/Calendar';
import { sendForm, SendState, StatusLine } from '../components/forms';
import Newsletter from '../components/Newsletter';
import { Go, PageHeader, Title, useLang } from '../components/Site';
import { CityTile, StoryRow } from '../components/Tiles';
import { CITIES } from '../data/cities';
import { COPY } from '../data/copy';
import { EVENTS, KINDS } from '../data/events';
import { GUIDES } from '../data/guides';
import { STORIES } from '../data/stories';
import { dateRange, toDay, today } from '../utils/dates';

const TONES = ['bg-foam', 'bg-sun', 'bg-aqua', 'bg-seafoam'];
const h2 = 'text-[clamp(38px,4.4vw,60px)] leading-[1.05] tracking-[-0.025em]';

export function LearnPage() {
  const { lang, t } = useLang();
  return (
    <>
      <PageHeader intro={t(COPY.startHereText)}><Title {...COPY.startHere} /></PageHeader>
      <main id="content">
        {GUIDES.map((g) => {
          const story = STORIES.find((s) => s.id === g.story);
          return (
            <section key={g.id} id={g.id} className={`pad py-14 md:py-20 ${g.tone}`}>
              <h2 className={h2}>{t(g.name)}</h2>
              <p className="mt-3 text-lg">{t(g.line)}</p>
              <div className="mt-9 grid gap-x-12 gap-y-8 md:grid-cols-3">
                {([[COPY.why, g.why], [COPY.firstTime, g.first], [COPY.inVietnamTip, g.local]] as const).map(([label, text]) => (
                  <div key={label.en} className="border-t border-deep pt-4">
                    <h3 className="text-[25px] leading-tight">{t(label)}</h3>
                    <p className="mt-2.5">{t(text)}</p>
                  </div>
                ))}
              </div>
              {story && <Go to={{ kind: 'story', lang, id: story.id }} className="btn mt-9">{t(COPY.readStory)}</Go>}
            </section>
          );
        })}
        <p className="pad bg-white py-9 text-[15px]">{t(COPY.careNote)}</p>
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
      <main id="content">
        {STORIES.map((s, i) => <StoryRow key={s.id} story={s} tone={TONES[i % 4]} flip={i % 2 === 1} />)}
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
      <main id="content">
        <div className="bg-foam">
          <img src={story.image} alt={t(story.imageAlt)} className="mx-auto block h-auto max-h-[820px] w-auto max-w-full" />
        </div>
        <article className="mx-auto max-w-[720px] px-5 py-14 text-lg leading-relaxed md:py-20">
          {story.body.map((part, i) => (
            <section key={i} className="mb-9">
              {part.heading && <h2 className="mb-3 text-[34px] leading-[1.15] tracking-[-0.015em]">{t(part.heading)}</h2>}
              <p className={i === 0 ? 'font-serif text-[27px] leading-[1.4]' : ''}>{t(part.text)}</p>
            </section>
          ))}
        </article>
        <div className="pad bg-deep py-7 text-sand"><h2 className={h2}><Title {...COPY.moreStories} /></h2></div>
        {more.map((s, i) => <StoryRow key={s.id} story={s} tone={TONES[i]} flip={i % 2 === 1} />)}
      </main>
    </>
  );
}

export function CitiesPage() {
  const { t } = useLang();
  return (
    <>
      <PageHeader intro={t(COPY.inTownText)}><Title {...COPY.inTown} /></PageHeader>
      <main id="content">
        <div className="grid sm:grid-cols-2">{CITIES.map((c) => <CityTile key={c.id} city={c} />)}</div>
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
        <section className={`pad py-14 md:py-20 ${city.tone}`}>
          <h2 className={h2}><Title {...COPY.goodPlaces} /></h2>
          <div className="mt-8 grid gap-x-12 gap-y-8 md:grid-cols-2">
            {city.spots.map((s) => (
              <div key={s.name.en} className="border-t border-deep pt-5">
                <h3 className="text-[32px] leading-tight">{t(s.name)}</h3>
                <p className="mt-2 max-w-[30em]">{t(s.text)}</p>
              </div>
            ))}
          </div>
        </section>
        <section className="pad py-14 md:py-20">
          <h2 className={h2}><Title {...COPY.comingUp} /></h2>
          <ul className="mb-8 mt-7 border-t border-deep/30">
            {events.map((e) => (
              <li key={e.id} className="flex flex-wrap items-baseline gap-x-7 gap-y-1 border-b border-deep/30 py-4">
                <span className="flex-[0_0_130px] font-medium">{dateRange(e, lang)}</span>
                <span className="flex-[1_1_260px] font-serif text-[26px] leading-tight">{e.name}</span>
                <span className="text-[15px]">{t(KINDS[e.kind])}</span>
              </li>
            ))}
            {events.length === 0 && <li className="border-b border-deep/30 py-6">{t(COPY.noCityEvents)}</li>}
          </ul>
          <Go to={{ kind: 'events', lang }} className="btn">{t(COPY.calendar)}</Go>
        </section>
        <Newsletter />
      </main>
    </>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return <label className="block"><span className="mb-1.5 block font-medium">{label}</span>{children}</label>;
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
      <main id="content" className="mx-auto max-w-[760px] px-5 py-14 md:py-20">
        <form onSubmit={submit} className="grid gap-6">
          <Field label={t(COPY.eventName)}><input name="name" required maxLength={200} className="field" /></Field>
          <div className="grid gap-6 sm:grid-cols-2">
            <Field label={t(COPY.startDate)}><input type="date" name="startDate" required value={start} onChange={(e) => setStart(e.target.value)} className="field" /></Field>
            <Field label={t(COPY.endDate)}><input type="date" name="endDate" required min={start || undefined} className="field" /></Field>
          </div>
          <Field label={t(COPY.venue)}><input name="venue" required maxLength={300} className="field" /></Field>
          <Field label={t(COPY.activity)}>
            <select name="activity" className="field">{Object.entries(KINDS).map(([k, label]) => <option key={k} value={k}>{t(label)}</option>)}<option value="other">{t({ vi: 'Khác', en: 'Something else', ko: '기타', zh: '其他', es: 'Otra actividad', fr: 'Autre activité' })}</option></select>
          </Field>
          <Field label={t(COPY.link)}><input type="url" name="link" maxLength={500} placeholder="https://" className="field" /></Field>
          <Field label={t(COPY.details)}><textarea name="details" rows={5} maxLength={2000} className="field" /></Field>
          <Field label={t(COPY.yourEmail)}><input type="email" name="email" required maxLength={200} autoComplete="email" className="field" /></Field>
          <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
          <div>
            <button type="submit" disabled={state === 'sending'} className="btn">{t(state === 'sending' ? COPY.sending : COPY.sendEvent)}</button>
            <StatusLine state={state} done={COPY.eventSent} />
          </div>
        </form>
      </main>
    </>
  );
}

export function AboutPage() {
  const { t } = useLang();
  return (
    <>
      <PageHeader><Title {...COPY.aboutTitle} /></PageHeader>
      <main id="content">
        <div className="mx-auto max-w-[720px] px-5 py-14 text-lg leading-relaxed md:py-20">
          {COPY.aboutBody.map((p, i) => <p key={i} className={i === 0 ? 'mb-8 font-serif text-[30px] leading-[1.35]' : 'mb-6'}>{t(p)}</p>)}
        </div>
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
      <main id="content" className="pad flex flex-wrap gap-3 py-14">
        <Go to={{ kind: 'home', lang }} className="btn">{t(COPY.home)}</Go>
        <Go to={{ kind: 'events', lang }} className="btn-line">{t(COPY.events)}</Go>
      </main>
    </>
  );
}
