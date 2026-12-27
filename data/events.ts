import type { Text } from '../utils/routes';

export type Kind = 'running' | 'hyrox' | 'pickleball' | 'wellness' | 'triathlon';

export interface EventSocial {
  platform: 'facebook' | 'instagram' | 'youtube' | 'tiktok';
  url: string;
}

export interface WellEvent {
  id: string;
  /** Year-month-day. For a one-day event, start and end are the same. */
  start: string;
  end: string;
  name: string;
  /** Short name for a one-day box in the calendar. */
  short?: string;
  place?: string;
  country: Text;
  inVietnam: boolean;
  /** Matches an id in data/cities.ts, so the event also shows on that city page. */
  city?: string;
  kind: Kind;
  about: Text;
  /** The organiser's own page. */
  url?: string;
  /** Verified official social media channels for the event or tour. */
  socials?: EventSocial[];
  /** Optional photo shown in the event details panel. Falls back to the activity default if omitted. */
  image?: string;
  imageAlt?: Text;
  /** Which part of the photo stays visible when it is cropped. */
  focus?: string;
  /** Set to true once someone has checked the date with the organiser. */
  confirmed: boolean;
}

export interface EventPhoto {
  src: string;
  alt: Text;
  focus: string;
}

export const KINDS: Record<Kind, Text> = {
  running: { vi: 'Chạy bộ', en: 'Running', ko: '러닝', zh: '跑步', es: 'Running', fr: 'Course' },
  hyrox: { vi: 'HYROX', en: 'HYROX', ko: 'HYROX', zh: 'HYROX', es: 'HYROX', fr: 'HYROX' },
  pickleball: { vi: 'Pickleball', en: 'Pickleball', ko: '피클볼', zh: '匹克球', es: 'Pickleball', fr: 'Pickleball' },
  wellness: { vi: 'Yoga và wellness', en: 'Yoga and wellness', ko: '요가 & 웰니스', zh: '瑜伽与健康', es: 'Yoga y bienestar', fr: 'Yoga et bien-être' },
  triathlon: { vi: 'Ba môn phối hợp', en: 'Triathlon', ko: '트라이애슬론', zh: '铁人三项', es: 'Triatlón', fr: 'Triathlon' },
};

const KIND_IMAGES: Record<Kind, EventPhoto> = {
  running: {
    src: '/images/event-city-marathon.jpg',
    alt: {
      vi: 'Các vận động viên chạy dọc đại lộ rợp bóng cây lúc bình minh',
      en: 'Runners jogging along a tree-lined avenue at sunrise',
    },
    focus: '50% 45%',
  },
  hyrox: {
    src: '/images/event-hyrox.jpg',
    alt: {
      vi: 'Các vận động viên đẩy xe trượt tạ trong nhà thi đấu thể lực',
      en: 'Athletes pushing a weighted sled inside an indoor fitness racing arena',
    },
    focus: '50% 35%',
  },
  pickleball: {
    src: '/images/ppa/ppa-action-hongkong.jpg',
    alt: {
      vi: 'Vận động viên pickleball chuyên nghiệp tung cú đánh trên sân xanh tại PPA Tour Asia',
      en: 'Pro pickleball player lunging for a shot on the blue court at PPA Tour Asia',
      ko: 'PPA 투어 아시아 블루 코트에서 샷을 날리는 프로 피클볼 선수',
      zh: '职业匹克球选手在 PPA 亚洲巡回赛蓝色球场救球挥拍',
      es: 'Jugador profesional lanzándose por la bola en la pista azul del PPA Tour Asia',
      fr: 'Joueur professionnel en pleine extension sur le court bleu du PPA Tour Asia',
    },
    focus: '55% 38%',
  },
  wellness: {
    src: '/images/event-wellness.jpg',
    alt: {
      vi: 'Một nhóm tập yoga trong nhà tre mở giữa hàng cọ xanh mát',
      en: 'A group practising yoga in an open-air bamboo pavilion surrounded by palms',
    },
    focus: '50% 45%',
  },
  triathlon: {
    src: '/images/event-triathlon.jpg',
    alt: {
      vi: 'Các vận động viên ba môn phối hợp đạp xe dọc cung đường ven biển đầy nắng',
      en: 'Triathletes cycling along a sunlit coastal road beside the sea',
    },
    focus: '50% 55%',
  },
};

