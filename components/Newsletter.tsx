import React, { useState } from 'react';
import { COPY } from '../data/copy';
import type { Text } from '../utils/routes';
import { sendForm, SendState, StatusLine } from './forms';
import { Title, useLang } from './Site';

const CLUBHAUS_NEWS_URL = 'https://theclubhaus.vn/tin-tuc';

interface NewsItem {
  id: string;
  url: string;
  image: string;
  date: Text;
  title: Text;
  summary: Text;
}

const HIGHLIGHT_NEWS: NewsItem[] = [
  {
    id: 'farun-1-year',
    url: 'https://theclubhaus.vn/tin-tuc/farun-1-year-1000-members',
    image: '/images/clubhaus/farun-track.jpg',
    date: { vi: '13/12/2026', en: '13 Dec 2026', ko: '2026.12.13', zh: '2026年12月13日', es: '13 dic 2026', fr: '13 déc. 2026' },
    title: {
      vi: 'FARUN kỷ niệm 1 năm thành lập tại TP.HCM',
      en: 'FARUN marks its first anniversary in Ho Chi Minh City',
      ko: '호찌민 러닝 커뮤니티 FARUN 1주년 기념',
      zh: '胡志明市跑团 FARUN 迎来一周年纪念',
      es: 'FARUN celebra su primer aniversario en Ciudad Ho Chi Minh',
      fr: 'FARUN fête son premier anniversaire à Hô Chi Minh-Ville',
    },
    summary: {
      vi: 'Sự kiện FARUN Hit The Track tại Sân vận động Quận 8 đánh dấu hành trình một năm gắn kết cộng đồng chạy bộ.',
      en: 'The FARUN Hit The Track gathering at District 8 Stadium celebrates a full year of community running.',
      ko: '8군 스타디움에서 열린 FARUN Hit The Track 행사로 1년간의 러닝 커뮤니티 여정을 기념했습니다.',
      zh: '在胡志明市第八郡体育场举办的 FARUN Hit The Track 活动纪念社区跑团一周年历程。',
      es: 'El encuentro FARUN Hit The Track en el estadio del Distrito 8 celebra un año de running comunitario.',
      fr: 'L’événement FARUN Hit The Track au stade du District 8 célèbre une année de course en communauté.',
    },
  },
  {
    id: 'beginner-bulky-myth',
    url: 'https://theclubhaus.vn/tin-tuc/beginner-bulky-muscle-myth',
    image: '/images/clubhaus/bulky-myth.jpg',
    date: { vi: '16/12/2026', en: '16 Dec 2026', ko: '2026.12.16', zh: '2026年12月16日', es: '16 dic 2026', fr: '16 déc. 2026' },
    title: {
      vi: 'Giải mã nỗi sợ “to bắp chân, đô vai” khi mới tập',
      en: 'Clearing up the fear of getting “bulky” as a beginner',
      ko: '입문자가 걱정하는 “근육이 너무 커질까?” 오해 풀기',
      zh: '破解新手“练腿变粗、练肩变壮”的常见误区',
      es: 'Desmintiendo el miedo a ganar demasiado volumen al empezar',
      fr: 'Déconstruire la peur de « prendre trop de volume » au début',
    },
    summary: {
      vi: 'Tập tạ đúng cách giúp cơ thể săn chắc và khỏe hơn chứ không dễ phình to như nhiều người mới lo lắng.',
      en: 'Building noticeable muscle mass takes years of surplus eating—strength training helps beginners feel firmer and stronger.',
      ko: '눈에 띄는 근비대는 오랜 기간의 식단과 훈련이 필요하며, 근력 운동은 탄탄함과 체력을 키워줍니다.',
      zh: '明显的肌肉围度增长需要长期专项训练与热量盈余，新手力量训练只会让体态更紧致有力。',
      es: 'Ganar volumen notable lleva años; entrenar fuerza ayuda a sentirse más firme y resistente.',
      fr: 'Gagner un volume marqué demande des années ; le renforcement aide surtout à se sentir plus tonique.',
    },
  },
  {
    id: 'zone-2-cardio',
    url: 'https://theclubhaus.vn/tin-tuc/zone-2-cardio-endurance',
    image: '/images/clubhaus/zone-2.jpg',
    date: { vi: '02/12/2026', en: '2 Dec 2026', ko: '2026.12.02', zh: '2026年12月2日', es: '2 dic 2026', fr: '2 déc. 2026' },
    title: {
      vi: 'Zone 2 Cardio: Rèn sức bền mà không kiệt sức',
      en: 'Zone 2 cardio: build endurance without burning out',
      ko: '존 2 카디오: 지치지 않고 지구력 키우기',
      zh: 'Zone 2 有氧训练：不透支体力的耐力秘诀',
      es: 'Cardio Zona 2: gana resistencia sin agotarte',
      fr: 'Cardio Zone 2 : gagner en endurance sans s’épuiser',
    },
    summary: {
      vi: 'Tập ở nhịp tim nhẹ vừa đủ để vẫn trò chuyện bình thường lại là nền tảng bền vững cho tim phổi và sức bền.',
      en: 'Training at an easy conversational pace creates a steady aerobic base without wearing you down.',
      ko: '대화가 가능한 편안한 심박수로 운동하면 과부하 없이 탄탄한 유산소 기초를 다질 수 있습니다.',
      zh: '保持能轻松交谈的低强度心率区间，反而最适合打好持久的有氧耐力基础。',
      es: 'Entrenar a un ritmo cómodo en el que puedas hablar construye una base aeróbica sólida.',
      fr: 'S’entraîner à une allure permettant de parler bâtit une base d’endurance durable.',
    },
  },
  {
    id: 'hyrox-worlds-hk',
    url: 'https://theclubhaus.vn/tin-tuc/hyrox-world-championships-2027-hong-kong',
    image: '/images/clubhaus/hyrox-hk.jpg',
    date: { vi: '22/11/2026', en: '22 Nov 2026', ko: '2026.11.22', zh: '2026年11月22日', es: '22 nov 2026', fr: '22 nov. 2026' },
    title: {
      vi: 'Hồng Kông đăng cai Giải vô địch thế giới HYROX 2027',
      en: 'Hong Kong to host the 2027 HYROX World Championships',
      ko: '홍콩, 2027 HYROX 세계선수권대회 개최',
      zh: '中国香港将主办 2027 年 HYROX 世界锦标赛',
      es: 'Hong Kong acogerá el Mundial HYROX 2027',
      fr: 'Hong Kong accueillera les Championnats du monde HYROX 2027',
    },
    summary: {
      vi: 'Lần đầu tiên chung kết thế giới của giải đua thể lực đa năng đến châu Á từ ngày 10 đến 13/6/2027.',
      en: 'For the first time, the global fitness racing finale comes to Asia from 10 to 13 June 2027.',
      ko: '피트니스 레이싱 세계 파이널이 처음으로 아시아에서 2027년 6월 10~13일 열립니다.',
      zh: '全球综合体能赛总决赛首次落地亚洲，将于 2027 年 6 月 10 日至 13 日举行。',
      es: 'Por primera vez la final mundial llega a Asia, del 10 al 13 de junio de 2027.',
      fr: 'Pour la première fois, la finale mondiale se tient en Asie du 10 au 13 juin 2027.',
    },
  },
];

