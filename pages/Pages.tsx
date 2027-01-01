import React, { useEffect, useState } from 'react';
import Calendar, { EventSocialLinks, KIND_THEME, placeOf } from '../components/Calendar';
import { sendForm, SendState, StatusLine } from '../components/forms';
import Newsletter from '../components/Newsletter';
import PartnerMarquee from '../components/PartnerMarquee';
import { Go, PageHeader, Title, useLang } from '../components/Site';
import { CityTile, StoryRow } from '../components/Tiles';
import { CITIES } from '../data/cities';
import { COPY } from '../data/copy';
import { DISCIPLINES } from '../data/disciplines';
import { eventImage, EVENTS, KINDS } from '../data/events';
import { GUIDES } from '../data/guides';
import { STORIES } from '../data/stories';
import { dateRange, toDay, today } from '../utils/dates';
import type { SportId } from '../utils/routes';

const TONES = ['bg-foam', 'bg-sun', 'bg-aqua', 'bg-seafoam'];
const h2 = 'text-[clamp(34px,4vw,52px)] leading-[1.05] tracking-[-0.025em]';
const SAVED_KEY = 'vietwell-saved-events';

function HeartIcon({ filled }: { filled: boolean }) {
  return (
    <svg viewBox="0 0 24 24" className="h-[18px] w-[18px]" aria-hidden="true" fill={filled ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.9">
      <path d="M12 20.5C4 15 3 11 3 8.5A4.7 4.7 0 0 1 12 6.5 4.7 4.7 0 0 1 21 8.5C21 11 20 15 12 20.5Z" />
    </svg>
  );
}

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

export function SportPage({ id }: { id: SportId }) {
  const { lang, t } = useLang();
  const sport = DISCIPLINES.find((d) => d.id === id)!;
  const guide = GUIDES.find((g) => g.id === sport.guideId);
  const story = sport.storyId ? STORIES.find((s) => s.id === sport.storyId) : undefined;
  const events = EVENTS.filter((e) => e.inVietnam && sport.eventKinds.includes(e.kind) && toDay(e.end) >= today());
  const [saved, setSaved] = useState<string[]>([]);
  const [failedImages, setFailedImages] = useState<Record<string, true>>({});

  useEffect(() => {
    try {
      const stored = JSON.parse(localStorage.getItem(SAVED_KEY) || '[]');
      if (Array.isArray(stored)) setSaved(stored.filter((eid) => EVENTS.some((e) => e.id === eid)));
    } catch { /* private browsing */ }
  }, []);

  const toggleSave = (eventId: string) => {
    const next = saved.includes(eventId) ? saved.filter((x) => x !== eventId) : [...saved, eventId];
    setSaved(next);
    try { localStorage.setItem(SAVED_KEY, JSON.stringify(next)); } catch { /* private browsing */ }
  };

  return (
    <>
      <PageHeader intro={t(sport.intro)}>{t(sport.label)}</PageHeader>
      <main id="content" className="bg-mist">
        <div className="mx-auto max-w-[1380px] px-5 py-10 md:px-8 md:py-14">
          {/* Quick switcher across all four dedicated sport pages */}
          <nav aria-label={t(COPY.sports)} className="mb-8 flex flex-wrap gap-2">
            {DISCIPLINES.map((item) => {
              const active = item.id === id;
              return (
                <Go
                  key={item.id}
                  to={{ kind: 'sport', lang, id: item.id }}
                  aria-current={active ? 'page' : undefined}
                  className={`inline-flex min-h-[40px] items-center whitespace-nowrap rounded-full border-2 border-deep px-4 text-[13px] font-semibold transition-transform duration-150 hover:-translate-y-0.5 motion-reduce:transition-none ${
                    active
                      ? `${item.accent} text-deep shadow-[3px_3px_0_#0F3D4A]`
                      : 'bg-white text-deep hover:bg-foam'
                  }`}
                >
                  {t(item.label)}
                </Go>
              );
            })}
          </nav>

          {/* Featured sport visual card */}
          {!failedImages[sport.image] && (
            <div className="mb-12 overflow-hidden rounded-3xl border-2 border-deep bg-white shadow-[7px_7px_0_#0F3D4A]">
              <div className={`flex flex-wrap items-center justify-between gap-2 border-b-2 border-deep px-6 py-3 ${sport.accent}`}>
                <span className="text-[11px] font-bold uppercase tracking-[0.12em] text-deep">{t(sport.kicker)}</span>
                <span className="text-[12px] font-semibold text-deep/80">
                  {events.length}{' '}
                  {t({ vi: 'sự kiện sắp tới', en: 'upcoming events', ko: '다가오는 일정', zh: '场即将举办', es: 'eventos próximos', fr: 'événements à venir' })}
                </span>
              </div>
              <div className="p-3.5 md:p-5">
                <div className="aspect-[16/9] max-h-[460px] w-full overflow-hidden rounded-2xl border-2 border-deep bg-deep/10">
                  <img
                    src={sport.image}
                    alt={t(sport.imageAlt)}
                    referrerPolicy="no-referrer"
                    style={{ objectPosition: sport.focus }}
                    onError={() => setFailedImages((prev) => ({ ...prev, [sport.image]: true }))}
                    className="block h-full w-full object-cover"
                  />
                </div>
              </div>
            </div>
          )}

          {/* Upcoming Việt Nam events for this sport */}
          <section aria-labelledby="sport-events-heading">
            <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
              <h2 id="sport-events-heading" className={h2}>
                <Title {...COPY.comingUp} />
              </h2>
              <Go to={{ kind: 'events', lang }} className="btn-line">
                {t(COPY.seeCalendar)}
              </Go>
            </div>

            {events.length > 0 ? (
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {events.map((e) => {
                  const poster = eventImage(e);
                  const isSaved = saved.includes(e.id);
                  const theme = KIND_THEME[e.kind];
                  return (
                    <article
                      key={e.id}
                      className="flex flex-col overflow-hidden rounded-3xl border-2 border-deep bg-white shadow-[5px_5px_0_#0F3D4A]"
                    >
                      <div className={`flex items-center justify-between gap-2 border-b-2 border-deep px-5 py-2.5 ${theme.bg}`}>
                        <span className="truncate text-[11px] font-bold uppercase tracking-[0.08em] text-deep">
                          {dateRange(e, lang)}
                        </span>
                        <span className="shrink-0 text-[11px] font-bold uppercase tracking-[0.06em] text-deep/80">
                          {t(KINDS[e.kind])}
                        </span>
                      </div>

                      <div className="p-4 pb-0">
                        <div className={`aspect-[16/10] w-full overflow-hidden rounded-2xl border-2 border-deep ${poster && !failedImages[poster.src] ? 'bg-deep/10' : theme.soft}`}>
                          {poster && !failedImages[poster.src] ? (
                            <img
                              src={poster.src}
                              alt={t(poster.alt)}
                              loading="lazy"
                              referrerPolicy="no-referrer"
                              style={{ objectPosition: poster.focus }}
                              onError={() => setFailedImages((prev) => ({ ...prev, [poster.src]: true }))}
                              className="block h-full w-full object-cover"
                            />
                          ) : (
                            <div className="flex h-full w-full flex-col items-center justify-center p-5 text-center text-deep">
                              <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-sea">{t(KINDS[e.kind])}</span>
                              <span className="mt-1.5 text-balance font-serif text-[24px] font-medium leading-tight">{e.short || e.name}</span>
                            </div>
                          )}
                        </div>
                      </div>

                      <div className="relative my-4 flex items-center" aria-hidden="true">
                        <span className="absolute -left-2.5 h-5 w-5 rounded-full border-2 border-deep bg-mist" />
                        <div className="w-full border-t-2 border-dashed border-deep/20" />
                        <span className="absolute -right-2.5 h-5 w-5 rounded-full border-2 border-deep bg-mist" />
                      </div>

                      <div className="flex flex-1 flex-col justify-between px-5 pb-5">
                        <div>
                          <p className="text-[12px] font-bold uppercase tracking-[0.06em] text-sea">
                            {placeOf(e, lang)}
                            {e.tentative && (
                              <span className="ml-2 inline-block rounded-full border border-deep bg-white px-2 py-px text-[10px] font-bold normal-case tracking-normal text-deep">
                                {t(COPY.tentative)}
                              </span>
                            )}
                          </p>
                          <h3 className="mt-1 font-serif text-[26px] font-medium leading-[1.1] tracking-[-0.015em] text-deep">
                            {e.name}
                          </h3>
                          <p className="mt-2.5 text-[15px] leading-relaxed text-deep/85">{t(e.about)}</p>
                        </div>

                        <div className="mt-5 space-y-3">
                          <div className="flex flex-wrap gap-2 text-[13px]">
                            {e.url && (
                              <a href={e.url} target="_blank" rel="noopener noreferrer" className="btn">
                                {t(COPY.official)}
                              </a>
                            )}
                            {!e.url && e.listing && (
                              <a href={e.listing} target="_blank" rel="noopener noreferrer" className="btn-line">
                                {t(COPY.seeListing)}
                              </a>
                            )}
                            <button
                              type="button"
                              aria-pressed={isSaved}
                              onClick={() => toggleSave(e.id)}
                              className={isSaved ? 'btn-sun' : 'btn-line'}
                            >
                              <HeartIcon filled={isSaved} />
                              {t(isSaved ? COPY.saved : COPY.save)}
                            </button>
                          </div>
                          {e.socials && e.socials.length > 0 && <EventSocialLinks socials={e.socials} />}
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            ) : (
              <div className="rounded-3xl border-2 border-dashed border-deep/30 bg-white p-8 text-center shadow-[4px_4px_0_#0F3D4A]">
                <p className="text-[16px] text-deep/85">{t(COPY.noneYet)}</p>
                <div className="mt-5 flex flex-wrap justify-center gap-3">
                  <Go to={{ kind: 'events', lang }} className="btn">{t(COPY.seeCalendar)}</Go>
                  <Go to={{ kind: 'add', lang }} className="btn-sun">{t(COPY.addEvent)}</Go>
                </div>
              </div>
            )}
          </section>

          {/* Beginner guide for this discipline */}
          {guide && (
            <section className="mt-14 overflow-hidden rounded-3xl border-2 border-deep bg-white shadow-[6px_6px_0_#0F3D4A]">
              <div className={`flex flex-wrap items-end justify-between gap-4 border-b-2 border-deep px-6 py-6 md:px-9 md:py-7 ${guide.tone}`}>
                <div>
                  <p className="mb-1 text-[11px] font-bold uppercase tracking-[0.12em] text-deep/75">
                    {t(COPY.learn)}
                  </p>
                  <h2 className={h2}>{t(guide.name)}</h2>
                  <p className="mt-2 max-w-[38em] text-[17px] text-deep/90">{t(guide.line)}</p>
                </div>
                <Go to={{ kind: 'learn', lang }} hash={guide.id} className="btn">
                  {t(COPY.readGuide)}
                </Go>
              </div>
              <div className="grid gap-6 p-6 md:grid-cols-3 md:gap-8 md:p-9">
                {([[COPY.why, guide.why], [COPY.firstTime, guide.first], [COPY.inVietnamTip, guide.local]] as const).map(([label, text]) => (
                  <div key={label.en} className="border-t-2 border-dashed border-deep/20 pt-4">
                    <h3 className="text-[23px] leading-tight text-deep">{t(label)}</h3>
                    <p className="mt-2.5 text-[15.5px] leading-relaxed text-deep/85">{t(text)}</p>
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>

        {/* Related editorial story */}
        {story && (
          <section className="border-t-2 border-deep/15 bg-sand py-14 md:py-20">
            <div className="mx-auto max-w-[1380px] px-5 md:px-8">
              <h2 className={`mb-8 ${h2}`}><Title {...COPY.moreStories} /></h2>
              <StoryRow story={story} tone={sport.accent} />
            </div>
          </section>
        )}

        <Newsletter />
      </main>
    </>
  );
}

export function ClubsPage() {
  const { lang, t } = useLang();
  const communities = [
    {
      id: 'the-clubhaus',
      name: 'The Clubhaus',
      area: { vi: 'TP. Hồ Chí Minh', en: 'Ho Chi Minh City', ko: '호찌민시', zh: '胡志明市', es: 'Ciudad Ho Chi Minh', fr: 'Hô Chi Minh-Ville' },
      kind: { vi: 'Thể thao & Wellness', en: 'Social sports & wellness', ko: '소셜 스포츠 & 웰니스', zh: '社交运动与健康', es: 'Deporte social y bienestar', fr: 'Sport social & bien-être' },
      tone: 'bg-seafoam',
      url: 'https://theclubhaus.vn',
      image: '/images/clubhaus/bulky-myth.webp',
      about: {
        vi: 'Cộng đồng thể thao và lối sống khỏe tại TP. Hồ Chí Minh — nơi tổ chức buổi tập nhóm, chia sẻ kiến thức gần gũi và xuất bản Việt Well.',
        en: 'A social sports and wellness community in Ho Chi Minh City hosting group movement sessions, accessible guides, and publishing Việt Well.',
        ko: '그룹 운동 세션과 유익한 가이드를 운영하며 Việt Well을 발행하는 호찌민시의 소셜 스포츠·웰니스 커뮤니티입니다.',
        zh: '位于胡志明市的社交运动与健康社群，举办线下团体训练、分享实用指南，并出版 Việt Well。',
        es: 'Comunidad de deporte social y bienestar en Ciudad Ho Chi Minh que organiza sesiones grupales y publica Việt Well.',
        fr: 'Communauté de sport social et bien-être à Hô Chi Minh-Ville proposant des séances collectives et éditant Việt Well.',
      },
    },
    {
      id: 'farun',
      name: 'FARUN',
      area: { vi: 'TP. Hồ Chí Minh', en: 'Ho Chi Minh City', ko: '호찌민시', zh: '胡志明市', es: 'Ciudad Ho Chi Minh', fr: 'Hô Chi Minh-Ville' },
      kind: { vi: 'Chạy bộ cộng đồng', en: 'Running community', ko: '러닝 커뮤니티', zh: '跑步社群', es: 'Club de running', fr: 'Club de course' },
      tone: 'bg-sun',
      url: 'https://theclubhaus.vn/tin-tuc/farun-1-year-1000-members',
      image: '/images/clubhaus/farun-track.webp',
      about: {
        vi: 'Câu lạc bộ chạy bộ gắn kết đông đảo người chạy tại TP. Hồ Chí Minh với các buổi tập track như FARUN Hit The Track tại Sân vận động Quận 8.',
        en: 'An active running community bringing runners together across Ho Chi Minh City for track sessions like FARUN Hit The Track at District 8 Stadium.',
        ko: '8군 스타디움의 FARUN Hit The Track 등 정기 트랙 세션을 통해 호찌민 러너들을 잇는 활발한 러닝 커뮤니티입니다.',
        zh: '连接胡志明市跑者的活跃跑团，定期在第八郡体育场举办 FARUN Hit The Track 等跑道训练。',
        es: 'Comunidad de running que reúne a corredores en Ciudad Ho Chi Minh para entrenamientos en pista como FARUN Hit The Track.',
        fr: 'Communauté de course réunissant les coureurs de Hô Chi Minh-Ville autour de séances sur piste comme FARUN Hit The Track.',
      },
    },
  ];

  return (
    <>
      <PageHeader intro={t(COPY.clubsText)}><Title {...COPY.clubsTitle} /></PageHeader>
      <main id="content" className="bg-mist">
        <div className="mx-auto max-w-[1380px] px-5 py-14 md:px-8 md:py-20">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {communities.map((club) => (
              <article
                key={club.id}
                className="flex flex-col overflow-hidden rounded-3xl border-2 border-deep bg-white shadow-[6px_6px_0_#0F3D4A]"
              >
                <div className={`flex flex-wrap items-center justify-between gap-2 border-b-2 border-deep px-6 py-3 ${club.tone}`}>
                  <span className="text-[11px] font-bold uppercase tracking-[0.1em] text-deep">{t(club.kind)}</span>
                  <span className="text-[12px] font-semibold text-deep/80">{t(club.area)}</span>
                </div>
                <div className="p-5 pb-0">
                  <div className="aspect-[16/10] w-full overflow-hidden rounded-2xl border-2 border-deep bg-deep/10">
                    <img src={club.image} alt={club.name} className="block h-full w-full object-cover object-center" />
                  </div>
                </div>
                <div className="relative my-5 flex items-center" aria-hidden="true">
                  <span className="absolute -left-3 h-6 w-6 rounded-full border-2 border-deep bg-mist" />
                  <div className="w-full border-t-2 border-dashed border-deep/25" />
                  <span className="absolute -right-3 h-6 w-6 rounded-full border-2 border-deep bg-mist" />
                </div>
                <div className="flex flex-1 flex-col justify-between px-6 pb-6">
                  <div>
                    <h2 className="font-serif text-[32px] font-medium leading-tight tracking-[-0.02em] text-deep">{club.name}</h2>
                    <p className="mt-3 text-[15.5px] leading-relaxed text-deep/85">{t(club.about)}</p>
                  </div>
                  <div className="mt-5">
                    <a href={club.url} target="_blank" rel="noopener noreferrer" className="btn">
                      {t({ vi: 'Xem cộng đồng', en: 'Visit community', ko: '커뮤니티 보기', zh: '访问社群', es: 'Ver comunidad', fr: 'Voir la communauté' })}
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-10 overflow-hidden rounded-3xl border-2 border-dashed border-deep/35 bg-white p-7 text-center shadow-[4px_4px_0_#0F3D4A] md:p-10">
            <h2 className="font-serif text-[clamp(26px,3vw,36px)] font-medium leading-tight text-deep">
              {t({
                vi: 'Bạn đang dẫn dắt một câu lạc bộ tại Việt Nam?',
                en: 'Running a club in Việt Nam?',
                ko: '베트남에서 클럽을 운영하고 계신가요?',
                zh: '你在越南运营运动俱乐部吗？',
                es: '¿Diriges un club en Vietnam?',
                fr: 'Vous animez un club au Vietnam ?',
              })}
            </h2>
            <p className="mx-auto mt-3 max-w-[42em] text-[15.5px] leading-relaxed text-deep/80">
              {t({
                vi: 'Gửi tên câu lạc bộ, bộ môn, thành phố và đường dẫn chính thức để chúng tôi cập nhật vào danh bạ cộng đồng.',
                en: 'Share your club name, sport, city, and official link so we can add your community to the directory.',
                ko: '클럽 이름, 종목, 도시, 공식 링크를 보내주시면 디렉터리에 소개해 드리겠습니다.',
                zh: '分享你的俱乐部名称、项目、城市与官方链接，方便我们收录到社区名录。',
                es: 'Comparte el nombre, deporte, ciudad y enlace oficial de tu club para sumarlo al directorio.',
                fr: 'Partagez le nom, le sport, la ville et le lien officiel de votre club pour rejoindre l’annuaire.',
              })}
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <Go to={{ kind: 'add', lang }} className="btn-sun">
                {t({ vi: 'Giới thiệu câu lạc bộ', en: 'Submit a club', ko: '클럽 제보하기', zh: '提交俱乐部', es: 'Enviar un club', fr: 'Proposer un club' })}
              </Go>
              <Go to={{ kind: 'events', lang }} className="btn-line">
                {t(COPY.events)}
              </Go>
            </div>
          </div>
        </div>
        <Newsletter />
      </main>
    </>
  );
}

export function CoachesPage() {
  const { lang, t } = useLang();
  return (
    <>
      <PageHeader intro={t(COPY.coachesText)}><Title {...COPY.coachesTitle} /></PageHeader>
      <main id="content" className="bg-mist">
        <div className="mx-auto max-w-[1380px] px-5 py-14 md:px-8 md:py-20">
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {GUIDES.map((g) => (
              <div
                key={g.id}
                className="flex flex-col overflow-hidden rounded-3xl border-2 border-deep bg-white shadow-[5px_5px_0_#0F3D4A]"
              >
                <div className={`border-b-2 border-deep px-5 py-4 ${g.tone}`}>
                  <h2 className="font-serif text-[28px] font-medium leading-tight text-deep">{t(g.name)}</h2>
                </div>
                <div className="flex flex-1 flex-col justify-between p-5">
                  <p className="text-[15px] leading-relaxed text-deep/85">{t(g.line)}</p>
                  <Go to={{ kind: 'learn', lang }} hash={g.id} className="mt-5 inline-flex items-center gap-1.5 text-[14px] font-semibold text-deep underline decoration-2 underline-offset-4 hover:text-sea">
                    {t(COPY.readGuide)}
                  </Go>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-10 overflow-hidden rounded-3xl border-2 border-deep bg-white shadow-[8px_8px_0_#0F3D4A]">
            <div className="border-b-2 border-deep bg-sun px-6 py-3.5 md:px-10">
              <p className="text-[11px] font-bold uppercase tracking-[0.12em] text-deep">
                {t({ vi: 'DANH BẠ ĐANG MỞ', en: 'DIRECTORY OPEN', ko: '디렉터리 모집 중', zh: '名录开放收录', es: 'DIRECTORIO ABIERTO', fr: 'ANNUAIRE OUVERT' })}
              </p>
            </div>
            <div className="p-7 md:p-10">
              <h2 className="font-serif text-[clamp(28px,3.4vw,42px)] font-medium leading-[1.08] tracking-[-0.02em] text-deep">
                {t({
                  vi: 'Danh bạ huấn luyện viên đang được tuyển chọn',
                  en: 'Our coach directory is currently being curated',
                  ko: '코치 디렉터리를 큐레이션하고 있습니다',
                  zh: '教练名录正在精选收录中',
                  es: 'Estamos seleccionando nuestro directorio de entrenadores',
                  fr: 'Notre annuaire de coachs est en cours de sélection',
                })}
              </h2>
              <p className="mt-3 max-w-[48em] text-[16px] leading-relaxed text-deep/85">
                {t({
                  vi: 'Chúng tôi chỉ giới thiệu huấn luyện viên thật đã được xác minh tại Việt Nam. Nếu bạn đang huấn luyện chạy bộ, thể lực, HYROX, pickleball hay pilates và muốn đồng hành cùng cộng đồng Việt Well, hãy gửi thông tin cho chúng tôi.',
                  en: 'We only feature real, verified coaches working in Việt Nam. If you coach running, strength, HYROX, pickleball, or pilates and would like to be listed for the Việt Well community, send us your details.',
                  ko: '베트남에서 활동 중인 검증된 실제 코치만 소개합니다. 러닝, 근력, HYROX, 피클볼, 필라테스 코치라면 정보를 보내주세요.',
                  zh: '我们仅收录在越南执教、经过核实的真实教练。如果你从事跑步、力量、HYROX、匹克球或普拉提教学，欢迎向我们提交资料。',
                  es: 'Solo incluimos entrenadores reales y verificados en Vietnam. Si entrenas running, fuerza, HYROX, pickleball o pilates, envíanos tus datos.',
                  fr: 'Nous présentons uniquement de vrais coachs vérifiés au Vietnam. Si vous encadrez la course, le renforcement, l’HYROX, le pickleball ou le pilates, envoyez-nous vos coordonnées.',
                })}
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Go to={{ kind: 'add', lang }} className="btn">
                  {t({ vi: 'Đăng ký hồ sơ Coach', en: 'Submit coach profile', ko: '코치 프로필 등록', zh: '提交教练资料', es: 'Enviar perfil de coach', fr: 'Proposer un profil coach' })}
                </Go>
                <Go to={{ kind: 'clubs', lang }} className="btn-line">
                  {t(COPY.clubs)}
                </Go>
              </div>
            </div>
          </div>
        </div>
        <Newsletter />
      </main>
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