/** Returns the best matching picture for an event, falling back to its activity type. */
export function eventImage(event: WellEvent): EventPhoto {
  const fallback = KIND_IMAGES[event.kind];
  if (!event.image) return fallback;
  return {
    src: event.image,
    alt: event.imageAlt || fallback.alt,
    focus: event.focus || fallback.focus,
  };
}

const VN: Text = { vi: 'Việt Nam', en: 'Việt Nam', ko: '베트남', zh: '越南', es: 'Vietnam', fr: 'Vietnam' };
const TH: Text = { vi: 'Thái Lan', en: 'Thailand', ko: '태국', zh: '泰国', es: 'Tailandia', fr: 'Thaïlande' };
const HYROX_ABOUT: Text = {
  vi: 'Đua thể lực trong nhà: tám chặng chạy 1 km, sau mỗi chặng là một trạm bài tập.',
  en: 'Indoor fitness racing: eight 1 km runs, with a workout station after each one.',
  ko: '실내 피트니스 레이스: 1km 러닝 8회와 각 러닝 직후 운동 스테이션 8개를 완주합니다.',
  zh: '室内综合体能赛：八段 1 公里跑步，每段之后完成一个体能训练站。',
  es: 'Carrera de fitness cubierta: ocho tramos de 1 km, seguidos de una estación de ejercicio tras cada uno.',
  fr: 'Course de fitness en salle : huit boucles de 1 km suivies chacune d’une station d’entraînement.',
};

const TRAIL_PHOTO: Pick<WellEvent, 'image' | 'imageAlt' | 'focus'> = {
  image: '/images/event-trail-highlands.jpg',
  imageAlt: {
    vi: 'Các vận động viên chạy địa hình trên lối mòn giữa đồi thông mờ sương lúc bình minh',
    en: 'Trail runners climbing a dirt path through misty green highland hills at sunrise',
  },
  focus: '50% 55%',
};

