import type { Text } from '../utils/routes';

export type Kind = 'running' | 'hyrox' | 'pickleball' | 'wellness' | 'triathlon';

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
  /** Set to true once someone has checked the date with the organiser. */
  confirmed: boolean;
}

export const KINDS: Record<Kind, Text> = {
  running: { en: 'Running', vi: 'Chạy bộ' },
  hyrox: { en: 'HYROX', vi: 'HYROX' },
  pickleball: { en: 'Pickleball', vi: 'Pickleball' },
  wellness: { en: 'Yoga and wellness', vi: 'Yoga và wellness' },
  triathlon: { en: 'Swim and triathlon', vi: 'Bơi và ba môn phối hợp' },
};

const VN: Text = { en: 'Việt Nam', vi: 'Việt Nam' };
const TH: Text = { en: 'Thailand', vi: 'Thái Lan' };
const HYROX_ABOUT: Text = {
  en: 'Indoor fitness racing: eight 1 km runs, with a workout station after each one.',
  vi: 'Đua thể lực trong nhà: tám chặng chạy 1 km, sau mỗi chặng là một trạm bài tập.',
};

/** To add an event, copy one block and change the details. The site puts them in date order. */
const LIST: WellEvent[] = [
  {
    id: 'dat-thep-trail-2027', start: '2027-01-23', end: '2027-01-24', name: 'Đất Thép City Trail',
    place: 'Củ Chi, TP.HCM', country: VN, inVietnam: true, city: 'ho-chi-minh', kind: 'running', confirmed: false,
    about: { en: 'City trail distances of 7, 10, 21 and 42 km in Củ Chi.', vi: 'Các cự ly city trail 7, 10, 21 và 42 km tại Củ Chi.' },
  },
  {
    id: 'bac-son-marathon-2027', start: '2027-02-21', end: '2027-02-21', name: 'Bắc Sơn Marathon – Ná Nhèm Festival', short: 'Bắc Sơn Marathon',
    place: 'Lạng Sơn', country: VN, inVietnam: true, kind: 'running', confirmed: false,
    about: { en: 'A northern road race held with the Ná Nhèm village festival, soon after Tết.', vi: 'Giải chạy miền Bắc gắn với lễ hội Ná Nhèm, diễn ra sau Tết.' },
  },
  {
    id: 'dinh-harvest-2027', start: '2027-02-27', end: '2027-02-27', name: 'Dinh Harvest Spring',
    place: 'Núi Dinh, TP.HCM', country: VN, inVietnam: true, city: 'ho-chi-minh', kind: 'running', confirmed: false,
    about: { en: 'A trail race on Núi Dinh, the forested hills east of the city.', vi: 'Giải chạy địa hình trên Núi Dinh, vùng đồi rừng phía đông thành phố.' },
  },
  {
    id: 'lala-trail-2027', start: '2027-03-05', end: '2027-03-07', name: 'Măng Đen LaLa Trail',
    place: 'Măng Đen, Quảng Ngãi', country: VN, inVietnam: true, kind: 'running', confirmed: false,
    about: { en: 'Trails from 5 to 50 km in the cool pine country around Măng Đen.', vi: 'Các cự ly từ 5 đến 50 km giữa vùng thông mát lành quanh Măng Đen.' },
  },
  {
    id: 'dalat-ultra-2027', start: '2027-03-19', end: '2027-03-21', name: 'Dalat Ultra Trail',
    place: 'Đà Lạt, Lâm Đồng', country: VN, inVietnam: true, city: 'lam-dong', kind: 'running', confirmed: false,
    about: { en: 'A highland trail weekend with distances from 5 to 160 km.', vi: 'Cuối tuần chạy địa hình trên cao nguyên, cự ly từ 5 đến 160 km.' },
  },
  {
    id: 'aqua-warriors-2027', start: '2027-04-03', end: '2027-04-04', name: 'Aqua Warriors Halong Bay',
    place: 'Hạ Long, Quảng Ninh', country: VN, inVietnam: true, kind: 'triathlon', confirmed: false,
    about: { en: 'Aquathlon weekend: a sea swim followed by a run.', vi: 'Cuối tuần aquathlon: bơi biển rồi chạy bộ.' },
  },
  {
    id: 'explorer-trail-2027', start: '2027-04-17', end: '2027-04-17', name: 'The Explorer Trail',
    place: 'Núi Dinh, TP.HCM', country: VN, inVietnam: true, city: 'ho-chi-minh', kind: 'running', confirmed: false,
    about: { en: 'Trail distances of 15, 25 and 35 km on Núi Dinh.', vi: 'Các cự ly chạy địa hình 15, 25 và 35 km trên Núi Dinh.' },
  },
  {
    id: 'highlands-trail-2027', start: '2027-01-08', end: '2027-01-10', name: 'Vietnam Highlands Trail by UTMB',
    place: 'Lâm Đồng', country: VN, inVietnam: true, city: 'lam-dong', kind: 'running', confirmed: false,
    about: { en: 'Trail races from 10 to 100 km in the cool Central Highlands.', vi: 'Các cự ly chạy địa hình từ 10 đến 100 km giữa cao nguyên mát mẻ.' },
  },
  {
    id: 'trail-marathon-2027', start: '2027-01-16', end: '2027-01-16', name: 'Vietnam Trail Marathon', short: 'Trail Marathon',
    place: 'Mộc Châu', country: VN, inVietnam: true, kind: 'running', confirmed: false, url: 'https://vietnamtrailseries.com/trail-marathon/vtm-book-now/',
    about: { en: 'Distances from 5 to 70 km, past tea plantations and orchards.', vi: 'Các cự ly từ 5 đến 70 km, qua đồi chè và vườn cây ăn trái.' },
  },
  {
    id: 'hcmc-marathon-2027', start: '2027-01-17', end: '2027-01-17', name: 'Ho Chi Minh City Marathon', short: 'HCMC Marathon',
    place: 'TP.HCM', country: VN, inVietnam: true, city: 'ho-chi-minh', kind: 'running', confirmed: false,
    about: { en: 'A city road race with 10 km, half and full marathon distances.', vi: 'Giải chạy đường phố với cự ly 10 km, bán marathon và marathon.' },
  },
  {
    id: 'hyrox-osaka-2027', start: '2027-01-21', end: '2027-01-24', name: 'HYROX Osaka',
    place: 'INTEX Osaka', country: { en: 'Japan', vi: 'Nhật Bản' }, inVietnam: false, kind: 'hyrox', confirmed: false, url: 'https://hyrox.com/event/byd-hyrox-osaka/',
    about: HYROX_ABOUT,
  },
  {
    id: 'ppa-bangkok-2027', start: '2027-01-27', end: '2027-01-31', name: 'PPA Asia Bangkok Open',
    place: 'Bangkok', country: TH, inVietnam: false, kind: 'pickleball', confirmed: false, url: 'https://www.ppatour-asia.com/ppa-tour-asia-reveals-first-four-stops-of-2027/',
    about: { en: 'The professional pickleball tour opens its 2027 Asian season, with its first stop in Thailand.', vi: 'Giải pickleball chuyên nghiệp mở màn mùa 2027 tại châu Á, lần đầu dừng chân ở Thái Lan.' },
  },
  {
    id: 'hyrox-bangkok-2027', start: '2027-02-11', end: '2027-02-14', name: 'HYROX Bangkok',
    place: 'BITEC, Bangkok', country: TH, inVietnam: false, kind: 'hyrox', confirmed: false,
    about: { en: 'Four days of racing, with the Elite 15 athletes on 11 and 12 February.', vi: 'Bốn ngày thi đấu, nhóm vận động viên Elite 15 ra sân ngày 11 và 12/2.' },
  },
  {
    id: 'ppa-manila-2027', start: '2027-02-24', end: '2027-02-28', name: 'PPA Asia Manila Open',
    place: 'Manila', country: { en: 'Philippines', vi: 'Philippines' }, inVietnam: false, kind: 'pickleball', confirmed: false, url: 'https://www.ppatour-asia.com/ppa-tour-asia-reveals-first-four-stops-of-2027/',
    about: { en: 'Professional pickleball on the tour’s first visit to the Philippines.', vi: 'Pickleball chuyên nghiệp, lần đầu giải đấu đến Philippines.' },
  },
  {
    id: 'hyrox-shanghai-2027', start: '2027-02-26', end: '2027-02-28', name: 'HYROX Shanghai',
    place: 'Shanghai', country: { en: 'China', vi: 'Trung Quốc' }, inVietnam: false, kind: 'hyrox', confirmed: false,
    about: HYROX_ABOUT,
  },
  {
    id: 'hyrox-hanoi-2027', start: '2027-03-06', end: '2027-03-07', name: 'HYROX Hanoi',
    place: 'Vietnam Exposition Center, Hà Nội', country: VN, inVietnam: true, city: 'ha-noi', kind: 'hyrox', confirmed: false,
    about: { en: 'Two days of racing in the capital. Run eight times, and finish a workout station after each run.', vi: 'Hai ngày thi đấu tại thủ đô: tám chặng chạy, sau mỗi chặng là một trạm bài tập.' },
  },
  {
    id: 'hyrox-taipei-2027', start: '2027-03-12', end: '2027-03-14', name: 'HYROX Taipei',
    place: 'Nangang Exhibition Center, Taipei', country: { en: 'Taiwan', vi: 'Đài Loan' }, inVietnam: false, kind: 'hyrox', confirmed: false, url: 'https://hyrox.com/event/hyrox-taipei/',
    about: { en: 'Three days of racing, with solo, doubles and relay divisions.', vi: 'Ba ngày thi đấu với các nội dung cá nhân, đôi và tiếp sức.' },
  },
  {
    id: 'ppa-penang-2027', start: '2027-03-16', end: '2027-03-20', name: 'PPA Asia Penang Open',
    place: 'Penang', country: { en: 'Malaysia', vi: 'Malaysia' }, inVietnam: false, kind: 'pickleball', confirmed: false, url: 'https://www.ppatour-asia.com/ppa-tour-asia-reveals-first-four-stops-of-2027/',
    about: { en: 'Professional pickleball comes to the north of Malaysia.', vi: 'Pickleball chuyên nghiệp đến miền bắc Malaysia.' },
  },
  {
    id: 'da-nang-marathon-2027', start: '2027-03-21', end: '2027-03-21', name: 'Da Nang International Marathon', short: 'Da Nang Marathon',
    place: 'Đà Nẵng', country: VN, inVietnam: true, city: 'da-nang', kind: 'running', confirmed: false,
    about: { en: 'A road race in the coastal city, with 10 km, half and full marathon distances.', vi: 'Giải chạy tại thành phố biển với cự ly 10 km, bán marathon và marathon.' },
  },
  {
    id: 'ppa-hcmc-2027', start: '2027-03-31', end: '2027-04-04', name: 'PPA Asia Ho Chi Minh City Open',
    place: 'TP.HCM', country: VN, inVietnam: true, city: 'ho-chi-minh', kind: 'pickleball', confirmed: false, url: 'https://www.ppatour-asia.com/tournament/2027/ho-chi-minh-city-open-2027/',
    about: { en: 'Asia’s professional pickleball tour returns to Việt Nam for the fifth time.', vi: 'Giải pickleball chuyên nghiệp hàng đầu châu Á trở lại Việt Nam lần thứ năm.' },
  },
  {
    id: 'bali-spirit-2027', start: '2027-04-22', end: '2027-04-25', name: 'Bali Spirit Festival',
    place: 'Ubud, Bali', country: { en: 'Indonesia', vi: 'Indonesia' }, inVietnam: false, kind: 'wellness', confirmed: false, url: 'https://www.balispiritfestival.com/',
    about: { en: 'A free community day and opening party, then three days of yoga, dance, healing and live music.', vi: 'Một ngày cộng đồng và tiệc khai mạc miễn phí, rồi ba ngày yoga, nhảy, chữa lành và nhạc sống.' },
  },
  {
    id: 'ironman-da-nang-2027', start: '2027-05-09', end: '2027-05-09', name: 'IRONMAN 70.3 Da Nang', short: 'IRONMAN 70.3',
    place: 'Đà Nẵng', country: VN, inVietnam: true, city: 'da-nang', kind: 'triathlon', confirmed: false,
    about: { en: 'A 1.9 km swim, 90 km ride and 21.1 km run along the coast.', vi: 'Bơi 1,9 km, đạp xe 90 km và chạy 21,1 km dọc bờ biển.' },
  },
  {
    id: 'hyrox-singapore-2027', start: '2027-05-14', end: '2027-05-16', name: 'HYROX Singapore',
    place: 'National Stadium', country: { en: 'Singapore', vi: 'Singapore' }, inVietnam: false, kind: 'hyrox', confirmed: false,
    about: HYROX_ABOUT,
  },
  {
    id: 'hyrox-worlds-2027', start: '2027-06-10', end: '2027-06-13', name: 'HYROX World Championships',
    country: { en: 'Hong Kong', vi: 'Hồng Kông' }, inVietnam: false, kind: 'hyrox', confirmed: false,
    about: { en: 'The season finale, where qualified racers compete for the world titles.', vi: 'Chặng cuối mùa, nơi các vận động viên đủ chuẩn tranh danh hiệu thế giới.' },
  },
];

export const EVENTS = [...LIST].sort((a, b) => a.start.localeCompare(b.start));
