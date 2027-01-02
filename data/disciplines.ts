import type { Kind } from './events';
import type { Lang, Route, SportId, Text } from '../utils/routes';

export interface Discipline {
  id: SportId;
  label: Text;
  kicker: Text;
  intro: Text;
  image: string;
  imageAlt: Text;
  focus: string;
  eventKinds: Kind[];
  guideId: string;
  storyId?: string;
  guideLabel: Text;
  guideRoute: (lang: Lang) => Route;
  guideImage?: string;
  guideImageAlt?: Text;
  guideFocus?: string;
  accent: string;
}

/** Shared data for the sport tabs and their dedicated pages. */
export const DISCIPLINES: Discipline[] = [
  {
    id: 'running',
    label: { vi: 'Social Run', en: 'Social Run', ko: '소셜 런', zh: '社交跑', es: 'Social Run', fr: 'Social Run' },
    kicker: { vi: 'Đường phố & cộng đồng', en: 'Road & community', ko: '로드 & 커뮤니티', zh: '公路与社群', es: 'Asfalto y comunidad', fr: 'Route & communauté' },
    intro: {
      vi: 'Từ giải chạy bình minh ven biển đến marathon thành phố và những buổi chạy cộng đồng thân thiện khắp Việt Nam.',
      en: 'From sunrise races by the sea to city marathons and welcoming community runs across Việt Nam.',
      ko: '해안 일출 레이스부터 도심 마라톤, 누구나 함께하는 커뮤니티 러닝까지 베트남의 일정을 모았습니다.',
      zh: '从海滨日出赛事、城市马拉松，到越南各地轻松友好的社群跑步。',
      es: 'Desde carreras al amanecer junto al mar hasta maratones urbanos y carreras comunitarias por todo Vietnam.',
      fr: 'Des courses au lever du soleil en bord de mer aux marathons urbains et aux sorties conviviales partout au Vietnam.',
    },
    image: '/images/event-coastal-marathon.webp',
    imageAlt: {
      vi: 'Nhóm chạy bộ dọc bờ biển lúc bình minh',
      en: 'A group running beside the sea at sunrise',
      ko: '해 뜰 무렵 바닷가를 달리는 사람들',
      zh: '日出时分在海边跑步的人们',
      es: 'Un grupo corre junto al mar al amanecer',
      fr: 'Un groupe court au bord de la mer au lever du soleil',
    },
    focus: '40% 78%',
    eventKinds: ['running'],
    guideId: 'running',
    guideLabel: { vi: 'Xem các giải Social Run', en: 'Explore Social Run events', ko: '소셜 런 일정 보기', zh: '查看社交跑赛事', es: 'Ver eventos de Social Run', fr: 'Voir les événements Social Run' },
    guideRoute: (lang) => ({ kind: 'sport', lang, id: 'running' }),
    accent: 'bg-run',
  },
  {
    id: 'trail',
    label: { vi: 'Trail Marathon', en: 'Trail Marathon', ko: '트레일 마라톤', zh: '越野马拉松', es: 'Trail Marathon', fr: 'Trail Marathon' },
    kicker: { vi: 'Đồi núi & đường rừng', en: 'Hills & forest paths', ko: '산 & 숲길', zh: '山地与林间小径', es: 'Montaña y senderos', fr: 'Collines & sentiers' },
    intro: {
      vi: 'Chạy giữa rừng thông, đồi chè và núi cao, với nhiều cự ly từ ngắn đến siêu dài trên khắp Việt Nam.',
      en: 'Races through pine forests, tea hills and high mountains across Việt Nam, from short distances to ultras.',
      ko: '소나무 숲과 차밭, 높은 산을 달리는 베트남 트레일 대회. 짧은 거리부터 울트라까지 있습니다.',
      zh: '穿越松林、茶山与高山的越南越野赛事，从短距离到超长距离都有。',
      es: 'Carreras entre pinares, colinas de té y montañas por todo Vietnam, desde distancias cortas hasta ultras.',
      fr: 'Des courses entre pinèdes, collines de thé et montagnes partout au Vietnam, du format court à l’ultra.',
    },
    image: '/images/event-trail-highlands.webp',
    imageAlt: { vi: 'Hai người chạy trên đường mòn giữa rừng lúc bình minh', en: 'Two trail runners on a forest path at sunrise', ko: '해 뜰 무렵 숲길을 달리는 두 트레일 러너', zh: '日出时分在林间小径奔跑的两位越野跑者', es: 'Dos corredores de trail en un sendero del bosque al amanecer', fr: 'Deux traileurs sur un sentier forestier au lever du soleil' },
    focus: '62% 74%',
    eventKinds: ['trail'],
    guideId: 'running',
    guideLabel: { vi: 'Xem các giải Trail Marathon', en: 'Explore Trail Marathon events', ko: '트레일 마라톤 일정 보기', zh: '查看越野马拉松赛事', es: 'Ver eventos de Trail Marathon', fr: 'Voir les événements Trail Marathon' },
    guideRoute: (lang) => ({ kind: 'sport', lang, id: 'trail' }),
    accent: 'bg-leaf',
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
    intro: {
      vi: 'Các lớp pilates, yoga hiện đại, giãn cơ và buổi tập ngoài trời giúp cơ thể dẻo dai, vững lõi và nhẹ nhàng hơn.',
      en: 'Modern pilates, yoga, mobility, and outdoor movement sessions focused on core strength, flexibility, and calm focus.',
      ko: '코어 힘과 유연성, 편안한 호흡에 집중하는 필라테스, 요가, 모빌리티 세션을 소개합니다.',
      zh: '聚焦核心力量、柔韧度与舒缓呼吸的普拉提、瑜伽与户外伸展活动。',
      es: 'Sesiones de pilates, yoga, movilidad y movimiento al aire libre para ganar fuerza central y flexibilidad.',
      fr: 'Séances de pilates, yoga, mobilité et mouvement en plein air axées sur le gainage, la souplesse et le souffle.',
    },
    image: '/images/event-wellness.webp',
    imageAlt: {
      vi: 'Lớp yoga trong nhà tre giữa vườn cây',
      en: 'A yoga class in a bamboo pavilion among trees',
      ko: '나무로 둘러싸인 대나무 정자에서의 요가 수업',
      zh: '林间竹亭里的瑜伽课',
      es: 'Clase de yoga en un pabellón de bambú entre árboles',
      fr: 'Cours de yoga dans un pavillon de bambou au milieu des arbres',
    },
    focus: '50% 50%',
    eventKinds: ['wellness'],
    guideId: 'yoga',
    storyId: 'stretch',
    guideLabel: {
      vi: 'Giãn cơ nhẹ buổi sáng',
      en: 'A gentle morning stretch',
      ko: '가벼운 아침 스트레칭',
      zh: '轻柔晨间伸展',
      es: 'Estiramiento suave de mañana',
      fr: 'Étirement doux du matin',
    },
    guideRoute: (lang) => ({ kind: 'story', lang, id: 'stretch' }),
    guideImage: '/images/paddleboard-stretch.webp',
    guideImageAlt: {
      vi: 'Một phụ nữ giãn cơ trên ván trong nắng ấm',
      en: 'A woman stretching on a board in warm light',
      ko: '따뜻한 햇살 아래 보드 위에서 스트레칭하는 여성',
      zh: '一位女性在温暖阳光下于桨板上伸展',
      es: 'Una mujer se estira sobre una tabla con luz cálida',
      fr: 'Une femme s’étire sur une planche dans une lumière chaude',
    },
    guideFocus: '50% 25%',
    accent: 'bg-lilac',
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
    intro: {
      vi: 'Những giải đấu HYROX, ba môn phối hợp và bài tập kết hợp chạy bộ với sức mạnh dành cho người thích thử thách bền bỉ.',
      en: 'HYROX races, triathlons, and functional training events that pair running with strength for everyday resilience.',
      ko: '달리기와 근력을 결합한 HYROX 대회, 트라이애슬론, 기능성 피트니스 일정을 확인하세요.',
      zh: '将跑步与力量训练结合的 HYROX 赛事、铁人三项及综合体能活动。',
      es: 'Carreras HYROX, triatlones y eventos funcionales que combinan carrera y fuerza.',
      fr: 'Courses HYROX, triathlons et événements fonctionnels mêlant course à pied et renforcement musculaire.',
    },
    image: '/images/hyrox-sled-push.webp',
    imageAlt: { vi: 'Ba đồng đội cùng đẩy xe trượt tạ trong nhà thi đấu', en: 'Three teammates pushing a weighted sled in an indoor arena', ko: '실내 경기장에서 무게를 실은 썰매를 함께 미는 세 팀원', zh: '三位队友在室内赛场合力推动负重雪橇', es: 'Tres compañeros empujan un trineo con peso en un pabellón', fr: 'Trois coéquipiers poussent un traîneau lesté dans une salle' },
    focus: '46% 14%',
    eventKinds: ['hyrox', 'triathlon'],
    guideId: 'strength',
    storyId: 'hyrox',
    guideLabel: {
      vi: 'Chuẩn bị cho HYROX Hà Nội',
      en: 'Getting ready for HYROX Hanoi',
      ko: 'HYROX 하노이 준비하기',
      zh: '备战 HYROX 河内站',
      es: 'Preparándose para HYROX Hanói',
      fr: 'Se préparer pour HYROX Hanoï',
    },
    guideRoute: (lang) => ({ kind: 'story', lang, id: 'hyrox' }),
    accent: 'bg-sun',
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
    intro: {
      vi: 'Giải đấu pickleball chuyên nghiệp, kèo giao lưu cộng đồng và cẩm nang nhanh cho trận đầu tiên của bạn.',
      en: 'Pro pickleball stops, friendly social mixers, and practical tips to step onto the court with confidence.',
      ko: '프로 피클볼 투어, 소셜 모임, 첫 경기를 위한 실전 팁을 한곳에 모았습니다.',
      zh: '职业匹克球巡回赛、友好社交球局，以及助你轻松上场的实用入门贴士。',
      es: 'Torneos profesionales de pickleball, quedadas sociales y consejos prácticos para tu primer partido.',
      fr: 'Tournois professionnels de pickleball, rencontres conviviales et conseils pratiques pour bien débuter.',
    },
    image: 'https://www.ppatour-asia.com/wp-content/uploads/2026/10/Federico-Staksrud-ARG-Hayden-Patriquin-USA_PPA-ASIA-1500-HONG-KONG-SLAM-2026_Day-7_123-1536x1024.jpg',
    imageAlt: {
      vi: 'Hai vận động viên thi đấu pickleball tại giải PPA Tour Asia',
      en: 'Two players competing in a pickleball match at PPA Tour Asia',
      ko: 'PPA 투어 아시아 피클볼 경기 장면',
      zh: 'PPA 亚洲巡回赛匹克球双打比赛画面',
      es: 'Dos jugadores disputando un partido de pickleball en el PPA Tour Asia',
      fr: 'Deux joueurs disputant un match de pickleball au PPA Tour Asia',
    },
    focus: '50% 35%',
    eventKinds: ['pickleball'],
    guideId: 'pickleball',
    storyId: 'pickleball',
    guideLabel: {
      vi: 'Trận pickleball đầu tiên',
      en: 'Your first pickleball game',
      ko: '첫 피클볼 경기 가이드',
      zh: '你的第一场匹克球',
      es: 'Tu primer partido de pickleball',
      fr: 'Votre première partie de pickleball',
    },
    guideRoute: (lang) => ({ kind: 'story', lang, id: 'pickleball' }),
    accent: 'bg-pool',
  },
];
