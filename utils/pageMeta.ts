import { CITIES } from '../data/cities';
import { COPY } from '../data/copy';
import { DISCIPLINES } from '../data/disciplines';
import { STORIES } from '../data/stories';
import { pickText, Route, Text } from './routes';

/** Title, description and sharing picture of each page, for Google, Facebook and Zalo. */
export function pageMeta(route: Route): { title: string; description: string; image: string } {
  const t = (text: Text) => pickText(text, route.lang);
  const join = (h: { plain: Text; italic: Text }) => `${t(h.plain)} ${t(h.italic)}`;
  const page = (title: string, description: string, image = '/images/share.jpg') => ({ title: `${title} | Việt Well`, description, image });
  switch (route.kind) {
    case 'home': return { title: `Việt Well | ${t(COPY.tagline)}`, description: t(COPY.siteDescription), image: '/images/share.jpg' };
    case 'sport': {
      const sport = DISCIPLINES.find((d) => d.id === route.id)!;
      return page(t(sport.label), t(sport.intro), sport.image);
    }
    case 'events':
      return page(
        join(COPY.whatsOn),
        t({
          vi: 'Lịch chạy bộ, HYROX, pickleball, yoga và ba môn phối hợp tại Việt Nam, theo từng tháng.',
          en: 'Running, HYROX, pickleball, yoga and triathlon events in Việt Nam, month by month.',
          ko: '베트남 전역의 러닝, HYROX, 피클볼, 요가, 트라이애슬론 일정을 월별로 확인하세요.',
          zh: '按月查看越南各地的跑步、HYROX、匹克球、瑜伽与铁人三项赛事。',
          es: 'Carreras, HYROX, pickleball, yoga y triatlón en Vietnam, mes a mes.',
          fr: 'Course, HYROX, pickleball, yoga et triathlon au Vietnam, mois par mois.',
        }),
      );
    case 'clubs': return page(t(COPY.clubs), t(COPY.clubsText));
    case 'coaches': return page(t(COPY.coaches), t(COPY.coachesText));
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
