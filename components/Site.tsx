import React, { createContext, useContext, useEffect, useRef, useState } from 'react';
import { COPY } from '../data/copy';
import { DISCIPLINES } from '../data/disciplines';
import { DEFAULT_LANG, LANGS, pathFor, pickText, Route, SportId, Text } from '../utils/routes';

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

/** Headline in two parts. */
export function Title({ plain, italic }: { plain: Text; italic: Text }) {
  const { t } = useLang();
  return (
    <>
      {t(plain)} {t(italic)}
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

function Tick() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M5 13l4 4L19 7" />
    </svg>
  );
}

const SPORT_ICONS: Record<SportId, string> = {
  running: 'M40 12a4 4 0 1 1 .1 0M22 26l12-6 8 10 10 2M34 20l-6 16 12 8-2 14M28 36l-6 10H10',
  trail: 'M4 54 24 18l12 20 8-12 16 28ZM18 29l6 5 5-6',
  'pilates-yoga': 'M32 5a5 5 0 1 0 .1 0M32 24v16M32 26 16 38l-6 2M32 26l16 12 6 2M32 40 12 54h40Z',
  'hybrid-hyrox': 'M10 22v20M18 16v32M46 16v32M54 22v20M18 32h28',
  pickleball: 'M14 34a14 14 0 1 1 20 4l-8 2ZM22 42l-8 14M50 42a6 6 0 1 1 .1 0',
};

export function SportIcon({ id, className = '' }: { id: SportId; className?: string }) {
  return (
    <svg viewBox="0 0 64 64" aria-hidden="true" className={className} fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round">
      <path d={SPORT_ICONS[id]} />
    </svg>
  );
}

/** Closes an open menu on a click outside it or on Escape. */
function useDismiss(open: boolean, close: () => void) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    const onPointer = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) close();
    };
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') close(); };
    document.addEventListener('mousedown', onPointer);
    window.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onPointer);
      window.removeEventListener('keydown', onKey);
    };
  }, [open]);
  return ref;
}

interface MenuItem { key: string; label: string; to: Route; on: boolean; lang?: string }

/** A button that opens a short list of links. */
function Dropdown({ label, name, items, active, className, align = 'left' }: { label: React.ReactNode; name: string; items: MenuItem[]; active?: boolean; className: string; align?: 'left' | 'right' }) {
  const [open, setOpen] = useState(false);
  const ref = useDismiss(open, () => setOpen(false));
  return (
    <div ref={ref} className="relative shrink-0">
      <button
        type="button"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label={name}
        onClick={() => setOpen((v) => !v)}
        className={`${className} ${active ? 'bg-aqua' : ''}`}
      >
        {label}
        <ChevronDown open={open} />
      </button>
      {open && (
        <div role="menu" aria-label={name} className={`absolute z-50 mt-3 w-60 rounded-[26px] bg-white p-2 text-deep ring-1 ring-deep/15 ${align === 'right' ? 'right-0' : 'left-0'}`}>
          {items.map((item) => (
            <Go
              key={item.key}
              role="menuitem"
              to={item.to}
              lang={item.lang}
              hrefLang={item.lang}
              aria-current={item.on ? (item.lang ? 'true' : 'page') : undefined}
              onClick={() => setOpen(false)}
              className={`flex min-h-[46px] items-center justify-between gap-2 rounded-full px-4 text-[16px] font-semibold ${item.on ? 'bg-aqua' : 'hover:bg-mist'}`}
            >
              <span>{item.label}</span>
              {item.on && <Tick />}
            </Go>
          ))}
        </div>
      )}
    </div>
  );
}

export function LanguageSwitch() {
  const { route } = useContext(Site);
  const { lang } = useLang();
  const current = LANGS.find((l) => l.code === lang) || LANGS[0];
  return (
    <Dropdown
      name={`Language: ${current.label}`}
      label={<><GlobeIcon /><span>{current.short}</span></>}
      items={LANGS.map((l) => ({ key: l.code, label: l.label, to: { ...route, lang: l.code }, on: l.code === lang, lang: l.code }))}
      align="right"
      className="inline-flex min-h-[46px] items-center gap-1.5 rounded-full bg-mist px-4 text-[15px] font-semibold hover:bg-aqua"
    />
  );
}

