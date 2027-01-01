import React, { createContext, useContext, useEffect, useRef, useState } from 'react';
import { COPY } from '../data/copy';
import { DISCIPLINES } from '../data/disciplines';
import { DEFAULT_LANG, LANGS, pathFor, pickText, Route, Text } from '../utils/routes';

interface SiteContext {
  route: Route;
  navigate: (path: string) => void;
}

export const Site = createContext<SiteContext>({ route: { kind: 'home', lang: DEFAULT_LANG }, navigate: () => {} });

/** The current language, and `t` to pick the right text. */
export function useLang() {
  const { lang } = useContext(Site).route;
  return { lang, t: (text: Text) => pickText(text, lang) };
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

function GlobeIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.9">
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3a13 13 0 0 1 0 18M12 3a13 13 0 0 0 0 18" />
    </svg>
  );
}

function ChevronDown({ open }: { open: boolean }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={`h-3.5 w-3.5 shrink-0 transition-transform duration-150 ${open ? 'rotate-180' : ''}`}
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M6 9l6 6 6-6" />
    </svg>
  );
}

export function LanguageSwitch() {
  const { route } = useContext(Site);
  const { lang } = useLang();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const current = LANGS.find((l) => l.code === lang) || LANGS[0];

  useEffect(() => {
    if (!open) return;
    const onPointer = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', onPointer);
    window.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onPointer);
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label={`Language: ${current.label}`}
        onClick={() => setOpen((v) => !v)}
        className="inline-flex min-h-[40px] items-center gap-1.5 whitespace-nowrap rounded-full border-2 border-deep bg-creme px-3.5 text-[13px] font-semibold tracking-wide text-deep shadow-[3px_3px_0_#0F3D4A] transition-transform duration-150 hover:-translate-y-0.5 hover:bg-sun active:translate-y-0.5 motion-reduce:transition-none"
      >
        <GlobeIcon />
        <span>{current.short}</span>
        <ChevronDown open={open} />
      </button>

      {open && (
        <div
          role="menu"
          aria-label="Languages"
          className="absolute right-0 z-50 mt-2.5 w-52 overflow-hidden rounded-2xl border-2 border-deep bg-white py-1.5 text-deep shadow-[6px_6px_0_#0F3D4A]"
        >
          {LANGS.map((item, idx) => {
            const active = item.code === lang;
            return (
              <Go
                key={item.code}
                role="menuitem"
                to={{ ...route, lang: item.code }}
                lang={item.code}
                hrefLang={item.code}
                aria-current={active ? 'true' : undefined}
                onClick={() => setOpen(false)}
                className={`flex items-center justify-between gap-2 px-4 py-2.5 text-[14px] transition-colors ${
                  idx > 0 ? 'border-t border-dashed border-deep/15' : ''
                } ${
                  active
                    ? 'bg-sun font-semibold text-deep'
                    : 'font-medium text-deep/85 hover:bg-mist hover:text-deep'
                }`}
              >
                <span className="flex items-center gap-2.5">
                  <span className="w-6 text-[11px] font-bold tracking-wide text-deep/65">{item.short}</span>
                  <span>{item.label}</span>
                </span>
                {active && (
                  <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0 text-deep" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 13l4 4L19 7" />
                  </svg>
                )}
              </Go>
            );
          })}
        </div>
      )}
    </div>
  );
}

