import React, { createContext, useContext } from 'react';
import { COPY } from '../data/copy';
import { pathFor, Route, Text } from '../utils/routes';

interface SiteContext {
  route: Route;
  navigate: (path: string) => void;
}

export const Site = createContext<SiteContext>({ route: { kind: 'home', lang: 'en' }, navigate: () => {} });

/** The current language, and `t` to pick the right text. */
export function useLang() {
  const { lang } = useContext(Site).route;
  return { lang, t: (text: Text) => text[lang] };
}

/** A link inside the site. Opens without reloading the page. */
export function Go({ to, hash, children, ...rest }: { to: Route; hash?: string } & Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, 'href'>) {
  const { navigate } = useContext(Site);
  const href = pathFor(to) + (hash ? `#${hash}` : '');
  return (
    <a
      {...rest}
      href={href}
      onClick={(e) => {
        rest.onClick?.(e);
        if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
        e.preventDefault();
        navigate(href);
      }}
    >
      {children}
    </a>
  );
}

/** Headline whose second part is in italics. */
export function Title({ plain, italic }: { plain: Text; italic: Text }) {
  const { t } = useLang();
  return (
    <>
      {t(plain)} <em>{t(italic)}</em>
    </>
  );
}

export function Boat({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 68 36" aria-hidden="true" className={className} fill="currentColor">
      <path d="M2 13C12 27 22 28 35 28 48 28 57 23 66 6 56 17 47 20 35 20 22 20 12 19 2 13ZM18 19C18 5 43 5 43 19Z" />
    </svg>
  );
}

export function Nav() {
  const { route } = useContext(Site);
  const { lang, t } = useLang();
  const other = lang === 'en' ? 'vi' : 'en';
  const items = [
    ['home', COPY.home],
    ['learn', COPY.learn],
    ['stories', COPY.stories],
    ['cities', COPY.cities],
    ['events', COPY.events],
  ] as const;
  const active = route.kind === 'story' ? 'stories' : route.kind === 'city' ? 'cities' : route.kind;
  return (
    <div className="relative flex flex-wrap items-center justify-between gap-x-8 gap-y-1 py-4 text-white" style={{ paddingInline: 'clamp(20px, 3.4vw, 46px)' }}>
      <Go to={{ kind: 'home', lang }} aria-label="Việt Well" className="block py-1.5 text-creme">
        <Boat className="h-9 w-[68px]" />
      </Go>
      <nav aria-label="Menu" className="flex flex-wrap gap-x-[clamp(16px,2vw,28px)] text-base font-medium">
        {items.map(([kind, label]) => (
          <Go
            key={kind}
            to={{ kind, lang }}
            aria-current={active === kind ? 'page' : undefined}
            className={`py-2.5 underline-offset-8 hover:underline ${active === kind ? 'underline' : ''}`}
          >
            {t(label)}
          </Go>
        ))}
        <Go to={{ ...route, lang: other }} lang={other} className="py-2.5 underline-offset-8 hover:underline">
          {t(COPY.otherLanguage)}
        </Go>
      </nav>
    </div>
  );
}

/** Top of the front page: the sea, with the magazine's name in the middle. */
export function Hero() {
  const { t } = useLang();
  return (
    <header className="relative flex flex-col overflow-hidden bg-sea" style={{ height: 'clamp(640px, 62vw, 880px)' }}>
      <picture>
        <source media="(max-width: 700px)" srcSet="/images/sea-phone.webp" />
        <img src="/images/sea.webp" alt="" fetchPriority="high" className="absolute inset-0 h-full w-full object-cover" />
      </picture>
      <div className="absolute inset-0 bg-[#0C3846]/15" />
      <Nav />
      <h1
        lang="vi"
        className="absolute inset-x-0 m-0 text-center font-semibold text-creme"
        style={{ top: '53.5%', transform: 'translateY(-52%)', fontSize: 'clamp(132px, 18.5vw, 262px)', lineHeight: 0.94, letterSpacing: '-0.035em' }}
      >
        <span className="block">Việt</span> <span className="block">Well</span>
      </h1>
      <p className="absolute inset-x-5 bottom-[clamp(24px,3vw,42px)] text-center font-serif text-[clamp(18px,2vw,27px)] italic leading-snug text-white">{t(COPY.tagline)}</p>
    </header>
  );
}

/** Top of every other page. */
export function PageHeader({ children, intro }: { children: React.ReactNode; intro?: string }) {
  return (
    <header className="relative overflow-hidden bg-sea text-creme">
      <img src="/images/sea.webp" alt="" className="absolute inset-0 h-full w-full object-cover object-bottom" />
      <div className="absolute inset-0 bg-[#0C3846]/45" />
      <Nav />
      <div className="pad relative pb-14 pt-12 md:pb-20 md:pt-20">
        <h1 className="max-w-[14em] text-balance text-[clamp(50px,7vw,104px)] leading-[0.98] tracking-[-0.03em]">{children}</h1>
        {intro && <p className="mt-6 max-w-[34em] text-lg text-white md:text-xl">{intro}</p>}
      </div>
    </header>
  );
}

export function Footer() {
  const { lang, t } = useLang();
  const link = 'py-2.5 underline-offset-4 hover:underline';
  return (
    <footer className="pad bg-deep pb-9 pt-14 text-sand">
      <div className="flex flex-wrap justify-between gap-x-16 gap-y-8">
        <div className="max-w-[540px] flex-[1_1_340px]">
          <p lang="vi" className="font-serif text-[54px] font-medium leading-none tracking-[-0.035em]">Việt Well</p>
          <p className="mt-5 text-[15px]">{t(COPY.infoOnly)}</p>
          <p className="mt-3 text-[15px]">{t(COPY.healthNote)}</p>
        </div>
        <nav aria-label="Footer" className="flex flex-wrap content-start gap-x-7 text-base">
          <Go to={{ kind: 'about', lang }} className={link}>{t(COPY.about)}</Go>
          <Go to={{ kind: 'events', lang }} className={link}>{t(COPY.events)}</Go>
          <Go to={{ kind: 'add', lang }} className={link}>{t(COPY.addEvent)}</Go>
        </nav>
      </div>
      <p className="mt-9 text-[15px]">
        {t(COPY.publishedBy)}{' '}
        <a href="https://theclubhaus.vn" className="underline underline-offset-4">The Clubhaus</a>
      </p>
    </footer>
  );
}
