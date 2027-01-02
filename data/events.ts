import type { Text } from '../utils/routes';

/** 'running' is Social Run (road races and community runs); 'trail' is Trail Marathon. */
export type Kind = 'running' | 'trail' | 'hyrox' | 'pickleball' | 'wellness' | 'triathlon';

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
  /** Where we found the event, when there is no organiser page yet. Shown as "See the listing". */
  listing?: string;
  /** Only one listing gives this date. Shows "To be confirmed" on the site. */
  tentative?: boolean;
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
  running: { vi: 'Social Run', en: 'Social Run', ko: '소셜 런', zh: '社交跑', es: 'Social Run', fr: 'Social Run' },
  trail: { vi: 'Trail Marathon', en: 'Trail Marathon', ko: '트레일 마라톤', zh: '越野马拉松', es: 'Trail Marathon', fr: 'Trail Marathon' },
  hyrox: { vi: 'HYROX', en: 'HYROX', ko: 'HYROX', zh: 'HYROX', es: 'HYROX', fr: 'HYROX' },
  pickleball: { vi: 'Pickleball', en: 'Pickleball', ko: '피클볼', zh: '匹克球', es: 'Pickleball', fr: 'Pickleball' },
  wellness: { vi: 'Yoga và wellness', en: 'Yoga and wellness', ko: '요가 & 웰니스', zh: '瑜伽与健康', es: 'Yoga y bienestar', fr: 'Yoga et bien-être' },
  triathlon: { vi: 'Ba môn phối hợp', en: 'Triathlon', ko: '트라이애슬론', zh: '铁人三项', es: 'Triatlón', fr: 'Triathlon' },
};