function SportsDropdown({ activeRoute }: { activeRoute: Route }) {
  const { lang, t } = useLang();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const isSectionActive = activeRoute.kind === 'sport';

  useEffect(() => {
    if (!open) return;
    const onPointer = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', onPointer);
    window.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onPointer);
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  return (
    <div ref={ref} className="relative shrink-0">
      <button
        type="button"
        aria-haspopup="menu"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        className={`inline-flex shrink-0 items-center gap-1 whitespace-nowrap py-2 decoration-sun decoration-2 underline-offset-8 transition-colors hover:underline ${
          isSectionActive || open ? 'text-creme underline' : 'text-white/95 hover:text-creme'
        }`}
      >
        <span>{t(COPY.sports)}</span>
        <ChevronDown open={open} />
      </button>

      {open && (
        <div
          role="menu"
          aria-label={t(COPY.sports)}
          className="absolute left-0 z-50 mt-2 w-52 overflow-hidden rounded-2xl border-2 border-deep bg-white py-1.5 text-deep shadow-[6px_6px_0_#0F3D4A]"
        >
          {DISCIPLINES.map((sport, idx) => {
            const on = activeRoute.kind === 'sport' && activeRoute.id === sport.id;
            return (
              <Go
                key={sport.id}
                role="menuitem"
                to={{ kind: 'sport', lang, id: sport.id }}
                aria-current={on ? 'page' : undefined}
                onClick={() => setOpen(false)}
                className={`flex items-center justify-between gap-2 px-4 py-2.5 text-[15px] transition-colors ${
                  idx > 0 ? 'border-t border-dashed border-deep/15' : ''
                } ${
                  on
                    ? 'bg-sun font-semibold text-deep'
                    : 'font-medium text-deep/85 hover:bg-mist hover:text-deep'
                }`}
              >
                <span>{t(sport.label)}</span>
                {on && (
                  <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0 text-deep" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 13l4 4L19 7" />
                  </svg>
                )}
              </Go>
            );
          })}
        </div>
      )}
    </div>
  );
}

function EventsDropdown({ active }: { active: string }) {
  const { lang, t } = useLang();
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const isSectionActive = active === 'events' || active === 'clubs' || active === 'coaches';

  const menuItems = [
    ['events', COPY.events],
    ['clubs', COPY.clubs],
    ['coaches', COPY.coaches],
  ] as const;

  useEffect(() => {
    if (!open) return;
    const onPointer = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', onPointer);
    window.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onPointer);
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);

  return (
    <div ref={ref} className="relative shrink-0">
      <button
        type="button"
        aria-haspopup="menu"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        className={`inline-flex shrink-0 items-center gap-1 whitespace-nowrap py-2 decoration-sun decoration-2 underline-offset-8 transition-colors hover:underline ${
          isSectionActive || open ? 'text-creme underline' : 'text-white/95 hover:text-creme'
        }`}
      >
        <span>{t(COPY.events)}</span>
        <ChevronDown open={open} />
      </button>

      {open && (
        <div
          role="menu"
          aria-label={t(COPY.events)}
          className="absolute right-0 z-50 mt-2 w-48 overflow-hidden rounded-2xl border-2 border-deep bg-white py-1.5 text-deep shadow-[6px_6px_0_#0F3D4A] sm:left-0 sm:right-auto"
        >
          {menuItems.map(([kind, label], idx) => {
            const on = active === kind;
            return (
              <Go
                key={kind}
                role="menuitem"
                to={{ kind, lang }}
                aria-current={on ? 'page' : undefined}
                onClick={() => setOpen(false)}
                className={`flex items-center justify-between gap-2 px-4 py-2.5 text-[15px] transition-colors ${
                  idx > 0 ? 'border-t border-dashed border-deep/15' : ''
                } ${
                  on
                    ? 'bg-sun font-semibold text-deep'
                    : 'font-medium text-deep/85 hover:bg-mist hover:text-deep'
                }`}
              >
                <span>{t(label)}</span>
                {on && (
                  <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0 text-deep" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 13l4 4L19 7" />
                  </svg>
                )}
              </Go>
            );
          })}
        </div>
      )}
    </div>
  );
}

export function Nav() {
  const { route } = useContext(Site);
  const { lang, t } = useLang();
  const items = [
    ['home', COPY.home],
    ['learn', COPY.learn],
    ['stories', COPY.stories],
    ['cities', COPY.cities],
  ] as const;
  const active = route.kind === 'story' ? 'stories' : route.kind === 'city' ? 'cities' : route.kind;
  return (
    <div
      className="relative z-40 flex flex-wrap items-center justify-between gap-x-6 gap-y-2 py-4 text-white"
      style={{ paddingInline: 'clamp(20px, 3.4vw, 46px)' }}
    >
      <Go to={{ kind: 'home', lang }} aria-label="Việt Well" className="block py-1.5 text-creme">
        <Boat className="h-9 w-[68px]" />
      </Go>
      <div className="contents md:flex md:items-center md:gap-x-[clamp(14px,2vw,26px)]">
        <nav aria-label="Menu" className="order-last flex w-full flex-wrap items-center justify-between gap-x-2.5 gap-y-0.5 text-[15px] font-medium sm:gap-x-4 sm:text-base md:order-none md:w-auto md:justify-start md:gap-x-[clamp(14px,2vw,26px)]">
          {items.map(([kind, label]) => (
            <Go
              key={kind}
              to={{ kind, lang }}
              aria-current={active === kind ? 'page' : undefined}
              className={`${kind === 'home' ? 'hidden md:block' : ''} shrink-0 whitespace-nowrap py-2 decoration-sun decoration-2 underline-offset-8 transition-colors hover:underline ${
                active === kind ? 'text-creme underline' : 'text-white/95 hover:text-creme'
              }`}
            >
              {t(label)}
            </Go>
          ))}
          <SportsDropdown activeRoute={route} />
          <EventsDropdown active={active} />
        </nav>
        <LanguageSwitch />
      </div>
    </div>
  );
}

/** Top of the front page: the sea, with the magazine's name in the middle. */
export function Hero() {
  const { t } = useLang();
  return (
    <header className="relative flex flex-col overflow-hidden border-b-2 border-deep bg-sea" style={{ height: 'clamp(500px, 52vw, 740px)' }}>
      <picture>
        <source media="(max-width: 700px)" srcSet="/images/sea-phone.webp" />
        <img src="/images/sea.webp" alt="" fetchPriority="high" className="absolute inset-0 h-full w-full object-cover" />
      </picture>
      <div className="absolute inset-0 bg-[#0C3846]/15" />
      <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-[#0C3846]/55 via-[#0C3846]/20 to-transparent" />
      <Nav />
      <div className="relative flex flex-1 flex-col items-center justify-center px-5 pb-10 text-center">
        <h1
          lang="vi"
          className="m-0 whitespace-nowrap font-semibold text-creme drop-shadow-sm"
          style={{ fontSize: 'clamp(58px, 13.8vw, 210px)', lineHeight: 0.96, letterSpacing: '-0.035em' }}
        >
          Việt Well
        </h1>
        <p
          className="mt-5 max-w-[34ch] font-serif font-medium italic leading-snug text-white drop-shadow-sm md:mt-6"
          style={{ fontSize: 'clamp(22px, 2.8vw, 38px)' }}
        >
          {t(COPY.tagline)}
        </p>
      </div>
    </header>
  );
}

/** Top of every other page. */
export function PageHeader({ children, intro }: { children: React.ReactNode; intro?: string }) {
  return (
    <header className="relative border-b-2 border-deep bg-sea text-creme">
      <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
        <img src="/images/sea.webp" alt="" className="h-full w-full object-cover object-bottom" />
        <div className="absolute inset-0 bg-[#0C3846]/50" />
      </div>
      <Nav />
      <div className="relative mx-auto max-w-[1380px] px-5 pb-12 pt-10 md:px-8 md:pb-16 md:pt-14">
        <h1 className="max-w-[14em] text-balance text-[clamp(48px,6.8vw,96px)] leading-[0.98] tracking-[-0.03em]">{children}</h1>
        {intro && <p className="mt-5 max-w-[40em] text-lg leading-relaxed text-white/95 md:text-xl">{intro}</p>}
      </div>
    </header>
  );
}

export function Footer() {
  const { lang, t } = useLang();
  return (
    <footer className="border-t-2 border-deep bg-deep pb-10 pt-14 text-sand">
      <div className="mx-auto max-w-[1380px] px-5 md:px-8">
        <div className="flex flex-wrap justify-between gap-x-16 gap-y-8">
          <div className="max-w-[540px] flex-[1_1_340px]">
            <p lang="vi" className="font-serif text-[54px] font-medium leading-none tracking-[-0.035em] text-creme">Việt Well</p>
            <p className="mt-5 text-[15px] leading-relaxed text-sand/90">{t(COPY.infoOnly)}</p>
            <p className="mt-3 text-[15px] leading-relaxed text-sand/90">{t(COPY.noTickets)}</p>
            <p className="mt-3 text-[15px] leading-relaxed text-sand/90">{t(COPY.healthNote)}</p>
          </div>
          <nav aria-label="Footer" className="flex flex-wrap content-start gap-3">
            <Go to={{ kind: 'about', lang }} className="inline-flex min-h-[42px] items-center rounded-full border-2 border-sand/40 px-5 text-[14px] font-semibold text-sand transition-colors hover:border-sun hover:bg-sun hover:text-deep">{t(COPY.about)}</Go>
            <Go to={{ kind: 'events', lang }} className="inline-flex min-h-[42px] items-center rounded-full border-2 border-sand/40 px-5 text-[14px] font-semibold text-sand transition-colors hover:border-sun hover:bg-sun hover:text-deep">{t(COPY.events)}</Go>
            <Go to={{ kind: 'add', lang }} className="inline-flex min-h-[42px] items-center rounded-full border-2 border-sun bg-sun px-5 text-[14px] font-semibold text-deep shadow-[3px_3px_0_#2F7280] transition-transform duration-150 hover:-translate-y-0.5 motion-reduce:transition-none">{t(COPY.addEvent)}</Go>
          </nav>
        </div>
        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t-2 border-dashed border-sand/20 pt-6 text-[15px]">
          <p>
            {t(COPY.publishedBy)}{' '}
            <a href="https://theclubhaus.vn" target="_blank" rel="noopener noreferrer" className="font-semibold text-sun underline decoration-2 underline-offset-4 hover:text-white">
              The Clubhaus
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