function ArrowUpRight() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M7 17L17 7M9 7h8v8" />
    </svg>
  );
}

export default function Newsletter() {
  const { lang, t } = useLang();
  const [state, setState] = useState<SendState>('idle');

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    setState('sending');
    const result = await sendForm('newsletter', form, lang);
    setState(result);
    if (result === 'done') form.reset();
  };

  return (
    <section className="overflow-hidden border-t-2 border-deep/15 bg-sand py-14 md:py-20">
      <div className="mx-auto max-w-[1380px] px-5 md:px-8">
        {/* Framed press ticket card for weekend newsletter */}
        <div className="flex flex-col overflow-hidden rounded-3xl border-2 border-deep bg-white shadow-[8px_8px_0_#0F3D4A] lg:flex-row">
          <div className="relative h-[clamp(260px,32vw,420px)] w-full shrink-0 overflow-hidden border-b-2 border-deep bg-deep/10 lg:h-auto lg:w-[44%] lg:border-b-0 lg:border-r-2">
            <img
              src="/images/outdoor-class.webp"
              alt={t({
                vi: 'Một phụ nữ mỉm cười trong lớp tập ngoài trời',
                en: 'A smiling woman at an outdoor group class',
                ko: '야외 그룹 클래스에서 미소 짓는 여성',
                zh: '户外团体课上微笑的女士',
                es: 'Una mujer sonriendo en una clase grupal al aire libre',
                fr: 'Une femme souriante lors d’un cours collectif en plein air',
              })}
              loading="lazy"
              className="block h-full w-full object-cover object-[50%_30%]"
            />
          </div>
          <div className="flex min-w-0 flex-1 flex-col justify-center bg-seafoam p-6 md:p-10 lg:p-12">
            <p className="text-[12px] font-bold uppercase tracking-[0.12em] text-deep/75">
              theclubhaus.vn/tin-tuc
            </p>
            <h2 className="mt-2 text-[clamp(38px,4.6vw,64px)] leading-[0.98] tracking-[-0.03em] text-deep">
              <a
                href={CLUBHAUS_NEWS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="decoration-2 underline-offset-8 hover:underline"
              >
                <Title {...COPY.weekendList} />
              </a>
            </h2>
            <p className="mb-6 mt-4 max-w-[36em] text-[16px] leading-relaxed text-deep/90">{t(COPY.weekendText)}</p>
            <form onSubmit={submit} className="flex flex-wrap gap-3">
              <input
                type="email"
                name="email"
                required
                maxLength={200}
                aria-label={t(COPY.email)}
                placeholder={t(COPY.email)}
                autoComplete="email"
                className="h-[48px] min-w-0 flex-[1_1_220px] rounded-full border-2 border-deep bg-white px-5 text-deep placeholder:text-deep/55 focus:shadow-[3px_3px_0_#0F3D4A] focus:outline-none"
              />
              <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
              <button type="submit" disabled={state === 'sending'} className="btn h-[48px]">
                {t(state === 'sending' ? COPY.sending : COPY.signUp)}
              </button>
            </form>
            <StatusLine state={state} done={COPY.signedUp} />
            <div className="mt-4 border-t-2 border-dashed border-deep/20 pt-4">
              <a
                href={CLUBHAUS_NEWS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[15px] font-semibold text-deep underline decoration-2 underline-offset-4 transition-opacity hover:opacity-75"
              >
                {t({
                  vi: 'Đọc tất cả bản tin tại The Clubhaus',
                  en: 'Read all news on The Clubhaus',
                  ko: 'The Clubhaus 전체 뉴스 보기',
                  zh: '前往 The Clubhaus 阅读全部资讯',
                  es: 'Leer todas las noticias en The Clubhaus',
                  fr: 'Lire toutes les actualités sur The Clubhaus',
                })}
                <ArrowUpRight />
              </a>
            </div>
          </div>
        </div>

        {/* Merged highlighted news from https://theclubhaus.vn/tin-tuc */}
        <div className="mt-14 md:mt-16">
          <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
            <div>
              <h3 className="font-serif text-[clamp(32px,3.6vw,48px)] font-medium leading-none tracking-[-0.025em] text-deep">
                {t({
                  vi: 'Tin nổi bật',
                  en: 'Highlighted news',
                  ko: '주요 소식',
                  zh: '精选资讯',
                  es: 'Noticias destacadas',
                  fr: 'Actualités à la une',
                })}
              </h3>
            </div>
            <a
              href={CLUBHAUS_NEWS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-line"
            >
              {t({
                vi: 'Xem tất cả tin tức',
                en: 'View all news',
                ko: '전체 소식 보기',
                zh: '查看全部资讯',
                es: 'Ver todas las noticias',
                fr: 'Voir toutes les actus',
              })}
              <ArrowUpRight />
            </a>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {HIGHLIGHT_NEWS.map((item) => (
              <a
                key={item.id}
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col overflow-hidden rounded-3xl border-2 border-deep bg-white shadow-[5px_5px_0_#0F3D4A] transition-transform duration-150 hover:-translate-y-1 hover:shadow-[7px_7px_0_#0F3D4A] motion-reduce:transition-none"
              >
                <div className="p-3.5 pb-0">
                  <div className="aspect-[4/5] w-full overflow-hidden rounded-2xl border-2 border-deep bg-deep/10">
                    <img
                      src={item.image}
                      alt={t(item.title)}
                      loading="lazy"
                      className="block h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                </div>
                <div className="relative my-3.5 flex items-center" aria-hidden="true">
                  <span className="absolute -left-2.5 h-5 w-5 rounded-full border-2 border-deep bg-sand" />
                  <div className="w-full border-t-2 border-dashed border-deep/20" />
                  <span className="absolute -right-2.5 h-5 w-5 rounded-full border-2 border-deep bg-sand" />
                </div>
                <div className="flex flex-1 flex-col px-4 pb-5">
                  <p className="text-[12px] font-bold uppercase tracking-[0.06em] tabular-nums text-sea">
                    {t(item.date)}
                  </p>
                  <h4 className="mt-1 font-serif text-[20px] font-medium leading-[1.18] text-deep group-hover:underline group-hover:decoration-2 group-hover:underline-offset-4">
                    {t(item.title)}
                  </h4>
                  <p className="mt-2 line-clamp-3 flex-1 text-[13.5px] leading-relaxed text-deep/80">
                    {t(item.summary)}
                  </p>
                  <span className="mt-4 inline-flex items-center gap-1 text-[13px] font-semibold text-deep">
                    {t({
                      vi: 'Đọc tiếp',
                      en: 'Read more',
                      ko: '더 읽기',
                      zh: '阅读全文',
                      es: 'Leer más',
                      fr: 'Lire la suite',
                    })}
                    <ArrowUpRight />
                  </span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
