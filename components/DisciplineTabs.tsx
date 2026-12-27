import React, { useEffect, useMemo, useRef, useState } from 'react';
import { COPY } from '../data/copy';
import { eventImage, EVENTS, Kind, KINDS, WellEvent } from '../data/events';
import { dateRange, googleCalendarUrl, toDay, today } from '../utils/dates';
import type { Lang, Route, Text } from '../utils/routes';
import { placeOf } from './Calendar';
import { Go, useLang } from './Site';

type TabId = 'all' | 'running' | 'pilates-yoga' | 'hybrid-hyrox' | 'pickleball';
type SportTabId = Exclude<TabId, 'all'>;

const SAVED_KEY = 'vietwell-saved-events';

interface SportTab {
  id: SportTabId;
  label: Text;
  kicker: Text;
  image: string;
  imageAlt: Text;
  focus: string;
  eventKinds: Kind[];
  guideLabel: Text;
  guideRoute: (lang: Lang) => Route;
  guideImage?: string;
  guideImageAlt?: Text;
  guideFocus?: string;
}

const SPORT_TABS: SportTab[] = [
  {
    id: 'running',
    label: {
      vi: 'Chạy bộ',
      en: 'Running',
      ko: '러닝',
      zh: '跑步',
      es: 'Running',
      fr: 'Course',
    },
    kicker: {
      vi: 'Đường phố, sân & địa hình',
      en: 'Road, track & trail',
      ko: '로드, 트랙 & 트레일',
      zh: '公路、跑道与越野',
      es: 'Asfalto, pista y trail',
      fr: 'Route, piste & trail',
    },
    image: '/assets/aistudio/781f2f165cd715c80226354be4164611_153e7659.jpg',
    imageAlt: {
      vi: 'Năm người chạy bộ leo bậc thang gỗ dưới bầu trời xanh',
      en: 'Five runners sprinting up wooden stairs against a clear blue sky',
      ko: '맑은 파란 하늘 아래 나무 계단을 달려 올라가는 다섯 명의 러너',
      zh: '五名跑者在晴朗蓝天下冲上木质台阶',
      es: 'Cinco corredores subiendo escaleras de madera bajo un cielo azul despejado',
      fr: 'Cinq coureurs gravissant des escaliers en bois sous un ciel bleu dégagé',
    },
    focus: '50% 35%',
    eventKinds: ['running'],
    guideLabel: {
      vi: 'Xem tất cả giải chạy',
      en: 'Explore all running events',
      ko: '모든 러닝 대회 보기',
      zh: '查看所有跑步赛事',
      es: 'Ver todas las carreras',
      fr: 'Voir toutes les courses',
    },
    guideRoute: (lang) => ({ kind: 'events', lang }),
  },
  {
    id: 'pilates-yoga',
    label: {
      vi: 'Pilates & Yoga',
      en: 'Pilates & Yoga',
      ko: '필라테스 & 요가',
      zh: '普拉提与瑜伽',
      es: 'Pilates y Yoga',
      fr: 'Pilates & Yoga',
    },
    kicker: {
      vi: 'Dẻo dai & hơi thở',
      en: 'Mobility & breath',
      ko: '유연성 & 호흡',
      zh: '柔韧与呼吸',
      es: 'Movilidad y respiración',
      fr: 'Mobilité & respiration',
    },
    image: '/assets/aistudio/e8a6e35030708fae155caabe2f743e6c_7fcc9be0.jpg',
    imageAlt: {
      vi: 'Năm phụ nữ trong trang phục trắng tập giãn cơ ngả người dưới trời xanh',
      en: 'Five women in white activewear practising a backbend stretch under blue sky',
      ko: '파란 하늘 아래 흰 운동복을 입은 다섯 여성이 백벤드 스트레칭을 하는 모습',
      zh: '五位身穿白色运动服的女性在蓝天下练习后弯伸展',
      es: 'Cinco mujeres con ropa deportiva blanca haciendo estiramientos bajo el cielo azul',
      fr: 'Cinq femmes en tenue blanche faisant des étirements sous le ciel bleu',
    },
    focus: '50% 50%',
    eventKinds: ['wellness'],
    guideLabel: {
      vi: 'Giãn cơ nhẹ buổi sáng',
      en: 'A gentle morning stretch',
      ko: '가벼운 아침 스트레칭',
      zh: '轻柔晨间伸展',
      es: 'Estiramiento suave de mañana',
      fr: 'Étirement doux du matin',
    },
    guideRoute: (lang) => ({ kind: 'story', lang, id: 'stretch' }),
    guideImage: '/assets/aistudio/1b5dd636c54dfe1c762e8b61a129bcda_fc2debfc.jpg',
    guideImageAlt: {
      vi: 'Một phụ nữ tập nghiêng lườn dưới nắng trên nền trời xanh',
      en: 'A woman doing a sunlit side-bend stretch against a clear blue sky',
      ko: '맑은 하늘 아래 햇빛을 받으며 옆구리 스트레칭을 하는 여성',
      zh: '一位女性在阳光与蓝天下练习侧弯伸展',
      es: 'Una mujer haciendo un estiramiento lateral al sol bajo el cielo azul',
      fr: 'Une femme faisant un étirement latéral au soleil sur fond de ciel bleu',
    },
    guideFocus: '50% 25%',
  },
  {
    id: 'hybrid-hyrox',
    label: {
      vi: 'Hybrid & HYROX',
      en: 'Hybrid & HYROX',
      ko: '하이브리드 & HYROX',
      zh: '混合体能与 HYROX',
      es: 'Híbrido y HYROX',
      fr: 'Hybride & HYROX',
    },
    kicker: {
      vi: 'Sức mạnh & sức bền',
      en: 'Strength & endurance',
      ko: '근력 & 지구력',
      zh: '力量与耐力',
      es: 'Fuerza y resistencia',
      fr: 'Force & endurance',
    },
    image: '/assets/aistudio/84c6a129d3d1a84f5a4be9de2f4dd0e1_fee0882c.jpg',
    imageAlt: {
      vi: 'Các vận động viên tập kết hợp tạ ấm, tạ đơn, dây kháng lực và giãn cơ',
      en: 'Athletes training together with kettlebells, dumbbells, resistance bands and mobility work',
      ko: '케틀벨, 덤벨, 저항 밴드, 모빌리티 운동을 함께 훈련하는 선수들',
      zh: '运动员们一起进行壶铃、哑铃、弹力带和柔韧性训练',
      es: 'Atletas entrenando juntos con pesas rusas, mancuernas, bandas y movilidad',
      fr: 'Des athlètes s’entraînant avec kettlebells, haltères, élastiques et mobilité',
    },
    focus: '50% 25%',
    eventKinds: ['hyrox', 'triathlon'],
    guideLabel: {
      vi: 'Chuẩn bị cho HYROX Hà Nội',
      en: 'Getting ready for HYROX Hanoi',
      ko: 'HYROX 하노이 준비하기',
      zh: '备战 HYROX 河内站',
      es: 'Preparándose para HYROX Hanói',
      fr: 'Se préparer pour HYROX Hanoï',
    },
    guideRoute: (lang) => ({ kind: 'story', lang, id: 'hyrox' }),
  },
  {
    id: 'pickleball',
    label: {
      vi: 'Pickleball',
      en: 'Pickleball',
      ko: '피클볼',
      zh: '匹克球',
      es: 'Pickleball',
      fr: 'Pickleball',
    },
    kicker: {
      vi: 'Thể thao sân đấu kết nối',
      en: 'Social court sport',
      ko: '소셜 코트 스포츠',
      zh: '社交球场运动',
      es: 'Deporte social de cancha',
      fr: 'Sport de raquette convivial',
    },
    image: '/images/ppa/ppa-asia-photo.png',
    imageAlt: {
      vi: 'Toàn cảnh sân đấu xanh chật kín khán giả tại giải PPA Tour Asia',
      en: 'Aerial view of a packed blue stadium court at a PPA Tour Asia tournament',
      ko: '관중이 가득 찬 PPA 투어 아시아 블루 스타디움 코트 전경',
      zh: '座无虚席的 PPA 亚洲巡回赛蓝色主球场全景',
      es: 'Vista aérea de una pista azul llena de público en un torneo PPA Tour Asia',
      fr: 'Vue d’ensemble d’un court bleu comble lors d’un tournoi PPA Tour Asia',
    },
    focus: '50% 48%',
    eventKinds: ['pickleball'],
    guideLabel: {
      vi: 'Trận pickleball đầu tiên',
      en: 'Your first pickleball game',
      ko: '첫 피클볼 경기 가이드',
      zh: '你的第一场匹克球',
      es: 'Tu primer partido de pickleball',
      fr: 'Votre première partie de pickleball',
    },
    guideRoute: (lang) => ({ kind: 'story', lang, id: 'pickleball' }),
  },
];

