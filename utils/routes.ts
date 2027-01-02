import { STORIES } from '../data/stories';
import { CITIES } from '../data/cities';

export type Lang = 'vi' | 'en' | 'ko' | 'zh' | 'es' | 'fr';

export const DEFAULT_LANG: Lang = 'vi';

export interface LangInfo {
  code: Lang;
  short: string;
  label: string;
  locale: string;
}

/** Supported languages in toolbar order: Vietnamese primary, English secondary. */
export const LANGS: LangInfo[] = [
  { code: 'vi', short: 'VI', label: 'Tiếng Việt', locale: 'vi_VN' },
  { code: 'en', short: 'EN', label: 'English', locale: 'en_US' },
  { code: 'ko', short: 'KO', label: '한국어', locale: 'ko_KR' },
  { code: 'zh', short: 'ZH', label: '中文', locale: 'zh_CN' },
  { code: 'es', short: 'ES', label: 'Español', locale: 'es_ES' },
  { code: 'fr', short: 'FR', label: 'Français', locale: 'fr_FR' },
];

export const LANG_CODES: Lang[] = LANGS.map((l) => l.code);
const SECONDARY_LANGS: Lang[] = LANG_CODES.filter((c) => c !== DEFAULT_LANG);

/** Text in Vietnamese and English, with optional translations for other languages. */
export type Text = { vi: string; en: string } & Partial<Record<Exclude<Lang, 'vi' | 'en'>, string>>;

/** Picks the best available string for a language, falling back to English then Vietnamese. */
export function pickText(text: Text, lang: Lang): string {
  return text[lang] || text.en || text.vi;
}

export type SportId = 'running' | 'trail' | 'pilates-yoga' | 'hybrid-hyrox' | 'pickleball';
export const SPORT_IDS: SportId[] = ['running', 'trail', 'pilates-yoga', 'hybrid-hyrox', 'pickleball'];

export type Section = 'learn' | 'events' | 'clubs' | 'coaches' | 'stories' | 'cities' | 'add' | 'about';
export type Route =
  | { kind: 'home'; lang: Lang }
  | { kind: Section; lang: Lang }
  | { kind: 'sport'; lang: Lang; id: SportId }
  | { kind: 'story' | 'city'; lang: Lang; id: string }
  | { kind: 'not-found'; lang: Lang };

const VI_SLUGS: Record<Section, string> = {
  learn: 'bat-dau',
  events: 'su-kien',
  clubs: 'cau-lac-bo',
  coaches: 'coach',
  stories: 'bai-viet',
  cities: 'thanh-pho',
  add: 'gui-su-kien',
  about: 'gioi-thieu',
};

const INTL_SLUGS: Record<Section, string> = {
  learn: 'learn',
  events: 'events',
  clubs: 'clubs',
  coaches: 'coaches',
  stories: 'stories',
  cities: 'cities',
  add: 'add-event',
  about: 'about',
};

const SPORT_BASE = { vi: 'bo-mon', intl: 'sports' } as const;
const SPORT_SLUGS: Record<SportId, { vi: string; intl: string }> = {
  running: { vi: 'chay-bo', intl: 'running' },
  trail: { vi: 'trail-marathon', intl: 'trail-marathon' },
  'pilates-yoga': { vi: 'pilates-yoga', intl: 'pilates-yoga' },
  'hybrid-hyrox': { vi: 'hybrid-hyrox', intl: 'hybrid-hyrox' },
  pickleball: { vi: 'pickleball', intl: 'pickleball' },
};

const slugFor = (section: Section, lang: Lang) => (lang === 'vi' ? VI_SLUGS[section] : INTL_SLUGS[section]);
const SECTIONS = Object.keys(VI_SLUGS) as Section[];

export function pathFor(route: Route): string {
  const base = route.lang === DEFAULT_LANG ? '' : `/${route.lang}`;
  if (route.kind === 'home' || route.kind === 'not-found') return base || '/';
  if (route.kind === 'sport') {
    const seg = route.lang === 'vi' ? SPORT_BASE.vi : SPORT_BASE.intl;
    const slug = route.lang === 'vi' ? SPORT_SLUGS[route.id].vi : SPORT_SLUGS[route.id].intl;
    return `${base}/${seg}/${slug}`;
  }
  if (route.kind === 'story') {
    const story = STORIES.find((s) => s.id === route.id);
    const slug = story ? pickText(story.slug, route.lang) : route.id;
    return `${base}/${slugFor('stories', route.lang)}/${slug}`;
  }
  if (route.kind === 'city') return `${base}/${slugFor('cities', route.lang)}/${route.id}`;
  return `${base}/${slugFor(route.kind, route.lang)}`;
}

export function resolveRoute(pathname: string): Route {
  const parts = pathname.split('/').filter(Boolean);
  let lang: Lang = DEFAULT_LANG;
  if (parts[0] === 'vi') {
    lang = 'vi';
    parts.shift();
  } else if (SECONDARY_LANGS.includes(parts[0] as Lang)) {
    lang = parts[0] as Lang;
    parts.shift();
  }

  if (parts.length === 0) return { kind: 'home', lang };

  if ((parts[0] === SPORT_BASE.vi || parts[0] === SPORT_BASE.intl) && parts.length === 2) {
    const sport = SPORT_IDS.find((id) => SPORT_SLUGS[id].vi === parts[1] || SPORT_SLUGS[id].intl === parts[1]);
    if (sport) return { kind: 'sport', lang, id: sport };
  }

  const section = SECTIONS.find((s) => VI_SLUGS[s] === parts[0] || INTL_SLUGS[s] === parts[0]);
  if (section && parts.length === 1) return { kind: section, lang };
  if (section === 'stories' && parts.length === 2) {
    const story = STORIES.find((s) => LANG_CODES.some((code) => s.slug[code] === parts[1]));
    if (story) return { kind: 'story', lang, id: story.id };
  }
  if (section === 'cities' && parts.length === 2) {
    const city = CITIES.find((c) => c.id === parts[1]);
    if (city) return { kind: 'city', lang, id: city.id };
  }
  return { kind: 'not-found', lang };
}

/** Every page, in every language, for the sitemap. */
export function allRoutes(): Route[] {
  return LANG_CODES.flatMap((lang): Route[] => [
    { kind: 'home', lang },
    ...SECTIONS.map((kind): Route => ({ kind, lang })),
    ...SPORT_IDS.map((id): Route => ({ kind: 'sport', lang, id })),
    ...STORIES.map((s): Route => ({ kind: 'story', lang, id: s.id })),
    ...CITIES.map((c): Route => ({ kind: 'city', lang, id: c.id })),
  ]);
}