export function Nav() {
  const { route } = useContext(Site);
  const { lang, t } = useLang();
  const [open, setOpen] = useState(false);
  const ref = useDismiss(open, () => setOpen(false));
  const active = route.kind === 'story' ? 'stories' : route.kind === 'city' ? 'cities' : route.kind;

  const section = (kind: 'home' | 'learn' | 'stories' | 'cities' | 'events' | 'clubs' | 'coaches', label: Text): MenuItem =>
    ({ key: kind, label: t(label), to: { kind, lang }, on: active === kind });
  const main = [section('home', COPY.home), section('learn', COPY.learn), section('stories', COPY.stories), section('cities', COPY.cities)];
  const eventLinks = [section('events', COPY.events), section('clubs', COPY.clubs), section('coaches', COPY.coaches)];
  const sportLinks: MenuItem[] = DISCIPLINES.map((sport) => ({
    key: sport.id, label: t(sport.label), to: { kind: 'sport', lang, id: sport.id }, on: route.kind === 'sport' && route.id === sport.id,
  }));
  const link = 'inline-flex min-h-[46px] items-center gap-1 whitespace-nowrap rounded-full px-3.5 text-[16px] font-semibold hover:bg-mist xl:px-4';
  const menuLabel = t({ vi: 'Menu', en: 'Menu', ko: '메뉴', zh: '菜单', es: 'Menú', fr: 'Menu' });

  return (
    <div ref={ref} className="relative z-40 mx-auto max-w-[1380px] px-3.5 pt-3.5 md:px-8 md:pt-6">
      <div className="flex items-center justify-between gap-3 rounded-[30px] bg-white py-1.5 pl-5 pr-1.5 md:py-2 md:pl-6 md:pr-2">
        <Go to={{ kind: 'home', lang }} aria-label="Việt Well" className="flex items-center gap-2.5 whitespace-nowrap font-display text-[22px] font-extrabold tracking-[-0.02em] md:text-[26px]">
          <Boat className="h-5 w-[38px] text-[#0A7E93] md:h-6 md:w-[46px]" />
          <span lang="vi">Việt Well</span>
        </Go>
        <div className="flex items-center gap-1.5">
          <nav aria-label={menuLabel} className="hidden items-center lg:flex">
            {main.map((item) => (
              <Go key={item.key} to={item.to} aria-current={item.on ? 'page' : undefined} className={`${link} ${item.on ? 'bg-aqua hover:bg-aqua' : ''}`}>{item.label}</Go>
            ))}
            <Dropdown name={t(COPY.sports)} label={<span>{t(COPY.sports)}</span>} items={sportLinks} active={route.kind === 'sport'} className={link} />
            <Dropdown name={t(COPY.events)} label={<span>{t(COPY.events)}</span>} items={eventLinks} active={eventLinks.some((i) => i.on)} className={link} />
          </nav>
          <LanguageSwitch />
          <button
            type="button"
            aria-expanded={open}
            aria-label={menuLabel}
            onClick={() => setOpen((v) => !v)}
            className="grid h-[46px] w-[46px] place-items-center rounded-full bg-deep text-white lg:hidden"
          >
            <svg viewBox="0 0 24 24" className="h-[22px] w-[22px]" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round">
              <path d={open ? 'M6 6l12 12M18 6L6 18' : 'M5 8h14M5 16h14'} />
            </svg>
          </button>
        </div>
      </div>

      {open && (
        <nav aria-label={menuLabel} className="absolute inset-x-3.5 top-full mt-2 rounded-[30px] bg-white p-4 text-deep ring-1 ring-deep/15 md:inset-x-8 lg:hidden">
          <div className="grid grid-cols-2 gap-1">
            {[...main, ...eventLinks].map((item) => (
              <Go key={item.key} to={item.to} aria-current={item.on ? 'page' : undefined} onClick={() => setOpen(false)} className={`flex min-h-[50px] items-center rounded-full px-4 text-[17px] font-semibold ${item.on ? 'bg-aqua' : ''}`}>{item.label}</Go>
            ))}
          </div>
          <p className="px-4 pb-2 pt-4 text-[15px] font-semibold">{t(COPY.sports)}</p>
          <div className="grid grid-cols-2 gap-2">
            {DISCIPLINES.map((sport, i) => (
              <Go key={sport.id} to={sportLinks[i].to} aria-current={sportLinks[i].on ? 'page' : undefined} onClick={() => setOpen(false)} className={`flex min-h-[56px] items-center gap-2.5 rounded-[22px] px-4 py-2 text-[15px] font-bold leading-tight ${sport.accent}`}>
                <SportIcon id={sport.id} className="h-7 w-7 shrink-0" />
                {t(sport.label)}
              </Go>
            ))}
          </div>
        </nav>
      )}
    </div>
  );
}