const POSTER_ART: Record<string, { src: string; focus: string; alt: Text }> = {
  'trail-marathon-2027': {
    src: '/assets/aistudio/047e8f4e5cfd46e70f8698e7d4e85c54_74e45f8a.jpg',
    focus: '50% 20%',
    alt: {
      vi: 'Người chạy bộ bên cung đường ven biển và núi xanh',
      en: 'A runner jogging beside coastal mountains and blue sea',
      ko: '해안 산과 푸른 바다 옆을 달리는 러너',
      zh: '一名跑者沿着海岸山峦与蔚蓝大海奔跑',
      es: 'Un corredor trotando junto a montañas costeras y mar azul',
      fr: 'Un coureur le long des montagnes côtières et de la mer bleue',
    },
  },
  'hcmc-marathon-2027': {
    src: '/assets/aistudio/da402191b90f7ba3da7e6ba7b59e501d_f9ca0d53.jpg',
    focus: '50% 25%',
    alt: {
      vi: 'Năm vận động viên cùng bứt tốc trên đường chạy màu xanh',
      en: 'Five runners sprinting together along a blue athletic track',
      ko: '파란 육상 트랙을 함께 질주하는 다섯 명의 선수',
      zh: '五名跑者在蓝色跑道上一同冲刺',
      es: 'Cinco corredores esprintando juntos por una pista azul',
      fr: 'Cinq coureurs sprintant ensemble sur une piste bleue',
    },
  },
  'hyrox-bangkok-2027': {
    src: '/assets/aistudio/84c6a129d3d1a84f5a4be9de2f4dd0e1_fee0882c.jpg',
    focus: '50% 25%',
    alt: {
      vi: 'Các vận động viên hybrid tập sức mạnh và độ dẻo dai',
      en: 'Hybrid athletes training strength and mobility',
      ko: '근력과 유연성을 훈련하는 하이브리드 선수들',
      zh: '进行力量与灵活性训练的混合体能运动员',
      es: 'Atletas híbridos entrenando fuerza y movilidad',
      fr: 'Des athlètes hybrides travaillant force et mobilité',
    },
  },
  'ppa-bangkok-2027': {
    src: '/images/ppa/ppa-bangkok-cover.png',
    focus: '50% 50%',
    alt: {
      vi: 'Ấn phẩm chính thức giải PPA Asia 500 Bangkok Open 2027 với xe tuk-tuk xanh trên đường phố Bangkok',
      en: 'Official PPA Asia 500 Bangkok Open 2027 visual featuring a branded blue tuk-tuk',
      ko: 'PPA 아시아 500 방콕 오픈 2027 공식 툭툭 키비주얼',
      zh: 'PPA 亚洲 500 曼谷公开赛 2027 官方主题视觉',
      es: 'Imagen oficial del PPA Asia 500 Bangkok Open 2027 con un tuk-tuk azul',
      fr: 'Visuel officiel du PPA Asia 500 Bangkok Open 2027 avec un tuk-tuk bleu',
    },
  },
  'ppa-manila-2027': {
    src: '/images/ppa/ppa-manila-kv.jpg',
    focus: '50% 45%',
    alt: {
      vi: 'Áp phích chính thức giải PPA Asia 500 Manila Open 2027',
      en: 'Official PPA Asia 500 Manila Open 2027 tournament poster',
      ko: 'PPA 아시아 500 마닐라 오픈 2027 공식 포스터',
      zh: 'PPA 亚洲 500 马尼拉公开赛 2027 官方海报',
      es: 'Póster oficial del torneo PPA Asia 500 Manila Open 2027',
      fr: 'Affiche officielle du tournoi PPA Asia 500 Manila Open 2027',
    },
  },
  'ppa-penang-2027': {
    src: '/images/ppa/ppa-asia-photo.png',
    focus: '50% 48%',
    alt: {
      vi: 'Sân đấu PPA Tour Asia tại Malaysia với khán đài kín chỗ',
      en: 'Packed stadium court at a PPA Tour Asia tournament in Malaysia',
      ko: '말레이시아에서 열린 PPA 투어 아시아 만원 관중 코트',
      zh: '马来西亚 PPA 亚洲巡回赛座无虚席的主球场',
      es: 'Pista repleta de público en un torneo PPA Tour Asia en Malasia',
      fr: 'Court comble lors d’un tournoi PPA Tour Asia en Malaisie',
    },
  },
  'ppa-hcmc-2027': {
    src: '/images/ppa/ppa-action-hongkong.jpg',
    focus: '58% 38%',
    alt: {
      vi: 'Vận động viên pickleball chuyên nghiệp tung cú đánh trên sân xanh tại PPA Tour Asia',
      en: 'Pro pickleball player lunging for a shot on the blue court at PPA Tour Asia',
      ko: 'PPA 투어 아시아 블루 코트에서 샷을 날리는 프로 피클볼 선수',
      zh: '职业匹克球选手在 PPA 亚洲巡回赛蓝色球场救球挥拍',
      es: 'Jugador profesional lanzándose por la bola en la pista azul del PPA Tour Asia',
      fr: 'Joueur professionnel en pleine extension sur le court bleu du PPA Tour Asia',
    },
  },
  'hyrox-singapore-2027': {
    src: '/assets/aistudio/c74d7129d1b411faf5455d50337bf602_410e83c9.jpg',
    focus: '50% 18%',
    alt: {
      vi: 'Các vận động viên đa năng bứt tốc qua các bài tập',
      en: 'Multi-sport athletes powering through dynamic movements',
      ko: '다양한 동작을 힘차게 수행하는 멀티 스포츠 선수들',
      zh: '全能运动员们充满力量地完成动态训练',
      es: 'Atletas multidisciplinarios realizando movimientos dinámicos',
      fr: 'Des athlètes polyvalents en plein effort dynamique',
    },
  },
  'bali-spirit-2027': {
    src: '/assets/aistudio/20e629d296ef5248eca3d439c3426f93_8eb046f7.jpg',
    focus: '50% 22%',
    alt: {
      vi: 'Một phụ nữ vươn hai tay lên cao bên sóng biển',
      en: 'A woman reaching both arms upward by ocean waves',
      ko: '파도 치는 바다 옆에서 두 팔을 높이 뻗은 여성',
      zh: '一位女性在海浪旁高举双臂',
      es: 'Una mujer levantando ambos brazos junto a las olas del mar',
      fr: 'Une femme levant les bras vers le ciel près des vagues',
    },
  },
};