/** To add an event, copy one block, change the details and keep the list in date order. */
const ALL_EVENTS: WellEvent[] = [
  {
    id: 'highlands-trail-2027', start: '2027-01-08', end: '2027-01-10', name: 'Vietnam Highlands Trail by UTMB',
    place: 'Lâm Đồng', country: VN, inVietnam: true, city: 'lam-dong', kind: 'running', confirmed: false,
    url: 'https://vietnamhighlands.utmb.world/',
    socials: [
      { platform: 'facebook', url: 'https://www.facebook.com/VietnamHighlandsTrail' },
      { platform: 'instagram', url: 'https://www.instagram.com/vietnamhighlandstrail/' },
      { platform: 'youtube', url: 'https://www.youtube.com/@VietnamHighLandsTrailbyUTMB' },
    ],
    ...TRAIL_PHOTO,
    about: {
      vi: 'Các cự ly chạy địa hình từ 10 đến 100 km giữa cao nguyên mát mẻ.',
      en: 'Trail races from 10 to 100 km in the cool Central Highlands.',
      ko: '선선한 중부 고원에서 펼쳐지는 10km~100km 트레일 레이스.',
      zh: '在清凉的越南中部高原举行的 10 至 100 公里越野跑赛事。',
      es: 'Carreras de trail de 10 a 100 km en las frescas tierras altas centrales.',
      fr: 'Trails de 10 à 100 km dans les hauts plateaux frais du centre.',
    },
  },
  {
    id: 'trail-marathon-2027', start: '2027-01-16', end: '2027-01-16', name: 'Vietnam Trail Marathon', short: 'Trail Marathon',
    place: 'Mộc Châu', country: VN, inVietnam: true, kind: 'running', confirmed: false,
    url: 'https://vietnamtrailseries.com/trail-marathon/',
    socials: [
      { platform: 'facebook', url: 'https://www.facebook.com/Vietnam-Trail-Marathon-576434752712013/' },
      { platform: 'instagram', url: 'https://www.instagram.com/vietnamtrailseries/' },
    ],
    ...TRAIL_PHOTO,
    about: {
      vi: 'Các cự ly từ 5 đến 70 km, qua đồi chè và vườn cây ăn trái.',
      en: 'Distances from 5 to 70 km, past tea plantations and orchards.',
      ko: '차밭과 과수원을 가로지르는 5km~70km 코스.',
      zh: '穿梭于茶园与果园之间，设有 5 至 70 公里组别。',
      es: 'Distancias de 5 a 70 km entre plantaciones de té y huertos.',
      fr: 'Distances de 5 à 70 km à travers plantations de thé et vergers.',
    },
  },
  {
    id: 'hcmc-marathon-2027', start: '2027-01-17', end: '2027-01-17', name: 'Ho Chi Minh City Marathon', short: 'HCMC Marathon',
    place: 'TP.HCM', country: VN, inVietnam: true, city: 'ho-chi-minh', kind: 'running', confirmed: false,
    url: 'https://hcmcmarathon.com/',
    socials: [
      { platform: 'facebook', url: 'https://www.facebook.com/hcmcmarathon/' },
      { platform: 'instagram', url: 'https://www.instagram.com/hcmcmarathon/' },
    ],
    image: '/images/event-city-marathon.jpg',
    imageAlt: {
      vi: 'Các vận động viên chạy trên đại lộ rợp bóng cây ở TP.HCM lúc bình minh',
      en: 'Runners jogging along a tree-lined Ho Chi Minh City avenue at sunrise',
    },
    focus: '50% 45%',
    about: {
      vi: 'Giải chạy đường phố với cự ly 10 km, bán marathon và marathon.',
      en: 'A city road race with 10 km, half and full marathon distances.',
      ko: '10km, 하프, 풀 마라톤으로 열리는 도심 로드 레이스.',
      zh: '城市路跑赛事，设有 10 公里、半程及全程马拉松。',
      es: 'Carrera urbana con distancias de 10 km, media maratón y maratón.',
      fr: 'Course urbaine avec 10 km, semi-marathon et marathon.',
    },
  },
  {
    id: 'hyrox-osaka-2027', start: '2027-01-21', end: '2027-01-24', name: 'HYROX Osaka',
    place: 'INTEX Osaka', country: { vi: 'Nhật Bản', en: 'Japan', ko: '일본', zh: '日本', es: 'Japón', fr: 'Japon' }, inVietnam: false, kind: 'hyrox', confirmed: false, url: 'https://hyrox.com/event/byd-hyrox-osaka/',
    about: HYROX_ABOUT,
  },
  {
    id: 'ppa-bangkok-2027', start: '2027-01-27', end: '2027-01-31', name: 'PPA Asia Bangkok Open',
    place: 'Bangkok', country: TH, inVietnam: false, kind: 'pickleball', confirmed: false, url: 'https://www.ppatour-asia.com/tournament/2027/bangkok-open-2027/',
    image: '/images/ppa/ppa-bangkok-cover.png',
    imageAlt: {
      vi: 'Ấn phẩm chính thức giải PPA Asia 500 Bangkok Open 2027 với xe tuk-tuk xanh',
      en: 'Official PPA Asia 500 Bangkok Open 2027 visual featuring a branded blue tuk-tuk',
      ko: 'PPA 아시아 500 방콕 오픈 2027 공식 툭툭 키비주얼',
      zh: 'PPA 亚洲 500 曼谷公开赛 2027 官方主题视觉',
      es: 'Imagen oficial del PPA Asia 500 Bangkok Open 2027 con un tuk-tuk azul',
      fr: 'Visuel officiel du PPA Asia 500 Bangkok Open 2027 avec un tuk-tuk bleu',
    },
    focus: '50% 50%',
    about: {
      vi: 'Giải pickleball chuyên nghiệp mở màn mùa 2027 tại châu Á, lần đầu dừng chân ở Thái Lan.',
      en: 'The professional pickleball tour opens its 2027 Asian season, with its first stop in Thailand.',
      ko: '프로 피클볼 투어 2027 아시아 시즌 개막전, 태국 첫 개최.',
      zh: '职业匹克球巡回赛 2027 亚洲赛季揭幕站，首次落地泰国。',
      es: 'El circuito profesional de pickleball abre su temporada asiática 2027 con su primera parada en Tailandia.',
      fr: 'Le circuit professionnel de pickleball ouvre sa saison asiatique 2027 avec une première étape en Thaïlande.',
    },
  },
  {
    id: 'hyrox-bangkok-2027', start: '2027-02-11', end: '2027-02-14', name: 'HYROX Bangkok',
    place: 'BITEC, Bangkok', country: TH, inVietnam: false, kind: 'hyrox', confirmed: false,
    about: {
      vi: 'Bốn ngày thi đấu, nhóm vận động viên Elite 15 ra sân ngày 11 và 12/2.',
      en: 'Four days of racing, with the Elite 15 athletes on 11 and 12 February.',
      ko: '4일간의 레이스, 엘리트 15 경기는 2월 11~12일 열립니다.',
      zh: '为期四天的比赛，精英 15 强组别于 2 月 11 至 12 日登场。',
      es: 'Cuatro días de competición, con los atletas Elite 15 el 11 y 12 de febrero.',
      fr: 'Quatre jours de course, avec les athlètes Elite 15 les 11 et 12 février.',
    },
  },
  {
    id: 'ppa-manila-2027', start: '2027-02-24', end: '2027-02-28', name: 'PPA Asia Manila Open',
    place: 'Manila', country: { vi: 'Philippines', en: 'Philippines', ko: '필리핀', zh: '菲律宾', es: 'Filipinas', fr: 'Philippines' }, inVietnam: false, kind: 'pickleball', confirmed: false, url: 'https://www.ppatour-asia.com/tournament/2027/manila-open-2027/',
    image: '/images/ppa/ppa-manila-kv.jpg',
    imageAlt: {
      vi: 'Áp phích chính thức giải PPA Asia 500 Manila Open 2027',
      en: 'Official PPA Asia 500 Manila Open 2027 tournament poster',
      ko: 'PPA 아시아 500 마닐라 오픈 2027 공식 포스터',
      zh: 'PPA 亚洲 500 马尼拉公开赛 2027 官方海报',
      es: 'Póster oficial del torneo PPA Asia 500 Manila Open 2027',
      fr: 'Affiche officielle du tournoi PPA Asia 500 Manila Open 2027',
    },
    focus: '50% 42%',
    about: {
      vi: 'Pickleball chuyên nghiệp, lần đầu giải đấu đến Philippines.',
      en: 'Professional pickleball on the tour’s first visit to the Philippines.',
      ko: '투어 사상 처음으로 필리핀에서 열리는 프로 피클볼 대회.',
      zh: '职业匹克球巡回赛首次造访菲律宾。',
      es: 'Pickleball profesional en la primera visita del circuito a Filipinas.',
      fr: 'Pickleball professionnel pour la première étape du circuit aux Philippines.',
    },
  },
  {
    id: 'hyrox-shanghai-2027', start: '2027-02-26', end: '2027-02-28', name: 'HYROX Shanghai',
    place: 'Shanghai', country: { vi: 'Trung Quốc', en: 'China', ko: '중국', zh: '中国', es: 'China', fr: 'Chine' }, inVietnam: false, kind: 'hyrox', confirmed: false,
    about: HYROX_ABOUT,
  },
  {
    id: 'hyrox-hanoi-2027', start: '2027-03-06', end: '2027-03-07', name: 'HYROX Hanoi',
    place: 'Vietnam Exposition Center, Hà Nội', country: VN, inVietnam: true, city: 'ha-noi', kind: 'hyrox', confirmed: false,
    url: 'https://hyrox.com/event/hyrox-hanoi/',
    socials: [
      { platform: 'facebook', url: 'https://www.facebook.com/hyroxworld/' },
      { platform: 'instagram', url: 'https://www.instagram.com/hyroxworld/' },
      { platform: 'youtube', url: 'https://www.youtube.com/channel/UCr7h-eYgYlWtwaxD7Fb55cw' },
    ],
    about: {
      vi: 'Hai ngày thi đấu tại thủ đô: tám chặng chạy, sau mỗi chặng là một trạm bài tập.',
      en: 'Two days of racing in the capital. Run eight times, and finish a workout station after each run.',
      ko: '수도 하노이에서 열리는 이틀간의 레이스. 8번 달리고 각 구간마다 워크아웃 스테이션을 통과합니다.',
      zh: '首都河内两天激烈赛程：完成八段跑步及对应体能站。',
      es: 'Dos días de competición en la capital: ocho carreras con una estación tras cada una.',
      fr: 'Deux jours de course dans la capitale : huit runs suivis chacun d’une station.',
    },
  },
  {
    id: 'hyrox-taipei-2027', start: '2027-03-12', end: '2027-03-14', name: 'HYROX Taipei',
    place: 'Nangang Exhibition Center, Taipei', country: { vi: 'Đài Loan', en: 'Taiwan', ko: '대만', zh: '中国台湾', es: 'Taiwán', fr: 'Taïwan' }, inVietnam: false, kind: 'hyrox', confirmed: false, url: 'https://hyrox.com/event/hyrox-taipei/',
    about: {
      vi: 'Ba ngày thi đấu với các nội dung cá nhân, đôi và tiếp sức.',
      en: 'Three days of racing, with solo, doubles and relay divisions.',
      ko: '솔로, 더블, 릴레이 부문으로 펼쳐지는 3일간의 경기.',
      zh: '三天赛程，设个人、双人及接力组别。',
      es: 'Tres días de carrera con categorías individual, dobles y relevos.',
      fr: 'Trois jours de course en individuel, double et relais.',
    },
  },
  {
    id: 'ppa-penang-2027', start: '2027-03-16', end: '2027-03-20', name: 'PPA Asia Penang Open',
    place: 'Penang', country: { vi: 'Malaysia', en: 'Malaysia', ko: '말레이시아', zh: '马来西亚', es: 'Malasia', fr: 'Malaisie' }, inVietnam: false, kind: 'pickleball', confirmed: false, url: 'https://www.ppatour-asia.com/tournament/2027/penang-open-2027/',
    image: '/images/ppa/ppa-asia-photo.png',
    imageAlt: {
      vi: 'Sân đấu PPA Tour Asia tại Malaysia với khán đài kín chỗ',
      en: 'Packed stadium court at a PPA Tour Asia tournament in Malaysia',
      ko: '말레이시아에서 열린 PPA 투어 아시아 만원 관중 코트',
      zh: '马来西亚 PPA 亚洲巡回赛座无虚席的主球场',
      es: 'Pista repleta de público en un torneo PPA Tour Asia en Malasia',
      fr: 'Court comble lors d’un tournoi PPA Tour Asia en Malaisie',
    },
    focus: '50% 48%',
    about: {
      vi: 'Pickleball chuyên nghiệp đến miền bắc Malaysia.',
      en: 'Professional pickleball comes to the north of Malaysia.',
      ko: '말레이시아 북부에서 열리는 프로 피클볼 대회.',
      zh: '职业匹克球赛事来到马来西亚北部。',
      es: 'El pickleball profesional llega al norte de Malasia.',
      fr: 'Le pickleball professionnel s’installe au nord de la Malaisie.',
    },
  },
  {
    id: 'da-nang-marathon-2027', start: '2027-03-21', end: '2027-03-21', name: 'Da Nang International Marathon', short: 'Da Nang Marathon',
    place: 'Đà Nẵng', country: VN, inVietnam: true, city: 'da-nang', kind: 'running', confirmed: false,
    url: 'https://rundanang.com/',
    socials: [
      { platform: 'facebook', url: 'https://www.facebook.com/DaNangInternationalMarathon' },
      { platform: 'instagram', url: 'https://www.instagram.com/rundanang/' },
      { platform: 'youtube', url: 'https://www.youtube.com/@PulseActive' },
    ],
    image: '/images/event-coastal-marathon.jpg',
    imageAlt: {
      vi: 'Các vận động viên chạy dọc bờ biển Đà Nẵng lúc bình minh',
      en: 'Runners moving along the beachfront promenade in Đà Nẵng at sunrise',
    },
    focus: '50% 60%',
    about: {
      vi: 'Giải chạy tại thành phố biển với cự ly 10 km, bán marathon và marathon.',
      en: 'A road race in the coastal city, with 10 km, half and full marathon distances.',
      ko: '해안 도시에서 열리는 10km, 하프, 풀 마라톤 대회.',
      zh: '滨海城市路跑赛事，设有 10 公里、半程及全程马拉松。',
      es: 'Carrera en la ciudad costera con distancias de 10 km, media maratón y maratón.',
      fr: 'Course côtière proposant 10 km, semi-marathon et marathon.',
    },
  },
  {
    id: 'ppa-hcmc-2027', start: '2027-03-31', end: '2027-04-04', name: 'PPA Asia Ho Chi Minh City Open',
    place: 'TP.HCM', country: VN, inVietnam: true, city: 'ho-chi-minh', kind: 'pickleball', confirmed: false,
    url: 'https://www.ppatour-asia.com/tournament/2027/ho-chi-minh-city-open-2027/',
    socials: [
      { platform: 'facebook', url: 'https://www.facebook.com/ppatourasia' },
      { platform: 'instagram', url: 'https://www.instagram.com/ppatourasia/' },
      { platform: 'youtube', url: 'https://www.youtube.com/@PPATourAsia' },
    ],
    image: '/images/ppa/ppa-action-hongkong.jpg',
    imageAlt: {
      vi: 'Vận động viên pickleball chuyên nghiệp tung cú đánh trên sân xanh tại PPA Tour Asia',
      en: 'Pro pickleball player lunging for a shot on the blue court at PPA Tour Asia',
      ko: 'PPA 투어 아시아 블루 코트에서 샷을 날리는 프로 피클볼 선수',
      zh: '职业匹克球选手在 PPA 亚洲巡回赛蓝色球场救球挥拍',
      es: 'Jugador profesional lanzándose por la bola en la pista azul del PPA Tour Asia',
      fr: 'Joueur professionnel en pleine extension sur le court bleu du PPA Tour Asia',
    },
    focus: '55% 38%',
    about: {
      vi: 'Giải pickleball chuyên nghiệp hàng đầu châu Á trở lại Việt Nam lần thứ năm.',
      en: 'Asia’s professional pickleball tour returns to Việt Nam for the fifth time.',
      ko: '아시아 최고 프로 피클볼 투어가 다섯 번째로 베트남을 찾습니다.',
      zh: '亚洲顶级职业匹克球巡回赛第五次重返越南。',
      es: 'El principal circuito asiático de pickleball regresa a Vietnam por quinta vez.',
      fr: 'Le grand circuit asiatique de pickleball revient au Vietnam pour la cinquième fois.',
    },
  },
  {
    id: 'bali-spirit-2027', start: '2027-04-22', end: '2027-04-25', name: 'Bali Spirit Festival',
    place: 'Ubud, Bali', country: { vi: 'Indonesia', en: 'Indonesia', ko: '인도네시아', zh: '印度尼西亚', es: 'Indonesia', fr: 'Indonésie' }, inVietnam: false, kind: 'wellness', confirmed: false, url: 'https://www.balispiritfestival.com/',
    image: '/images/event-wellness.jpg',
    imageAlt: {
      vi: 'Mọi người tập yoga trong nhà tre mở giữa rừng cọ ở Ubud, Bali',
      en: 'Yoga practitioners in an open-air bamboo pavilion in Ubud, Bali',
    },
    focus: '50% 45%',
    about: {
      vi: 'Một ngày cộng đồng và tiệc khai mạc miễn phí, rồi ba ngày yoga, nhảy, chữa lành và nhạc sống.',
      en: 'A free community day and opening party, then three days of yoga, dance, healing and live music.',
      ko: '무료 커뮤니티 데이와 오프닝 파티에 이어 3일간의 요가, 댄스, 힐링, 라이브 음악.',
      zh: '首日免费社区日与开幕派对，随后三天瑜伽、舞蹈、疗愈与现场音乐。',
      es: 'Un día comunitario gratuito y fiesta inaugural, seguidos de tres días de yoga, danza, sanación y música en vivo.',
      fr: 'Une journée communautaire gratuite et soirée d’ouverture, puis trois jours de yoga, danse, bien-être et musique live.',
    },
  },
  {
    id: 'ironman-da-nang-2027', start: '2027-05-09', end: '2027-05-09', name: 'IRONMAN 70.3 Da Nang', short: 'IRONMAN 70.3',
    place: 'Đà Nẵng', country: VN, inVietnam: true, city: 'da-nang', kind: 'triathlon', confirmed: false,
    url: 'https://www.ironman.com/races/im703-da-nang',
    socials: [
      { platform: 'instagram', url: 'https://www.instagram.com/ironman70.3danang/' },
    ],
    image: '/images/event-triathlon.jpg',
    imageAlt: {
      vi: 'Các vận động viên ba môn phối hợp đạp xe dọc bờ biển Đà Nẵng',
      en: 'Triathletes cycling along the sunlit coast of Đà Nẵng',
    },
    focus: '50% 55%',
    about: {
      vi: 'Bơi 1,9 km, đạp xe 90 km và chạy 21,1 km dọc bờ biển.',
      en: 'A 1.9 km swim, 90 km ride and 21.1 km run along the coast.',
      ko: '해안을 따라 수영 1.9km, 사이클 90km, 러닝 21.1km 코스.',
      zh: '沿海岸线完成 1.9 公里游泳、90 公里骑行与 21.1 公里跑步。',
      es: '1,9 km de natación, 90 km en bici y 21,1 km de carrera junto a la costa.',
      fr: '1,9 km de natation, 90 km de vélo et 21,1 km de course le long de la côte.',
    },
  },
  {
    id: 'hyrox-singapore-2027', start: '2027-05-14', end: '2027-05-16', name: 'HYROX Singapore',
    place: 'National Stadium', country: { vi: 'Singapore', en: 'Singapore', ko: '싱가포르', zh: '新加坡', es: 'Singapur', fr: 'Singapour' }, inVietnam: false, kind: 'hyrox', confirmed: false,
    about: HYROX_ABOUT,
  },
  {
    id: 'hyrox-worlds-2027', start: '2027-06-10', end: '2027-06-13', name: 'HYROX World Championships',
    country: { vi: 'Hồng Kông', en: 'Hong Kong', ko: '홍콩', zh: '中国香港', es: 'Hong Kong', fr: 'Hong Kong' }, inVietnam: false, kind: 'hyrox', confirmed: false,
    about: {
      vi: 'Chặng cuối mùa, nơi các vận động viên đủ chuẩn tranh danh hiệu thế giới.',
      en: 'The season finale, where qualified racers compete for the world titles.',
      ko: '예선을 통과한 선수들이 세계 타이틀을 놓고 겨루는 시즌 파이널.',
      zh: '赛季收官战，晋级选手争夺世界冠军头衔。',
      es: 'La final de la temporada, donde los clasificados compiten por los títulos mundiales.',
      fr: 'La finale de la saison où les athlètes qualifiés se disputent les titres mondiaux.',
    },
  },
];

/** Currently focusing strictly on events in Việt Nam. */
export const EVENTS: WellEvent[] = ALL_EVENTS.filter((e) => e.inVietnam);
