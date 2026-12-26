import { STORIES } from '../data/stories';
import { CITIES } from '../data/cities';

export type Lang = 'en' | 'vi';
/** Text in both languages. */
export type Text = Record<Lang, string>;

export type Section = 'learn' | 'events' | 'stories' | 'cities' | 'add' | 'about';
export type Route =
  | { kind: 'home'; lang: Lang }
  | { kind: Section; lang: Lang }
  | { kind: 'story' | 'city'; lang: Lang; id: string }
  | { kind: 'not-found'; lang: Lang };

const SLUGS: Record<Section, Text> = {
  learn: { en: 'learn', vi: 'tim-hieu' },
  events: { en: 'events', vi: 'su-kien' },
  stories: { en: 'stories', vi: 'bai-viet' },
  cities: { en: 'cities', vi: 'thanh-pho' },
  add: { en: 'add-event', vi: 'gui-su-kien' },
  about: { en: 'about', vi: 'gioi-thieu' },
};
const SECTIONS = Object.keys(SLUGS) as Section[];

export function pathFor(route: Route): string {
  const base = route.lang === 'vi' ? '/vi' : '';
  if (route.kind === 'home' || route.kind === 'not-found') return base || '/';
  if (route.kind === 'story') {
    const story = STORIES.find((s) => s.id === route.id);
    return `${base}/${SLUGS.stories[route.lang]}/${story ? story.slug[route.lang] : route.id}`;
  }
  if (route.kind === 'city') return `${base}/${SLUGS.cities[route.lang]}/${route.id}`;
  return `${base}/${SLUGS[route.kind][route.lang]}`;
}

export function resolveRoute(pathname: string): Route {
  const parts = pathname.split('/').filter(Boolean);
  const lang: Lang = parts[0] === 'vi' ? 'vi' : 'en';
  if (lang === 'vi') parts.shift();
  if (parts.length === 0) return { kind: 'home', lang };
  const section = SECTIONS.find((s) => SLUGS[s][lang] === parts[0]);
  if (section && parts.length === 1) return { kind: section, lang };
  if (section === 'stories' && parts.length === 2) {
    const story = STORIES.find((s) => s.slug[lang] === parts[1]);
    if (story) return { kind: 'story', lang, id: story.id };
  }
  if (section === 'cities' && parts.length === 2) {
    const city = CITIES.find((c) => c.id === parts[1]);
    if (city) return { kind: 'city', lang, id: city.id };
  }
  return { kind: 'not-found', lang };
}

/** Every page, in both languages, for the sitemap. */
export function allRoutes(): Route[] {
  return (['en', 'vi'] as Lang[]).flatMap((lang): Route[] => [
    { kind: 'home', lang },
    ...SECTIONS.map((kind): Route => ({ kind, lang })),
    ...STORIES.map((s): Route => ({ kind: 'story', lang, id: s.id })),
    ...CITIES.map((c): Route => ({ kind: 'city', lang, id: c.id })),
  ]);
}