const HERO_PHOTOS = [
  { src: '/images/event-wellness.webp', focus: '12% 50%', shape: 'w-[29%] aspect-square rounded-full border-white md:order-4 md:w-[17%]' },
  { src: '/images/event-coastal-marathon.webp', focus: '30% 60%', shape: 'w-[33%] aspect-[3/4] rounded-[120px_120px_22px_22px] md:rounded-[220px_220px_34px_34px] border-run md:order-1 md:w-[21%] md:aspect-[4/5]' },
  { src: '/images/outdoor-class.webp', focus: '45% 20%', shape: 'w-[29%] aspect-square rounded-full border-white md:order-2 md:w-[17%]' },
  { src: '/images/paddleboard-stretch.webp', focus: '60% 40%', shape: 'hidden aspect-[3/4] rounded-full border-sun md:order-3 md:block md:w-[19%]' },
  { src: '/images/paddleboard-meditation.webp', focus: '72% 50%', shape: 'hidden aspect-[4/5] rounded-[120px_120px_22px_22px] md:rounded-[220px_220px_34px_34px] border-leaf md:order-5 md:block md:w-[21%]' },
];

/** Top of the front page: sunrise over the karsts, with people moving along the shore. */
export function Hero() {
  const { lang, t } = useLang();
  return (
    <header className="relative z-30 bg-aqua">
      <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
        <svg viewBox="0 0 1440 860" preserveAspectRatio="xMidYMax slice" className="h-full w-full">
          <circle cx="720" cy="470" r="400" fill="#FFE27A" />
          <circle cx="720" cy="470" r="310" fill="#FFC928" />
          <path d="M0 640C30 560 60 470 110 470S170 600 200 600 230 400 290 400 350 590 390 600 440 520 480 530 540 640 560 660L560 860H0Z" fill="#2BB59B" />
          <path d="M880 660C900 640 940 540 975 540S1030 600 1060 600 1090 380 1160 380 1220 590 1250 595 1290 450 1345 450 1410 560 1440 640V860H880Z" fill="#2BB59B" />
          <path d="M0 690C40 620 80 600 130 610S220 690 260 690H0ZM1180 690C1220 620 1270 590 1330 600S1420 660 1440 690Z" fill="#14806F" />
          <path d="M0 680H1440V860H0Z" fill="#12B5C9" />
          <path d="M0 760Q60 738 120 760T240 760 360 760 480 760 600 760 720 760 840 760 960 760 1080 760 1200 760 1320 760 1440 760V860H0Z" fill="#0A93AB" />
          <g transform="translate(1338 214)"><path d="M0-46 34 0 0 52-34 0Z" fill="#FF4F7B" /><path d="M0-46V52M-34 0H34" stroke="#0F2F3A" strokeWidth="3" /><path d="M0 52C-14 90 22 106 2 150" fill="none" stroke="#0F2F3A" strokeWidth="3" /></g>
          <g transform="translate(132 236) rotate(-16)"><path d="M0-34 26 0 0 40-26 0Z" fill="#FF8A3D" /><path d="M0-34V40M-26 0H26" stroke="#0F2F3A" strokeWidth="3" /><path d="M0 40C-10 70 18 84 0 116" fill="none" stroke="#0F2F3A" strokeWidth="3" /></g>
        </svg>
      </div>
      <Nav />
      <div className="relative mx-auto flex max-w-[1380px] flex-col items-center px-4 pt-9 text-center md:px-8 md:pt-16">
        <h1 className="max-w-[13em] text-balance text-[clamp(44px,7vw,104px)] leading-[1.02] tracking-[-0.035em]">{t(COPY.tagline)}</h1>
        <Go to={{ kind: 'events', lang }} className="btn-fruit mt-7 min-h-[58px] px-7 text-[17px] md:mt-8 md:px-8 md:text-[19px]">
          {t(COPY.seeCalendar)}
          <svg viewBox="0 0 24 24" aria-hidden="true" className="h-[22px] w-[22px] shrink-0" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
        </Go>
        <div className="flex w-full items-end justify-between gap-2 pb-6 pt-12 md:justify-center md:gap-[18px] md:pb-11 md:pt-11">
          {HERO_PHOTOS.map((photo) => (
            <img key={photo.src} src={photo.src} alt="" style={{ objectPosition: photo.focus }} className={`border-[6px] bg-white object-cover md:border-8 ${photo.shape}`} />
          ))}
        </div>
      </div>
    </header>
  );
}

