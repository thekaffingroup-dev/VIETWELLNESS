import React, { useEffect, useMemo, useState } from 'react';
import { flushSync } from 'react-dom';
import { Footer, Site } from './components/Site';
import { COPY } from './data/copy';
import Home from './pages/Home';
import { AboutPage, AddEventPage, CitiesPage, CityPage, ClubsPage, CoachesPage, EventsPage, LearnPage, NotFoundPage, SportPage, StoriesPage, StoryPage } from './pages/Pages';
import { pageMeta } from './utils/pageMeta';
import { pickText, resolveRoute, Route } from './utils/routes';

function Page({ route }: { route: Route }) {
  switch (route.kind) {
    case 'home': return <Home />;
    case 'learn': return <LearnPage />;
    case 'sport': return <SportPage id={route.id} />;
    case 'events': return <EventsPage />;
    case 'clubs': return <ClubsPage />;
    case 'coaches': return <CoachesPage />;
    case 'stories': return <StoriesPage />;
    case 'story': return <StoryPage id={route.id} />;
    case 'cities': return <CitiesPage />;
    case 'city': return <CityPage id={route.id} />;
    case 'add': return <AddEventPage />;
    case 'about': return <AboutPage />;
    default: return <NotFoundPage />;
  }
}

export default function App({ initialPath }: { initialPath: string }) {
  const [path, setPath] = useState(initialPath);
  const route = useMemo(() => resolveRoute(path), [path]);

  useEffect(() => {
    const onBack = () => setPath(window.location.pathname);
    window.addEventListener('popstate', onBack);
    return () => window.removeEventListener('popstate', onBack);
  }, []);

  useEffect(() => {
    document.documentElement.lang = route.lang;
    document.title = pageMeta(route).title;
  }, [route]);

  const navigate = (next: string) => {
    const [nextPath, hash] = next.split('#');
    if (next !== window.location.pathname + window.location.hash) window.history.pushState(null, '', next);
    flushSync(() => setPath(nextPath));
    const target = hash && document.getElementById(hash);
    if (target) target.scrollIntoView({ behavior: 'instant' });
    else window.scrollTo({ top: 0, behavior: 'instant' });
  };

  return (
    <Site.Provider value={{ route, navigate }}>
      <a href="#content" className="sr-only z-50 rounded-full bg-white px-5 py-3 focus:not-sr-only focus:absolute focus:left-3 focus:top-3">
        {pickText(COPY.skip, route.lang)}
      </a>
      <Page key={path} route={route} />
      <Footer />
    </Site.Provider>
  );
}