function posterFor(e: WellEvent) {
  const custom = POSTER_ART[e.id];
  if (custom) return custom;
  const fallback = eventImage(e);
  return { src: fallback.src, focus: fallback.focus, alt: fallback.alt };
}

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

  const upcoming = useMemo(() => EVENTS.filter((e) => toDay(e.end) >= today()), []);
  const activeSport = SPORT_TABS.find((tab) => tab.id === activeTab);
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

  const selectSportTab = (id: SportTabId) => {
    setActiveTab((prev) => (prev === id ? 'all' : id));
  };

  return (
    <>
      <section aria-label={t({ vi: 'Khám phá theo bộ môn', en: 'Explore by sport', ko: '종목별로 탐색', zh: '按运动项目浏览', es: 'Explorar por deporte', fr: 'Explorer par sport' })}>
        <div
          role="tablist"
          aria-label={t({ vi: 'Chọn bộ môn', en: 'Choose a sport', ko: '종목 선택', zh: '选择运动项目', es: 'Elegir un deporte', fr: 'Choisir un sport' })}
          className="grid grid-cols-2 lg:grid-cols-4"
        >
          {SPORT_TABS.map((tab) => {
            const isSelected = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                id={`discipline-tab-${tab.id}`}
                type="button"
                role="tab"
                aria-selected={isSelected}
                aria-controls="highlight-events-carousel"
                onClick={() => selectSportTab(tab.id)}
                className={`group relative h-[clamp(170px,19vw,250px)] w-full overflow-hidden bg-deep text-left focus-visible:z-10 ${
                  isSelected ? 'ring-4 ring-inset ring-sun' : ''
                }`}
              >
                <img
                  src={tab.image}
                  alt={t(tab.imageAlt)}
                  referrerPolicy="no-referrer"
                  style={{ objectPosition: tab.focus }}
                  className={`absolute inset-0 block h-full w-full object-cover transition-transform duration-500 group-hover:scale-105 ${
                    isSelected ? 'scale-105' : ''
                  }`}
                />
                <div
                  className={`absolute inset-0 transition-opacity duration-300 ${
                    isSelected
                      ? 'bg-gradient-to-t from-[#0F3D4A]/90 via-[#0F3D4A]/35 to-[#0F3D4A]/10'
                      : 'bg-gradient-to-t from-[#0F3D4A]/85 via-[#0F3D4A]/45 to-[#0F3D4A]/20 group-hover:from-[#0F3D4A]/80 group-hover:via-[#0F3D4A]/30'
                  }`}
                />
                <div className="relative flex h-full flex-col justify-end p-5 text-white md:p-7">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-sun md:text-xs">
                    {t(tab.kicker)}
                  </span>
                  <span className="mt-1 block font-serif text-[clamp(24px,2.5vw,34px)] font-medium leading-[1.06] tracking-[-0.02em]">
                    {t(tab.label)}
                  </span>
                </div>
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 bottom-0 h-1.5 transition-colors ${
                    isSelected ? 'bg-sun' : 'bg-transparent group-hover:bg-white/50'
                  }`}
                />
              </button>
            );
          })}
        </div>
      </section>

      <section
        id="highlight-events-carousel"
        aria-label={t({ vi: 'Sự kiện nổi bật', en: 'Highlight events', ko: '주목할 이벤트', zh: '精选活动', es: 'Eventos destacados', fr: 'Événements à la une' })}
        className="bg-deep py-12 text-sand md:py-16"
      >
        <div className="mx-auto max-w-[1440px] px-5 md:px-10">
          <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-4">
            <div className="flex flex-wrap items-center gap-3">
              <h2 className="mr-2 font-serif text-[clamp(30px,3.2vw,44px)] font-medium leading-none tracking-[-0.02em] text-white">
                {t({ vi: 'Sự kiện', en: 'Highlight', ko: '주목할', zh: '精选', es: 'Eventos', fr: 'Événements' })}{' '}
                <em className="text-sun">{t({ vi: 'nổi bật', en: 'events', ko: '이벤트', zh: '活动', es: 'destacados', fr: 'à la une' })}</em>
              </h2>
              <div role="group" aria-label={t(COPY.activity)} className="flex flex-wrap gap-2">
                <button
                  type="button"
                  aria-pressed={activeTab === 'all'}
                  onClick={() => setActiveTab('all')}
                  className={`min-h-[40px] rounded-full border px-5 text-sm font-medium transition-colors ${
                    activeTab === 'all'
                      ? 'border-sun bg-sun text-deep'
                      : 'border-white/35 bg-transparent text-white hover:border-white hover:bg-white/10'
                  }`}
                >
                  {t({ vi: 'Tất cả', en: 'All', ko: '전체', zh: '全部', es: 'Todos', fr: 'Tous' })}
                </button>
                {SPORT_TABS.map((tab) => {
                  const on = activeTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      aria-pressed={on}
                      onClick={() => setActiveTab(tab.id)}
                      className={`min-h-[40px] rounded-full border px-4 text-sm font-medium transition-colors ${
                        on
                          ? 'border-sun bg-sun text-deep'
                          : 'border-white/35 bg-transparent text-white hover:border-white hover:bg-white/10'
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
                className="grid h-11 w-11 place-items-center rounded-full border border-white/35 text-white transition-colors hover:border-sun hover:bg-sun hover:text-deep"
              >
                <Chevron dir="left" />
              </button>
              <button
                type="button"
                aria-label={t({ vi: 'Xem tiếp', en: 'Next events', ko: '다음 이벤트', zh: '下一组活动', es: 'Siguientes eventos', fr: 'Événements suivants' })}
                onClick={() => scrollRail('right')}
                className="grid h-11 w-11 place-items-center rounded-full border border-white/35 text-white transition-colors hover:border-sun hover:bg-sun hover:text-deep"
              >
                <Chevron dir="right" />
              </button>
            </div>
          </div>

          <div
            ref={railRef}
            className="mt-7 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-3 md:gap-5"
            style={{ scrollbarWidth: 'thin' }}
          >
            {filteredEvents.map((e) => {
              const poster = posterFor(e);
              const isSaved = saved.includes(e.id);
              return (
                <button
                  key={e.id}
                  type="button"
                  onClick={() => setSelectedEvent(e)}
                  className="group relative flex aspect-[3/4] w-[76%] flex-none snap-start flex-col justify-between overflow-hidden rounded-2xl bg-sea text-left sm:w-[44%] lg:w-[calc(25%-15px)]"
                >
                  <img
                    src={poster.src}
                    alt={t(poster.alt)}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    style={{ objectPosition: poster.focus }}
                    className="absolute inset-0 block h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-b from-[#0F3D4A]/65 via-transparent via-35% to-[#0F3D4A]/90" />

                  <div className="relative flex items-start justify-between gap-2 p-4 text-white">
                    <span className="rounded-full bg-[#0F3D4A]/75 px-3 py-1 text-xs font-semibold uppercase tracking-[0.06em] backdrop-blur-sm">
                      {dateRange(e, lang)}
                    </span>
                    {isSaved && (
                      <span className="grid h-8 w-8 place-items-center rounded-full bg-sun text-deep" aria-label={t(COPY.saved)}>
                        <HeartIcon filled />
                      </span>
                    )}
                  </div>

                  <div className="relative p-4 pb-5 text-white">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-aqua">
                      {t(KINDS[e.kind])} · {e.place || t(e.country)}
                    </p>
                    <h3 className="mt-1.5 font-serif text-[25px] font-medium leading-[1.08] tracking-[-0.015em] text-white group-hover:underline group-hover:decoration-sun group-hover:underline-offset-4">
                      {e.name}
                    </h3>
                    <div className="mt-4 flex justify-center">
                      <span
                        className={`inline-flex items-center rounded-full px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.08em] ${
                          e.inVietnam ? 'bg-sun text-deep' : 'bg-aqua text-deep'
                        }`}
                      >
                        {e.inVietnam ? t(COPY.inVietnam) : t(COPY.restOfAsia)}
                      </span>
                    </div>
                  </div>
                </button>
              );
            })}

            {activeSport?.guideImage && (
              <Go
                to={activeSport.guideRoute(lang)}
                className="group relative flex aspect-[3/4] w-[76%] flex-none snap-start flex-col justify-between overflow-hidden rounded-2xl bg-sea text-left sm:w-[44%] lg:w-[calc(25%-15px)]"
              >
                <img
                  src={activeSport.guideImage}
                  alt={activeSport.guideImageAlt ? t(activeSport.guideImageAlt) : ''}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  style={{ objectPosition: activeSport.guideFocus || '50% 25%' }}
                  className="absolute inset-0 block h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-[#0F3D4A]/45 via-transparent via-35% to-[#0F3D4A]/90" />
                <div className="relative p-4">
                  <span className="rounded-full bg-[#0F3D4A]/75 px-3 py-1 text-xs font-semibold uppercase tracking-[0.06em] text-white backdrop-blur-sm">
                    {t({ vi: 'Bài viết', en: 'Guide', ko: '가이드', zh: '指南', es: 'Guía', fr: 'Guide' })}
                  </span>
                </div>
                <div className="relative p-4 pb-5 text-white">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-aqua">
                    {t(activeSport.label)}
                  </p>
                  <h3 className="mt-1.5 font-serif text-[25px] font-medium leading-[1.08] tracking-[-0.015em] text-white group-hover:underline group-hover:decoration-sun group-hover:underline-offset-4">
                    {t(activeSport.guideLabel)}
                  </h3>
                  <div className="mt-4 flex justify-center">
                    <span className="inline-flex items-center rounded-full bg-sand px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.08em] text-deep">
                      {t(COPY.readStory)}
                    </span>
                  </div>
                </div>
              </Go>
            )}
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-white/15 pt-5 text-sm">
            <Go to={{ kind: 'events', lang }} className="font-medium text-sun underline underline-offset-4 hover:text-white">
              {t({ vi: 'Xem toàn bộ lịch sự kiện', en: 'Open full events calendar', ko: '전체 이벤트 달력 보기', zh: '查看完整活动日历', es: 'Abrir calendario completo', fr: 'Ouvrir le calendrier complet' })}
            </Go>
            {activeSport && (
              <Go to={activeSport.guideRoute(lang)} className="font-medium text-white underline underline-offset-4 hover:text-sun">
                {t(activeSport.guideLabel)}
              </Go>
            )}
          </div>
        </div>
      </section>

      {selectedEvent && (() => {
        const photo = eventImage(selectedEvent);
        const isSaved = saved.includes(selectedEvent.id);
        return (
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="event-poster-modal-title"
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#0C2B34]/75 p-4 backdrop-blur-sm"
            onClick={() => setSelectedEvent(null)}
          >
            <div
              className="relative max-h-[90vh] w-full max-w-[540px] overflow-y-auto rounded-2xl bg-sand text-deep shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                aria-label={t({ vi: 'Đóng', en: 'Close', ko: '닫기', zh: '关闭', es: 'Cerrar', fr: 'Fermer' })}
                onClick={() => setSelectedEvent(null)}
                className="absolute right-3 top-3 z-10 grid h-10 w-10 place-items-center rounded-full bg-[#0F3D4A]/80 text-white transition-colors hover:bg-deep"
              >
                <svg viewBox="0 0 24 24" className="h-5 w-5" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
                  <path d="M6 6l12 12M18 6L6 18" />
                </svg>
              </button>
              <div className="aspect-[4/3] w-full overflow-hidden bg-deep/10">
                <img
                  src={photo.src}
                  alt={t(photo.alt)}
                  referrerPolicy="no-referrer"
                  style={{ objectPosition: photo.focus }}
                  className="block h-full w-full object-cover"
                />
              </div>
              <div className="p-6 md:p-8">
                <p className="text-[15px] font-medium">{dateRange(selectedEvent, lang)}</p>
                <h3 id="event-poster-modal-title" className="mt-1.5 font-serif text-[32px] leading-[1.12] tracking-[-0.01em]">
                  {selectedEvent.name}
                </h3>
                <p className="mt-2 text-[15px]">
                  {placeOf(selectedEvent, lang)}<br />{t(KINDS[selectedEvent.kind])}
                </p>
                <p className="mb-6 mt-4 text-base">{t(selectedEvent.about)}</p>
                <div className="flex flex-wrap gap-2.5 text-[15px]">
                  <a
                    href={googleCalendarUrl(selectedEvent, placeOf(selectedEvent, lang))}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn px-5"
                  >
                    {t(COPY.googleCalendar)}
                  </a>
                  <button
                    type="button"
                    aria-pressed={isSaved}
                    onClick={() => toggleSave(selectedEvent.id)}
                    className="btn-line gap-2 bg-white px-[18px]"
                  >
                    <HeartIcon filled={isSaved} />
                    {t(isSaved ? COPY.saved : COPY.save)}
                  </button>
                </div>
                {selectedEvent.url && (
                  <a
                    href={selectedEvent.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-block py-2 text-[15px] font-medium underline underline-offset-4"
                  >
                    {t(COPY.official)}
                  </a>
                )}
              </div>
            </div>
          </div>
        );
      })()}
    </>
  );
}
