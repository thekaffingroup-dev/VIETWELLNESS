import { CITIES } from '../data/cities';
import { COPY } from '../data/copy';
import { STORIES } from '../data/stories';
import type { Route, Text } from './routes';

/** Title, description and sharing picture of each page, for Google, Facebook and Zalo. */
export function pageMeta(route: Route): { title: string; description: string; image: string } {
  const t = (text: Text) => text[route.lang];
  const join = (h: { plain: Text; italic: Text }) => `${t(h.plain)} ${t(h.italic)}`;
  const page = (title: string, description: string, image = '/images/share.jpg') => ({ title: `${title} | Việt Well`, description, image });
  switch (route.kind) {
    case 'home': return { title: `Việt Well | ${t(COPY.tagline)}`, description: t(COPY.siteDescription), image: '/images/share.jpg' };
    case 'events': return page(join(COPY.whatsOn), t({ en: 'Running, HYROX, pickleball, yoga and triathlon events in Việt Nam and across Asia, month by month.', vi: 'Lịch chạy bộ, HYROX, pickleball, yoga và ba môn phối hợp tại Việt Nam và khắp châu Á, theo từng tháng.' }));
    case 'stories': return page(t(COPY.stories), t(COPY.siteDescription));
    case 'cities': return page(t(COPY.cities), t(COPY.inTownText));
    case 'add': return page(t(COPY.addEvent), t(COPY.addText));
    case 'about': return page(t(COPY.about), t(COPY.aboutBody[0]));
    case 'story': {
      const story = STORIES.find((s) => s.id === route.id)!;
      return page(join(story.title), t(story.summary), story.image);
    }
    case 'city': {
      const city = CITIES.find((c) => c.id === route.id)!;
      return page(t(city.name), t(city.intro));
    }
    default: return page(join(COPY.notFound), t(COPY.notFoundText));
  }
}