/** Top of every other page. `tone` gives a sport or a city its own colour. */
export function PageHeader({ children, intro, tone, sport }: { children: React.ReactNode; intro?: string; tone?: string; sport?: SportId }) {
  return (
    <header className={`relative z-30 ${tone || 'bg-aqua'}`}>
      <div className="absolute inset-0 overflow-hidden" aria-hidden="true">
        {tone ? (
          <div className="absolute -bottom-[38%] -right-[8%] aspect-square w-[min(620px,72vw)] rounded-full bg-white/35" />
        ) : (
          <svg viewBox="0 0 1440 420" preserveAspectRatio="xMaxYMax slice" className="absolute bottom-0 right-0 h-[140px] w-full md:h-[min(420px,100%)]">
            <circle cx="1130" cy="360" r="230" fill="#FFE27A" /><circle cx="1130" cy="360" r="172" fill="#FFC928" />
            <path d="M940 392C960 340 985 290 1012 290S1050 360 1076 368 1120 392 1130 400ZM1190 400C1206 350 1222 232 1268 232S1318 352 1342 356 1372 300 1400 300 1430 340 1440 360V400Z" fill="#2BB59B" />
            <path d="M0 384Q60 370 120 384T240 384 360 384 480 384 600 384 720 384 840 384 960 384 1080 384 1200 384 1320 384 1440 384V420H0Z" fill="#12B5C9" />
          </svg>
        )}
      </div>
      <Nav />
      <div className={`relative mx-auto max-w-[1380px] px-5 pt-12 md:px-8 md:pb-24 md:pt-20 ${tone ? "pb-16" : "pb-40"}`}>
        {sport && <SportIcon id={sport} className="mb-4 h-16 w-16 md:absolute md:right-20 md:top-1/2 md:mb-0 md:h-48 md:w-48 md:-translate-y-1/2" />}
        <h1 className="max-w-[10em] text-balance text-[clamp(44px,7vw,100px)] leading-[1.02] tracking-[-0.035em]">{children}</h1>
        {intro && <p className="mt-5 max-w-[34em] text-[18px] font-medium leading-relaxed md:text-[20px]">{intro}</p>}
      </div>
    </header>
  );
}

export function Footer() {
  const { lang, t } = useLang();
  const link = 'inline-flex min-h-[48px] items-center rounded-full px-5 text-[16px] font-semibold ring-2 ring-inset ring-white/50 transition-colors hover:bg-white hover:text-deep';
  return (
    <footer className="bg-deep text-white">
      <div className="mx-auto max-w-[1380px] px-5 pb-12 pt-14 md:px-8 md:pt-16">
        <nav aria-label="Footer" className="flex flex-wrap gap-3">
          <Go to={{ kind: 'about', lang }} className={link}>{t(COPY.about)}</Go>
          <Go to={{ kind: 'events', lang }} className={link}>{t(COPY.events)}</Go>
          <Go to={{ kind: 'add', lang }} className="btn-sun text-[16px] hover:bg-white hover:text-deep">{t(COPY.addEvent)}</Go>
        </nav>
        <div className="mt-10 flex flex-wrap items-end justify-between gap-x-12 gap-y-8">
          <p lang="vi" className="font-display text-[clamp(76px,13vw,190px)] font-extrabold leading-[0.95] tracking-[-0.05em] text-sun">Việt Well</p>
          <div className="max-w-[430px] flex-[1_1_320px] space-y-3 text-[16px] leading-relaxed">
            <p>{t(COPY.infoOnly)}</p>
            <p>{t(COPY.noTickets)}</p>
            <p>{t(COPY.healthNote)}</p>
            <p className="pt-1">
              {t(COPY.publishedBy)}{' '}
              <a href="https://theclubhaus.vn" target="_blank" rel="noopener noreferrer" className="font-semibold text-sun underline decoration-2 underline-offset-4 hover:text-white">
                The Clubhaus
              </a>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