/** Returns the event's verified direct photo, or null if none can be linked directly. */
export function eventImage(event: WellEvent): EventPhoto | null {
  if (!event.image) return null;
  return {
    src: event.image,
    alt: event.imageAlt || {
      vi: event.name,
      en: event.name,
    },
    focus: event.focus || '50% 50%',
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

/**
 * Editorial policy: list strictly secular, movement-led sports, fitness, and active lifestyle events in Việt Nam.
 * Do NOT add Sivananda or any religious, ashram-based, or spiritually affiliated wellness retreats/trainings.
 * To add an event, copy one block and change the details. The site puts them in date order.
 * Event images must link directly to verified official organizer, ticketing, or press URLs (no AI-generated images).
 */
const ALL_EVENTS: WellEvent[] = [
  {
    id: 'huu-lung-2027', start: '2027-02-14', end: '2027-02-14', name: 'Hữu Lũng Countryside Run',
    place: 'Hữu Lũng, Lạng Sơn', country: VN, inVietnam: true, kind: 'running', confirmed: true,
    url: 'https://www.facebook.com/p/Bac-Son-Ultra-Trail-61556776137177/',
    socials: [{ platform: 'facebook', url: 'https://www.facebook.com/p/Bac-Son-Ultra-Trail-61556776137177/' }],
    about: { vi: 'Chạy giữa làng quê mùa lễ hội Chợ Mẹt, cự ly 5, 13 và 24 km.', en: 'A country run during the Chợ Mẹt festival, with 5, 13 and 24 km distances.', ko: '쩌맷 축제 기간에 시골길을 달리는 대회, 5·13·24km.', zh: 'Chợ Mẹt 节庆期间的乡村跑，设 5、13 和 24 公里。', es: 'Carrera rural durante la fiesta de Chợ Mẹt: 5, 13 y 24 km.', fr: 'Course à la campagne pendant la fête de Chợ Mẹt : 5, 13 et 24 km.' },
  },
  {
    id: 'kiss-the-rain-2027', start: '2027-07-24', end: '2027-07-24', name: 'Kiss The Rain',
    place: 'Núi Dinh, TP.HCM', country: VN, inVietnam: true, city: 'ho-chi-minh', kind: 'trail', confirmed: true,
    url: 'https://dinh.trailstation.vn/rain',
    socials: [{ platform: 'facebook', url: 'https://www.facebook.com/profile.php?id=61596199133181' }],
    image: 'https://dinh.trailstation.vn/assets/chapter-designs-2027/rain-ch3-09.webp',
    imageAlt: { vi: 'Ấn phẩm chính thức giải chạy Kiss The Rain 2027 trên Núi Dinh', en: 'Official Kiss The Rain 2027 trail race artwork at Núi Dinh' },
    focus: '50% 45%',
    about: { vi: 'Giải chạy địa hình trên Núi Dinh, cự ly 15, 25 và 40 km.', en: 'A trail race on Núi Dinh, with 15, 25 and 40 km distances.', ko: '딘산에서 열리는 트레일 대회, 15·25·40km.', zh: 'Núi Dinh 山上的越野赛，设 15、25 和 40 公里。', es: 'Trail en Núi Dinh, con distancias de 15, 25 y 40 km.', fr: 'Trail sur le Núi Dinh : 15, 25 et 40 km.' },
  },
  {
    id: 'harvest-moon-2027', start: '2027-08-28', end: '2027-08-28', name: 'Harvest Moon Breaking',
    place: 'Núi Dinh, TP.HCM', country: VN, inVietnam: true, city: 'ho-chi-minh', kind: 'trail', confirmed: true,
    url: 'https://dinh.trailstation.vn/moon',
    socials: [{ platform: 'facebook', url: 'https://www.facebook.com/profile.php?id=61596199133181' }],
    image: 'https://dinh.trailstation.vn/assets/chapter-designs-2027/moon-ch4-09-r2.webp',
    imageAlt: { vi: 'Ấn phẩm chính thức giải chạy Harvest Moon Breaking 2027 trên Núi Dinh', en: 'Official Harvest Moon Breaking 2027 trail race artwork at Núi Dinh' },
    focus: '50% 45%',
    about: { vi: 'Giải chạy địa hình trên Núi Dinh, cự ly 15, 30, 40 và 50 km.', en: 'A trail race on Núi Dinh, with 15, 30, 40 and 50 km distances.', ko: '딘산에서 열리는 트레일 대회, 15·30·40·50km.', zh: 'Núi Dinh 山上的越野赛，设 15、30、40 和 50 公里。', es: 'Trail en Núi Dinh, con distancias de 15, 30, 40 y 50 km.', fr: 'Trail sur le Núi Dinh : 15, 30, 40 et 50 km.' },
  },
  {
    id: 'dinh-flowers-2027', start: '2027-10-16', end: '2027-10-16', name: 'Dinh Harvest Flowers',
    place: 'Núi Dinh, TP.HCM', country: VN, inVietnam: true, city: 'ho-chi-minh', kind: 'trail', confirmed: true,
    url: 'https://dinh.trailstation.vn/flowers',
    socials: [{ platform: 'facebook', url: 'https://www.facebook.com/DinhHarvestFlowers' }],
    image: 'https://dinh.trailstation.vn/assets/chapter-designs-2027/flowers-ch5-08.webp',
    imageAlt: { vi: 'Ấn phẩm chính thức giải chạy Dinh Harvest Flowers 2027 trên Núi Dinh', en: 'Official Dinh Harvest Flowers 2027 trail race artwork at Núi Dinh' },
    focus: '50% 45%',
    about: { vi: 'Giải chạy địa hình trên Núi Dinh, cự ly 15, 25 và 40 km.', en: 'A trail race on Núi Dinh, with 15, 25 and 40 km distances.', ko: '딘산에서 열리는 트레일 대회, 15·25·40km.', zh: 'Núi Dinh 山上的越野赛，设 15、25 和 40 公里。', es: 'Trail en Núi Dinh, con distancias de 15, 25 y 40 km.', fr: 'Trail sur le Núi Dinh : 15, 25 et 40 km.' },
  },
  {
    id: 'dinh-final-2027', start: '2027-12-25', end: '2027-12-25', name: 'Dinh Harvest Final',
    place: 'Núi Dinh, TP.HCM', country: VN, inVietnam: true, city: 'ho-chi-minh', kind: 'trail', confirmed: true,
    url: 'https://dinh.trailstation.vn/final',
    socials: [{ platform: 'facebook', url: 'https://www.facebook.com/profile.php?id=61596199133181' }],
    image: 'https://dinh.trailstation.vn/assets/chapter-designs-2027/final-ch6-19.webp',
    imageAlt: { vi: 'Ấn phẩm chính thức giải chạy Dinh Harvest Final 2027 trên Núi Dinh', en: 'Official Dinh Harvest Final 2027 trail race artwork at Núi Dinh' },
    focus: '50% 45%',
    about: { vi: 'Giải chạy địa hình trên Núi Dinh, cự ly 10, 20, 30, 45 và 75 km.', en: 'A trail race on Núi Dinh, with 10, 20, 30, 45 and 75 km distances.', ko: '딘산에서 열리는 트레일 대회, 10·20·30·45·75km.', zh: 'Núi Dinh 山上的越野赛，设 10、20、30、45 和 75 公里。', es: 'Trail en Núi Dinh, con distancias de 10, 20, 30, 45 y 75 km.', fr: 'Trail sur le Núi Dinh : 10, 20, 30, 45 et 75 km.' },
  },
  {
    id: 'khoi-song-2027', start: '2027-01-03', end: '2027-01-03', name: 'Khơi Sóng Bình Minh',
    place: 'Vũng Tàu, TP.HCM', country: VN, inVietnam: true, city: 'ho-chi-minh', kind: 'running', confirmed: true,
    url: 'https://www.facebook.com/khoisongbinhminh/',
    socials: [{ platform: 'facebook', url: 'https://www.facebook.com/khoisongbinhminh/' }],
    image: 'https://image.sggp.org.vn/1200x630/Uploaded/2027/bpivppcg/2026_12_28/1798443054957-403883964226694843-403883964226694843-1e224ba4d2a82b10f034b4231beff303-6882.jpg.webp',
    imageAlt: { vi: 'Hình ảnh giải chạy Khơi Sóng Bình Minh 2027 tại Vũng Tàu', en: 'Khơi Sóng Bình Minh 2027 coastal race press image' },
    focus: '50% 45%',
    about: { vi: 'Giải chạy đầu năm bên biển, cự ly 5, 10 và 21 km.', en: 'A new-year race by the sea, with 5, 10 and 21 km distances.', ko: '바닷가에서 열리는 새해 대회, 5·10·21km.', zh: '海边的新年赛事，设 5、10 和 21 公里。', es: 'Carrera de Año Nuevo junto al mar: 5, 10 y 21 km.', fr: 'Course du Nouvel An au bord de la mer : 5, 10 et 21 km.' },
  },
  {
    id: 'bac-ninh-legacy-2027', start: '2027-01-10', end: '2027-01-10', name: 'Bắc Ninh Legacy Marathon',
    place: 'Bắc Ninh', country: VN, inVietnam: true, kind: 'running', confirmed: true,
    url: 'https://legacymarathon.com/',
    socials: [{ platform: 'facebook', url: 'https://www.facebook.com/bacninhlegacymarathon/' }],
    image: 'https://cdn.timanh.vn/zahamarthon/races/0.Post-27_20261217_154033_e762092c.png',
    imageAlt: { vi: 'Ảnh bìa chính thức Bắc Ninh Legacy Marathon 2027', en: 'Official Bắc Ninh Legacy Marathon 2027 banner' },
    focus: '50% 45%',
    about: { vi: 'Giải chạy đường phố với cự ly 5, 10, 21 và 42 km.', en: 'A road race with 5, 10, 21 and 42 km distances.', ko: '5, 10, 21, 42km 로드 레이스.', zh: '公路赛，设 5、10、21 和 42 公里。', es: 'Carrera en ruta de 5, 10, 21 y 42 km.', fr: 'Course sur route de 5, 10, 21 et 42 km.' },
  },
  {
    id: 'mang-den-ultra-2027', start: '2027-01-15', end: '2027-01-17', name: 'Măng Đen Ultra Trail',
    place: 'Măng Đen, Quảng Ngãi', country: VN, inVietnam: true, kind: 'trail', confirmed: true,
    url: 'https://www.facebook.com/mangdenultratrail/',
    socials: [{ platform: 'facebook', url: 'https://www.facebook.com/mangdenultratrail/' }],
    image: 'https://irace.vn/wp-content/uploads/2025/06/mang-den-ultra-trail.webp',
    imageAlt: { vi: 'Ảnh bìa giải chạy địa hình Măng Đen Ultra Trail', en: 'Măng Đen Ultra Trail official event listing image' },
    focus: '50% 50%',
    about: { vi: 'Giải chạy địa hình giữa rừng thông, cự ly từ 15 đến 100 km.', en: 'A trail race among pine forests, from 15 to 100 km.', ko: '소나무 숲을 달리는 15~100km 트레일.', zh: '穿越松林的越野赛，距离 15 至 100 公里。', es: 'Trail entre pinares, de 15 a 100 km.', fr: 'Trail au milieu des pins, de 15 à 100 km.' },
  },
  {
    id: 'tet-run-south-2027', start: '2027-01-24', end: '2027-01-24', name: 'Tết Run Miền Nam',
    place: 'Vinhomes Grand Park, TP.HCM', country: VN, inVietnam: true, city: 'ho-chi-minh', kind: 'running', confirmed: true,
    url: 'https://www.facebook.com/TetRunMN/',
    socials: [{ platform: 'facebook', url: 'https://www.facebook.com/TetRunMN/' }],
    image: 'https://tikpik.vn/media/uploads/2026/10/11/tetrunmiennam2027-banner_59c6a3eb.webp',
    imageAlt: { vi: 'Ảnh bìa chính thức Tết Run Miền Nam 2027', en: 'Official Tết Run Miền Nam 2027 banner' },
    focus: '50% 45%',
    about: { vi: 'Giải bán marathon trước Tết.', en: 'A half marathon just before Tết.', ko: '뗏 명절 직전에 열리는 하프 마라톤.', zh: '春节前的半程马拉松。', es: 'Media maratón justo antes del Tết.', fr: 'Un semi-marathon juste avant le Têt.' },
  },
  {
    id: 'nam-phuoc-2027', start: '2027-02-03', end: '2027-02-03', name: 'Bước chạy mùa xuân – Nam Phước',
    place: 'Nam Phước, Đà Nẵng', country: VN, inVietnam: true, city: 'da-nang', kind: 'running', confirmed: true,
    listing: 'https://timve365.vn/events/giai-chay-buoc-chay-mua-xuan-nam-phuoc-2027',
    image: 'https://cdn-vietrace365.vn/uploads/f_69743d0eefff29fb94edea3d/banner-202611291616.jpg?w=800',
    imageAlt: { vi: 'Ảnh bìa giải chạy Bước chạy mùa xuân – Nam Phước 2027', en: 'Bước chạy mùa xuân – Nam Phước 2027 event banner' },
    focus: '50% 50%',
    about: { vi: 'Giải chạy cộng đồng gây quỹ quà Tết, cự ly 3,5 và 11 km.', en: 'A community run that raises money for Tết gifts, with 3.5 and 11 km distances.', ko: '뗏 선물 기금을 모으는 지역 러닝, 3.5km와 11km.', zh: '为春节礼物筹款的社区跑，设 3.5 和 11 公里。', es: 'Carrera comunitaria de 3,5 y 11 km para recaudar fondos para regalos del Tết.', fr: 'Course solidaire de 3,5 et 11 km pour financer des cadeaux du Têt.' },
  },
  {
    id: 'trail-chill-hang-kia-2027', start: '2027-02-26', end: '2027-02-28', name: 'Trail & Chill – Mùa xuân Hang Kia', short: 'Trail & Chill',
    place: 'Hang Kia – Pà Cò, Phú Thọ', country: VN, inVietnam: true, kind: 'trail', confirmed: true,
    url: 'https://trailchill.vn/',
    socials: [{ platform: 'facebook', url: 'https://www.facebook.com/trailchill' }],
    image: 'https://trailchill.vn/img/0.webp',
    imageAlt: { vi: 'Ảnh chính thức Trail & Chill – Mùa xuân Hang Kia', en: 'Official Trail & Chill Hang Kia spring running photo' },
    focus: '50% 45%',
    about: { vi: 'Ba ngày chạy và nghỉ giữa bản làng người Mông vào mùa xuân, cự ly 10, 20 và 30 km.', en: 'Three days of running and resting among Hmong villages in spring, with 10, 20 and 30 km distances.', ko: '봄날 몽족 마을에서 달리고 쉬는 사흘, 10·20·30km.', zh: '春日在苗族村寨间边跑边休息的三天，设 10、20 和 30 公里。', es: 'Tres días de correr y descansar entre aldeas hmong en primavera: 10, 20 y 30 km.', fr: 'Trois jours de course et de repos dans des villages hmong au printemps : 10, 20 et 30 km.' },
  },
  {
    id: 'dak-lak-2027', start: '2027-02-27', end: '2027-02-28', name: 'Giải Việt dã tỉnh Đắk Lắk',
    place: 'Buôn Ma Thuột, Đắk Lắk', country: VN, inVietnam: true, kind: 'running', confirmed: true,
    url: 'https://www.facebook.com/giaivodichvietdatinhdaklak',
    socials: [{ platform: 'facebook', url: 'https://www.facebook.com/giaivodichvietdatinhdaklak' }],
    image: 'https://cdn-vietrace365.vn/uploads/f_69743d0eefff29fb94edea3d/banner-20269221548.jpg?w=800',
    imageAlt: { vi: 'Ảnh bìa Giải Vô địch Việt dã tỉnh Đắk Lắk 2027', en: 'Đắk Lắk Provincial Cross-Country Championship 2027 banner' },
    focus: '50% 50%',
    about: { vi: 'Giải chạy cấp tỉnh với cự ly 3, 5 và 10 km.', en: 'A provincial race with 3, 5 and 10 km distances.', ko: '3, 5, 10km 지역 대회.', zh: '省级赛事，设 3、5 和 10 公里。', es: 'Carrera provincial de 3, 5 y 10 km.', fr: 'Course provinciale de 3, 5 et 10 km.' },
  },
  {
    id: 'den-hung-2027', start: '2027-03-07', end: '2027-03-07', name: 'Đền Hùng Marathon',
    place: 'Đền Hùng, Phú Thọ', country: VN, inVietnam: true, kind: 'running', confirmed: true,
    url: 'https://www.facebook.com/denhungmarathon/',
    socials: [{ platform: 'facebook', url: 'https://www.facebook.com/denhungmarathon/' }],
    image: 'https://denhungmarathon.vietrunning.vn/uploads/97/conversions/dhm27_hq_banner-large.webp',
    imageAlt: { vi: 'Ảnh bìa chính thức Đền Hùng Marathon 2027', en: 'Official Đền Hùng Marathon 2027 banner' },
    focus: '50% 45%',
    about: { vi: 'Giải chạy tại vùng đất Tổ, từ cự ly ngắn đến marathon.', en: 'A race at the Hùng Kings’ Temple site, from short runs to a full marathon.', ko: '흥왕 사당 일대에서 열리는 대회, 단거리부터 풀코스까지.', zh: '在雄王庙一带举行，从短程到全程马拉松。', es: 'Carrera junto al templo de los reyes Hùng, de distancias cortas a maratón.', fr: 'Course sur le site du temple des rois Hùng, du court au marathon.' },
  },
  {
    id: 'ultra-asia-2027', start: '2027-03-08', end: '2027-03-11', name: 'Ultra ASIA Race',
    place: 'Mai Châu, Phú Thọ', country: VN, inVietnam: true, kind: 'trail', confirmed: false,
    listing: 'https://tikpik.vn/events/ultra-asia-race-2027/',
    image: 'https://tikpik.vn/media/uploads/2026/11/23/ultra-asia-race_29f52405.webp',
    imageAlt: { vi: 'Ảnh giải chạy Ultra ASIA Race 2027 tại Mai Châu', en: 'Ultra ASIA Race 2027 event listing photo' },
    focus: '50% 45%',
    about: { vi: 'Khoảng 160 km trong bốn chặng, dành cho người chạy đường dài có kinh nghiệm.', en: 'About 160 km over four stages, for experienced distance runners.', ko: '4개 구간 약 160km, 경험 많은 장거리 러너를 위한 대회.', zh: '四个赛段共约 160 公里，适合有经验的长距离跑者。', es: 'Unos 160 km en cuatro etapas, para corredores de fondo con experiencia.', fr: 'Environ 160 km en quatre étapes, pour coureurs de fond expérimentés.' },
  },
  {
    id: 'ha-giang-ultra-2027', start: '2027-03-12', end: '2027-03-14', name: 'Ultra Trail Hà Giang',
    place: 'Mèo Vạc, Tuyên Quang', country: VN, inVietnam: true, kind: 'trail', confirmed: false,
    listing: 'https://runzone.vn/lich-giai-chay/ha-giang-ultra-trail/', tentative: true,
    image: 'https://runzone.vn/rzr-img/7327-af6de35f78.png',
    imageAlt: { vi: 'Ảnh bìa giải chạy Ultra Trail Hà Giang', en: 'Ultra Trail Hà Giang event listing image' },
    focus: '50% 50%',
    about: { vi: 'Giải chạy địa hình trên cao nguyên đá phía Bắc, có cả cự ly ngắn và siêu dài.', en: 'A trail race on the northern stone plateau, with both short and ultra distances.', ko: '북부 돌 고원에서 열리는 트레일, 단거리부터 울트라까지.', zh: '在北部石头高原举行的越野赛，短程与超长距离皆有。', es: 'Trail en la meseta rocosa del norte, con distancias cortas y ultra.', fr: 'Trail sur le plateau de pierre du Nord, du court à l’ultra.' },
  },
  {
    id: 'ironman-ha-long-2027', start: '2027-03-20', end: '2027-03-21', name: 'IRONMAN 70.3 Ha Long Bay',
    place: 'Hạ Long, Quảng Ninh', country: VN, inVietnam: true, kind: 'triathlon', confirmed: true,
    url: 'https://www.facebook.com/IRONMANAsia',
    socials: [{ platform: 'facebook', url: 'https://www.facebook.com/IRONMANAsia' }],
    image: 'https://www.ironman.com/sites/default/files/styles/og/public/2026-10/im703_Ha_Long_Bay_race_card.jpg?h=7df9d0f9&itok=l7snl0z_',
    imageAlt: { vi: 'Ảnh chính thức IRONMAN 70.3 Ha Long Bay', en: 'Official IRONMAN 70.3 Ha Long Bay race card photo' },
    focus: '50% 45%',
    about: { vi: 'Lần đầu IRONMAN 70.3 đến miền Bắc. Có cả Sunrise Sprint ngắn hơn: bơi 750 m, đạp xe 20 km, chạy 5 km.', en: 'The first IRONMAN 70.3 in northern Việt Nam. The weekend also has the shorter Sunrise Sprint: 750 m swim, 20 km ride and 5 km run.', ko: '베트남 북부에서 처음 열리는 IRONMAN 70.3. 더 짧은 Sunrise Sprint(수영 750m, 자전거 20km, 달리기 5km)도 있어요.', zh: 'IRONMAN 70.3 首次来到越南北部。同周末还有较短的 Sunrise Sprint：游泳 750 米、骑行 20 公里、跑步 5 公里。', es: 'El primer IRONMAN 70.3 del norte de Việt Nam. También hay un Sunrise Sprint más corto: 750 m a nado, 20 km en bici y 5 km a pie.', fr: 'Le premier IRONMAN 70.3 du nord du Việt Nam. Au programme aussi, le Sunrise Sprint, plus court : 750 m de natation, 20 km de vélo et 5 km de course.' },
  },
  {
    id: 'tien-phong-2027', start: '2027-03-21', end: '2027-03-21', name: 'Tiền Phong Marathon',
    place: 'Bắc Ninh', country: VN, inVietnam: true, kind: 'running', confirmed: true,
    url: 'https://tienphongmarathon.vn/',
    socials: [{ platform: 'facebook', url: 'https://www.facebook.com/tienphongmarathon/' }],
    image: 'https://tienphongmarathon.vn/wp-content/uploads/2026/11/TPM-2027-Bac-Ninh.jpg',
    imageAlt: { vi: 'Ảnh bìa chính thức Tiền Phong Marathon 2027 tại Bắc Ninh', en: 'Official Tiền Phong Marathon 2027 Bắc Ninh banner' },
    focus: '50% 45%',
    about: { vi: 'Giải vô địch quốc gia lâu đời, có cự ly 5, 10, 21 và 42 km.', en: 'A long-running national championship with 5, 10, 21 and 42 km distances.', ko: '오랜 전통의 전국 선수권 대회, 5·10·21·42km.', zh: '历史悠久的全国锦标赛，设 5、10、21 和 42 公里。', es: 'Campeonato nacional con larga historia: 5, 10, 21 y 42 km.', fr: 'Championnat national de longue date : 5, 10, 21 et 42 km.' },
  },
  {
    id: 'festrival-2027', start: '2027-03-21', end: '2027-03-21', name: 'Vietnam FesTRIval',
    place: 'Bàu Trắng, Lâm Đồng', country: VN, inVietnam: true, city: 'lam-dong', kind: 'triathlon', confirmed: true,
    url: 'https://festrival.stopandsports.com/',
    socials: [{ platform: 'facebook', url: 'https://www.facebook.com/vietnamfestrival/' }],
    image: 'https://festrival.stopandsports.com/wp-content/uploads/2026/09/BANNER-1VNM.jpg',
    imageAlt: { vi: 'Ảnh bìa chính thức Vietnam FesTRIval', en: 'Official Vietnam FesTRIval banner' },
    focus: '50% 50%',
    about: { vi: 'Ba môn phối hợp bên đồi cát và hồ Bàu Trắng, có nhiều cự ly.', en: 'A triathlon beside the Bàu Trắng dunes and lake, with several distances.', ko: '바우짱 모래 언덕과 호수 옆에서 열리는 트라이애슬론.', zh: '在 Bàu Trắng 沙丘与湖边举行的铁人三项，设多个距离。', es: 'Triatlón junto a las dunas y el lago de Bàu Trắng, con varias distancias.', fr: 'Triathlon près des dunes et du lac de Bàu Trắng, plusieurs distances.' },
  },
  {
    id: 'pleiku-run-2027', start: '2027-03-21', end: '2027-03-21', name: 'Chạy đồng hành cùng Nguyễn Văn Long', short: 'Pleiku Run',
    place: 'Pleiku, Gia Lai', country: VN, inVietnam: true, kind: 'running', confirmed: false,
    listing: 'https://runzone.vn/lich-giai-chay/giai-chay-dong-hanh-huong-den-ky-luc-guinness-cung-vdv-nguyen-van-long/',
    image: 'https://runzone.vn/rzr-img/7326-1618c0728e.png',
    imageAlt: { vi: 'Ảnh giải Chạy đồng hành cùng Nguyễn Văn Long tại Pleiku', en: 'Pleiku companion run event listing image' },
    focus: '50% 45%',
    about: { vi: 'Giải chạy ven bờ kè Hội Phú, từ cự ly ngắn đến khoảng một marathon.', en: 'A run along the Hội Phú embankment, from short distances to about a marathon.', ko: '호이푸 제방을 따라 달리는 대회, 단거리부터 마라톤 거리까지.', zh: '沿 Hội Phú 堤岸奔跑，从短程到约一个马拉松的距离。', es: 'Carrera por el malecón de Hội Phú, de distancias cortas a casi un maratón.', fr: 'Course le long de la digue de Hội Phú, du court à environ un marathon.' },
  },
  {
    id: 'dat-thep-trail-2027', start: '2027-01-23', end: '2027-01-24', name: 'Đất Thép City Trail',
    place: 'Củ Chi, TP.HCM', country: VN, inVietnam: true, city: 'ho-chi-minh', kind: 'trail', confirmed: true,
    url: 'https://www.facebook.com/datthepcitytrail',
    socials: [{ platform: 'facebook', url: 'https://www.facebook.com/datthepcitytrail' }],
    image: 'https://media.irace.com.vn/dat-thep-city-trail-2027/banner-datthep_citytrail_-23-10-2000x1046@l.jpg',
    imageAlt: { vi: 'Ảnh bìa chính thức Đất Thép City Trail 2027 tại Củ Chi', en: 'Official Đất Thép City Trail 2027 banner in Củ Chi' },
    focus: '50% 45%',
    about: { vi: 'Các cự ly city trail 7, 10, 21 và 42 km tại Củ Chi.', en: 'City trail distances of 7, 10, 21 and 42 km in Củ Chi.', ko: '꾸찌에서 열리는 7, 10, 21, 42km 시티 트레일.', zh: '在古芝举行的 7、10、21 和 42 公里城市越野跑。', es: 'City trail de 7, 10, 21 y 42 km en Củ Chi.', fr: 'City trail de 7, 10, 21 et 42 km à Củ Chi.' },
  },
  {
    id: 'bac-son-marathon-2027', start: '2027-02-21', end: '2027-02-21', name: 'Bắc Sơn Marathon – Ná Nhèm Festival', short: 'Bắc Sơn Marathon',
    place: 'Lạng Sơn', country: VN, inVietnam: true, kind: 'running', confirmed: true,
    url: 'https://nhanhem.5solution.vn/',
    socials: [{ platform: 'facebook', url: 'https://www.facebook.com/p/Bac-Son-Ultra-Trail-61556776137177/' }],
    image: 'https://5s-production-media.s3.ap-southeast-1.amazonaws.com/tenants/t498o6zpdzvw/covers/2026-10-28_q5cb70bf-1793179299567_8815855818046391953_8815855818046391953_600aeaf10c050d9ca989210d8b6d3864.jpg',
    imageAlt: { vi: 'Ảnh bìa chính thức Bắc Sơn Marathon – Lễ hội Ná Nhèm 2027', en: 'Official Bắc Sơn Marathon – Ná Nhèm Festival 2027 cover photo' },
    focus: '50% 45%',
    about: { vi: 'Giải chạy miền Bắc gắn với lễ hội Ná Nhèm, diễn ra sau Tết.', en: 'A northern race held with the Ná Nhèm village festival, soon after Tết.', ko: '뗏 이후 나넴 마을 축제와 함께 열리는 북부 지역 대회.', zh: '春节过后与 Ná Nhèm 民俗节同期举行的北部赛事。', es: 'Carrera del norte junto al festival Ná Nhèm, poco después del Tết.', fr: 'Course du nord organisée avec la fête de Ná Nhèm, peu après le Têt.' },
  },
  {
    id: 'dinh-harvest-2027', start: '2027-02-27', end: '2027-02-27', name: 'Dinh Harvest Spring',
    place: 'Núi Dinh, TP.HCM', country: VN, inVietnam: true, city: 'ho-chi-minh', kind: 'trail', confirmed: true,
    url: 'https://www.facebook.com/DinhHarvestSpring',
    socials: [{ platform: 'facebook', url: 'https://www.facebook.com/DinhHarvestSpring' }],
    image: 'https://ultrapedia.run/photos/03/03dcc8eb26edff18c0633ae1e8a4fe8e4b05de749c07dfc9653fc389d5422950-1200.webp',
    imageAlt: { vi: 'Ảnh giải chạy địa hình Dinh Harvest Spring trên Núi Dinh', en: 'Dinh Harvest Spring trail race listing photo on Núi Dinh' },
    focus: '50% 45%',
    about: { vi: 'Giải chạy địa hình trên Núi Dinh, vùng đồi rừng phía đông thành phố.', en: 'A trail race on Núi Dinh, the forested hills east of the city.', ko: '도시 동쪽 숲이 우거진 딘산에서 열리는 트레일 대회.', zh: '在城市以东林木茂密的 Núi Dinh 山举行的越野赛。', es: 'Trail en Núi Dinh, las colinas boscosas al este de la ciudad.', fr: 'Trail sur le Núi Dinh, les collines boisées à l’est de la ville.' },
  },
  {
    id: 'lala-trail-2027', start: '2027-03-05', end: '2027-03-07', name: 'Măng Đen LaLa Trail',
    place: 'Măng Đen, Quảng Ngãi', country: VN, inVietnam: true, kind: 'trail', confirmed: true,
    url: 'https://www.facebook.com/mangdenlalatrail/',
    socials: [{ platform: 'facebook', url: 'https://www.facebook.com/mangdenlalatrail/' }],
    image: 'https://pix.actiup.net/2025/05/07/1746581268148765/1440x600MD.png',
    imageAlt: { vi: 'Ảnh bìa chính thức giải chạy Măng Đen LaLa Trail', en: 'Official Măng Đen LaLa Trail banner' },
    focus: '50% 50%',
    about: { vi: 'Các cự ly từ 5 đến 50 km giữa vùng thông mát lành quanh Măng Đen.', en: 'Trails from 5 to 50 km in the cool pine country around Măng Đen.', ko: '서늘한 소나무 숲 망덴에서 즐기는 5~50km 트레일.', zh: '在凉爽的 Măng Đen 松林间举行的 5 至 50 公里越野跑。', es: 'Rutas de 5 a 50 km entre los pinares frescos de Măng Đen.', fr: 'Parcours de 5 à 50 km dans les pinèdes fraîches de Măng Đen.' },
  },
  {
    id: 'dalat-ultra-2027', start: '2027-03-19', end: '2027-03-21', name: 'Dalat Ultra Trail',
    place: 'Đà Lạt, Lâm Đồng', country: VN, inVietnam: true, city: 'lam-dong', kind: 'trail', confirmed: true,
    url: 'https://www.facebook.com/DalatUltraTrail/',
    socials: [{ platform: 'facebook', url: 'https://www.facebook.com/DalatUltraTrail/' }],
    image: 'https://cdn.raceroster.com/events/df46f784-3125-4a5c-afed-f978de489559/images/693765f26253b.jpg',
    imageAlt: { vi: 'Hình ảnh giải chạy Dalat Ultra Trail trên cao nguyên Đà Lạt', en: 'Official Dalat Ultra Trail event photo in Đà Lạt' },
    focus: '50% 45%',
    about: { vi: 'Cuối tuần chạy địa hình trên cao nguyên, cự ly từ 5 đến 160 km.', en: 'A highland trail weekend with distances from 5 to 160 km.', ko: '5km부터 160km까지, 고원에서 즐기는 트레일 주말.', zh: '高原越野周末，距离从 5 到 160 公里。', es: 'Un fin de semana de trail en el altiplano, de 5 a 160 km.', fr: 'Un week-end de trail en altitude, de 5 à 160 km.' },
  },
  {
    id: 'aqua-warriors-2027', start: '2027-04-03', end: '2027-04-04', name: 'Aqua Warriors Halong Bay',
    place: 'Hạ Long, Quảng Ninh', country: VN, inVietnam: true, kind: 'triathlon', confirmed: true,
    url: 'https://www.facebook.com/aquawarriorshalongbay',
    socials: [{ platform: 'facebook', url: 'https://www.facebook.com/aquawarriorshalongbay' }],
    image: 'https://aquawarriors.com.vn/wp-content/uploads/2023/11/banner-aquawarriors-halongbay.webp',
    imageAlt: { vi: 'Ảnh bìa chính thức Aqua Warriors Halong Bay', en: 'Official Aqua Warriors Halong Bay banner' },
    focus: '50% 45%',
    about: { vi: 'Cuối tuần thể thao bên vịnh Hạ Long: aquathlon, triathlon và duathlon, có cự ly cho trẻ em.', en: 'A multisport weekend by Hạ Long Bay: aquathlon, triathlon and duathlon, with children’s distances.', ko: '하롱베이에서 열리는 멀티스포츠 주말: 아쿠아슬론, 트라이애슬론, 듀애슬론, 어린이 종목도 있어요.', zh: '下龙湾畔的多项运动周末：水陆两项、铁人三项和陆上两项，也有儿童组。', es: 'Fin de semana multideporte en la bahía de Hạ Long: acuatlón, triatlón y duatlón, con distancias infantiles.', fr: 'Week-end multisport dans la baie de Hạ Long : aquathlon, triathlon et duathlon, avec des distances enfants.' },
  },
  {
    id: 'pilates-men-hanoi-2027', start: '2027-04-11', end: '2027-04-11', name: 'Pilates for Men Workshop',
    place: 'Pilates House Hanoi, Hà Nội', country: VN, inVietnam: true, city: 'ha-noi', kind: 'wellness', confirmed: false,
    listing: 'https://allevents.in/hanoi/pilate', tentative: true,
    image: 'https://cdn-az.allevents.in/events2/banners/c10676b1aa5823fb1bbb57946be48b24976b33d3b08be86847c9df77f3025b82-rimg-w960-h541-dcf8f8f8-gmir?v=1798637186',
    imageAlt: { vi: 'Ảnh bìa workshop Pilates cho nam giới tại Hà Nội', en: 'Pilates for Men Workshop Hanoi event banner' },
    focus: '50% 35%',
    about: { vi: 'Buổi workshop Pilates dành cho nam giới tại một phòng tập ở Hà Nội.', en: 'A Pilates workshop for men at a studio in Hà Nội.', ko: '하노이 스튜디오에서 열리는 남성 필라테스 워크숍.', zh: '在河内一家工作室举办的男士普拉提工作坊。', es: 'Taller de Pilates para hombres en un estudio de Hà Nội.', fr: 'Atelier de Pilates pour hommes dans un studio de Hà Nội.' },
  },
  {
    id: 'explorer-trail-2027', start: '2027-04-17', end: '2027-04-17', name: 'The Explorer Trail',
    place: 'Núi Dinh, TP.HCM', country: VN, inVietnam: true, city: 'ho-chi-minh', kind: 'trail', confirmed: true,
    url: 'https://www.facebook.com/TheExplorerTrail',
    socials: [{ platform: 'facebook', url: 'https://www.facebook.com/TheExplorerTrail' }],
    image: 'https://tikpik.vn/media/uploads/2026/11/19/874331708_122128690293188641_3350411143541135912_n_9baad63a.webp',
    imageAlt: { vi: 'Ảnh bìa giải chạy The Explorer Trail 2027 trên Núi Dinh', en: 'The Explorer Trail 2027 official event listing banner' },
    focus: '50% 45%',
    about: { vi: 'Các cự ly chạy địa hình 15, 25 và 35 km trên Núi Dinh.', en: 'Trail distances of 15, 25 and 35 km on Núi Dinh.', ko: '딘산에서 달리는 15, 25, 35km 트레일.', zh: 'Núi Dinh 山上的 15、25 和 35 公里越野跑。', es: 'Trail de 15, 25 y 35 km en Núi Dinh.', fr: 'Trails de 15, 25 et 35 km sur le Núi Dinh.' },
  },
  {
    id: 'highlands-trail-2027', start: '2027-01-07', end: '2027-01-10', name: 'Vietnam Highlands Trail by UTMB',
    place: 'Lâm Đồng', country: VN, inVietnam: true, city: 'lam-dong', kind: 'trail', confirmed: true,
    url: 'https://vietnamhighlands.utmb.world/',
    socials: [
      { platform: 'facebook', url: 'https://www.facebook.com/VietnamHighlandsTrail' },
      { platform: 'instagram', url: 'https://www.instagram.com/vietnamhighlandstrail/' },
      { platform: 'youtube', url: 'https://www.youtube.com/@VietnamHighLandsTrailbyUTMB' },
    ],
    image: 'https://img.utmb.world/image/upload/q_auto/f_auto/c_fill,g_auto/if_w_gt_1920/c_scale,w_1920/if_end/v1/vietnamhighlands/8_48b03bed71',
    imageAlt: { vi: 'Vận động viên chạy địa hình tại Vietnam Highlands Trail by UTMB', en: 'Official Vietnam Highlands Trail by UTMB photo' },
    focus: '50% 45%',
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
    place: 'Mộc Châu', country: VN, inVietnam: true, kind: 'trail', confirmed: true,
    url: 'https://vietnamtrailseries.com/trail-marathon/',
    socials: [
      { platform: 'facebook', url: 'https://www.facebook.com/Vietnam-Trail-Marathon-576434752712013/' },
      { platform: 'instagram', url: 'https://www.instagram.com/vietnamtrailseries/' },
    ],
    image: 'https://vietnamtrailseries.com/wp-content/uploads/2022/06/VTM-2020-42km-3-scaled.jpeg',
    imageAlt: { vi: 'Vận động viên chạy qua cung đường Mộc Châu tại Vietnam Trail Marathon', en: 'Official Vietnam Trail Marathon race photo in Mộc Châu' },
    focus: '50% 45%',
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
    place: 'TP.HCM', country: VN, inVietnam: true, city: 'ho-chi-minh', kind: 'running', confirmed: true,
    url: 'https://hcmcmarathon.com/',
    socials: [
      { platform: 'facebook', url: 'https://www.facebook.com/hcmcmarathon/' },
      { platform: 'instagram', url: 'https://www.instagram.com/hcmcmarathon/' },
    ],
    image: 'https://irace.vn/wp-content/uploads/2019/08/HCMC-MARATHON-2027.webp',
    imageAlt: {
      vi: 'Ảnh bìa chính thức giải Ho Chi Minh City Marathon 2027',
      en: 'Official Ho Chi Minh City Marathon 2027 event banner',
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
    image: 'https://hyrox.com/wp-content/uploads/2026/12/Hanoi-Featured-Image-BW-1-scaled-1.jpg',
    imageAlt: { vi: 'Ảnh chính thức giải HYROX Hanoi 2027', en: 'Official HYROX Hanoi 2027 featured event photo' },
    focus: '50% 35%',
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
    place: 'Đà Nẵng', country: VN, inVietnam: true, city: 'da-nang', kind: 'running', confirmed: true,
    url: 'https://rundanang.com/',
    socials: [
      { platform: 'facebook', url: 'https://www.facebook.com/DaNangInternationalMarathon' },
      { platform: 'instagram', url: 'https://www.instagram.com/rundanang/' },
      { platform: 'youtube', url: 'https://www.youtube.com/@PulseActive' },
    ],
    image: 'https://tikpik.vn/media/uploads/2026/11/23/dn-reg-42_b3ef6244.webp',
    imageAlt: {
      vi: 'Ảnh chính thức giải Da Nang International Marathon 2027',
      en: 'Official Da Nang International Marathon 2027 event photo',
    },
    focus: '50% 45%',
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
    image: 'https://www.ppatour-asia.com/wp-content/uploads/2026/07/PC-Cover.jpeg',
    imageAlt: { vi: 'Ảnh chính thức PPA Tour Asia tại TP. Hồ Chí Minh', en: 'Official PPA Tour Asia Ho Chi Minh City cover photo' },
    focus: '50% 35%',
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
    image: 'https://www.ironman.com/sites/default/files/styles/og/public/2024-10/IM%2070.3%20Viet%20Nam_race_card_landscape.jpeg?h=3d0cde40&itok=uOe2fIgV',
    imageAlt: {
      vi: 'Ảnh chính thức IRONMAN 70.3 tại Đà Nẵng, Việt Nam',
      en: 'Official IRONMAN 70.3 Viet Nam race card photo',
    },
    focus: '50% 45%',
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
export const EVENTS: WellEvent[] = ALL_EVENTS.filter((e) => e.inVietnam)
  .sort((a, b) => a.start.localeCompare(b.start));
