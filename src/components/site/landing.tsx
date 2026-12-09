import { useEffect, useRef, useState, type FormEvent } from "react";
import { Link } from "@tanstack/react-router";
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  BadgeCheck,
  Check,
  History,
  ListChecks,
  QrCode,
  Radio,
  ScanEye,
  X,
  Landmark,
  Languages,
  Map as MapIcon,
  Menu,
  SunMedium,
  Users,
} from "lucide-react";
import { toast } from "sonner";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { cn } from "@/lib/utils";
import { COPY, type Copy, type DeskPage, type Lang, type Reason } from "./copy";
import { TextAreaField, TextField } from "./fields";
import { useInView, useReducedMotion, useScrollVar } from "./motion";
import { Band3D } from "./band-3d";
import { BrowserShot, PhoneShot } from "./screens";

/** Where "Book a demo" requests go. Empty = the form is not connected to an inbox yet. */
const CONTACT_EMAIL = "";

export function Landing({ lang }: { lang: Lang }) {
  const t = COPY[lang];
  useEffect(() => {
    document.documentElement.lang = t.lang;
    document.documentElement.dir = t.dir;
  }, [t]);
  return (
    <div className="site" lang={t.lang} dir={t.dir}>
      <a href="#main" className="skip-link">
        {t.lang === "ar" ? "تخطَّ إلى المحتوى" : "Skip to content"}
      </a>
      <Header t={t} />
      <main id="main">
        <Hero t={t} />
        <Manifesto t={t} />
        <SystemPillars t={t} />
        <Twin t={t} />
        <Gulf t={t} />
        <Paperless t={t} />
        <Products t={t} />
        <Desk t={t} />
        <YourName t={t} />
        <Journey t={t} />
        <Faq t={t} />
        <Contact t={t} />
      </main>
      <Footer t={t} />
    </div>
  );
}

const Forward = ({ t }: { t: Copy }) => (t.dir === "rtl" ? <ArrowLeft /> : <ArrowRight />);
const arDigits = (n: number) => String(n).replace(/\d/g, (d) => "٠١٢٣٤٥٦٧٨٩"[Number(d)] ?? d);

/* ───────────────────────── Header: a floating glass bar; the current section is marked; phones get a menu sheet ───────────────────────── */
function Header({ t }: { t: Copy }) {
  const [scrolled, setScrolled] = useState(false);
  const [current, setCurrent] = useState("");
  const [open, setOpen] = useState(false);
  const links = [
    ["system", t.nav.system],
    ["twin", t.nav.twin],
    ["gulf", t.nav.gulf],
    ["products", t.nav.products],
    ["your-name", t.nav.brand],
    ["faq", t.nav.faq],
  ] as const;
  useEffect(() => {
    let raf = 0;
    const tick = () => {
      raf = 0;
      setScrolled(window.scrollY > 24);
      // The section whose top has passed a third of the screen is the current one.
      const line = window.innerHeight / 3;
      let found = "";
      for (const [id] of links) {
        const el = document.getElementById(id);
        if (
          el &&
          el.getBoundingClientRect().top <= line &&
          el.getBoundingClientRect().bottom > line
        )
          found = id;
      }
      setCurrent(found);
    };
    const on = () => {
      if (!raf) raf = requestAnimationFrame(tick);
    };
    tick();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => {
      window.removeEventListener("scroll", on);
      window.removeEventListener("resize", on);
      if (raf) cancelAnimationFrame(raf);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [t.lang]);
  const home = t.lang === "ar" ? "رِواق، الرئيسية" : "Riwaq home";
  const menu = t.lang === "ar" ? "القائمة" : "Menu";
  return (
    <header className={cn("x-header", scrolled && "is-scrolled")}>
      <div className="x-container">
        <div className="x-header-bar">
          <a className="x-brand" href="#top" aria-label={home}>
            <img src="/riwaq-mark.svg" alt="" width={24} height={30} />
            <span className="x-brand-word">{t.lang === "ar" ? "رِواق" : "Riwaq"}</span>
          </a>
          <nav className="x-nav" aria-label={t.lang === "ar" ? "الرئيسية" : "Main"}>
            {links.map(([id, label]) => (
              <a key={id} href={`#${id}`} aria-current={current === id ? "true" : undefined}>
                {label}
              </a>
            ))}
          </nav>
          <div className="x-header-actions">
            <Button asChild variant="ghost" size="sm" className="btn-pill x-header-lang">
              <Link
                to={t.nav.switchHref}
                aria-label={t.nav.switchLabel}
                hrefLang={t.lang === "ar" ? "en" : "ar"}
              >
                <Languages />
                <span>{t.nav.switchShort}</span>
              </Link>
            </Button>
            <Button asChild size="sm" className="btn-pill x-header-cta">
              <a href="#contact">{t.nav.demo}</a>
            </Button>
            <Sheet open={open} onOpenChange={setOpen}>
              <SheetTrigger asChild>
                <Button
                  variant="ghost"
                  size="sm"
                  className="btn-pill x-menu-button"
                  aria-label={menu}
                >
                  <Menu />
                </Button>
              </SheetTrigger>
              <SheetContent
                side={t.dir === "rtl" ? "left" : "right"}
                className="x-menu"
                dir={t.dir}
              >
                <SheetTitle className="x-menu-title">{menu}</SheetTitle>
                <nav className="x-menu-nav" aria-label={menu}>
                  {links.map(([id, label], i) => (
                    <a
                      key={id}
                      href={`#${id}`}
                      onClick={() => setOpen(false)}
                      aria-current={current === id ? "true" : undefined}
                    >
                      <span className="x-menu-no">
                        {t.lang === "ar" ? arDigits(i + 1) : String(i + 1).padStart(2, "0")}
                      </span>
                      {label}
                    </a>
                  ))}
                </nav>
                <div className="x-menu-foot">
                  <Button asChild size="lg" className="btn-pill">
                    <a href="#contact" onClick={() => setOpen(false)}>
                      {t.nav.demo} <Forward t={t} />
                    </a>
                  </Button>
                  <Button asChild variant="outline" size="lg" className="btn-pill">
                    <Link to={t.nav.switchHref} hrefLang={t.lang === "ar" ? "en" : "ar"}>
                      <Languages /> {t.nav.switchLabel}
                    </Link>
                  </Button>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
}

/* ───────────────────────── Hero: giant type around the spinning wristband ───────────────────────── */
function Hero({ t }: { t: Copy }) {
  const ref = useScrollVar<HTMLElement>({ start: 0, end: 0, rest: 0 });
  const reduce = useReducedMotion();
  return (
    <section className="x-hero" id="top" ref={ref}>
      <div className="x-hero-grid" aria-hidden="true" />
      <div className="x-container x-hero-inner">
        <p className="x-eyebrow x-rise">
          <span className="x-live-dot" />
          {t.hero.eyebrow}
        </p>
        <h1 className="x-hero-title">
          <span className="x-hero-line x-hero-line-1">{t.hero.line1}</span>{" "}
          <span className="x-hero-band">
            <Band3D reduce={reduce} />
          </span>{" "}
          <span className="x-hero-line x-hero-line-2">
            <mark className="x-highlight">{t.hero.line2}</mark>
          </span>
        </h1>
        <div className="x-hero-foot">
          <p className="x-lead x-rise x-rise-2">{t.hero.lead}</p>
          <div className="x-hero-actions x-rise x-rise-3">
            <Button asChild size="lg" className="btn-pill">
              <a href="#contact">
                {t.hero.cta} <Forward t={t} />
              </a>
            </Button>
            <Button asChild size="lg" variant="outline" className="btn-pill">
              <a href="#system">
                {t.hero.cta2} <ArrowDown />
              </a>
            </Button>
          </div>
        </div>
        <ul className="x-chips x-rise x-rise-3">
          {t.hero.chips.map((c) => (
            <li key={c}>{c}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ───────────────────────── Manifesto: words light up as you scroll ───────────────────────── */
function Manifesto({ t }: { t: Copy }) {
  const words = t.manifesto.text.split(" ");
  const [lit, setLit] = useState(words.length);
  const ref = useScrollVar<HTMLElement>({
    start: 0.85,
    end: 0.55,
    onProgress: (p) => setLit(Math.round(p * words.length)),
  });
  return (
    <section className="x-section x-manifesto" ref={ref}>
      <div className="x-container">
        <p className="x-eyebrow">{t.manifesto.eyebrow}</p>
        <p className="x-manifesto-text">
          {words.map((w, i) => (
            <span key={i} className={cn("x-word", i < lit && "is-lit")}>
              {w}{" "}
            </span>
          ))}
        </p>
      </div>
    </section>
  );
}

/* ───────────────────────── The system: giant word + stacked sticky cards ───────────────────────── */
function SystemPillars({ t }: { t: Copy }) {
  const [stretch, setStretch] = useState(1);
  const ref = useScrollVar<HTMLDivElement>({
    start: 1,
    end: 0.6,
    onProgress: (p) => setStretch(p),
  });
  // Kashida stays real text (so every letter keeps its true shape), eased so it grows evenly.
  const word =
    t.lang === "ar"
      ? t.system.stretch[0] + "ـ".repeat(Math.round((1 - Math.pow(1 - stretch, 2)) * 8)) + t.system.stretch[1]
      : t.system.word;
  const total =
    t.lang === "ar"
      ? arDigits(t.system.pillars.length).padStart(2, "٠")
      : String(t.system.pillars.length).padStart(2, "0");
  return (
    <section className="x-section x-system" id="system">
      <div className="x-container">
        <div ref={ref} className="x-giant-wrap">
          <h2 className="x-giant x-giant-stretch" aria-label={t.system.word}>
            <span aria-hidden="true">{word}</span>
          </h2>
          <p className="x-lead">{t.system.lead}</p>
        </div>
        <ol className="x-stack">
          {t.system.pillars.map((p) => (
            <li key={p.no} className="x-stack-item">
              <Card tone="photo" padding="lg" className="x-pillar">
                <img className="x-pillar-photo" src={p.photo} data-photo={p.photo.split("/").pop()?.replace(".webp", "")} alt="" loading="lazy" />
                <div className="x-pillar-body">
                  <div className="x-pillar-top">
                    <span className="x-pillar-no">
                      {p.no} / {total}
                    </span>
                    <span className="x-pillar-kicker">{p.kicker}</span>
                  </div>
                  <h3 className="x-pillar-title">{p.title}</h3>
                  <p className="x-pillar-text">{p.text}</p>
                  <ul className="x-pillar-points">
                    {p.points.map((pt) => (
                      <li key={pt}>
                        <Check aria-hidden="true" />
                        {pt}
                      </li>
                    ))}
                  </ul>
                </div>
              </Card>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* Google Maps–style travel arrow: drawn centred on the origin, pointing along +X,
   so `offset-rotate: auto` can turn it to face wherever the walker is heading. */
const WALKER_ARROW = "M11.5 0 L-9 -8 L-4 0 L-9 8 Z";

/* ───────────────────────── 3D twin: zooming render with live geofences and wristbands ───────────────────────── */
function Twin({ t }: { t: Copy }) {
  const ref = useScrollVar<HTMLElement>({ start: 1, end: 0, rest: 0.5 });
  return (
    <section className="x-twin" id="twin" ref={ref}>
      <div className="x-twin-stage">
        <img
          className="x-twin-img"
          src="/photos/resort-twin.webp"
          alt={t.alt.twin}
          loading="lazy"
        />
        <svg
          className="x-twin-fx"
          viewBox="0 0 2400 1000"
          preserveAspectRatio="xMidYMid slice"
          aria-hidden="true"
        >
          <g className="x-walkers">
            <path className="x-walker x-walker-1" d={WALKER_ARROW} />
            <path className="x-walker x-walker-2" d={WALKER_ARROW} />
            <path className="x-walker x-walker-3" d={WALKER_ARROW} />
          </g>
          <circle className="x-ping" cx="1310" cy="300" r="12" />
          <circle className="x-ping x-ping-2" cx="1100" cy="650" r="12" />
        </svg>
        <div className="x-twin-veil" aria-hidden="true" />
      </div>
      <div className="x-container x-twin-copy">
        <h2 className="x-giant x-giant-light">
          <span>{t.twin.title1}</span> <span className="x-outline">{t.twin.title2}</span>
        </h2>
        <p className="x-lead">{t.twin.lead}</p>
        <ul className="x-hud" aria-label={t.twin.showcase}>
          {t.twin.hud.map((h, i) => (
            <li key={h}>
              {i === 0 ? <span className="x-live-dot" /> : null}
              {h}
            </li>
          ))}
        </ul>
        <p className="x-caption">{t.twin.showcase}</p>
      </div>
    </section>
  );
}

/* ───────────────────────── Built for Gulf resorts: the reasons, with the team photo ───────────────────────── */
const REASON_ICON: Record<Reason["icon"], typeof MapIcon> = {
  spread: MapIcon,
  people: Users,
  heat: SunMedium,
  heritage: Landmark,
};

function Gulf({ t }: { t: Copy }) {
  return (
    <section className="x-section x-gulf" id="gulf">
      <div className="x-container x-gulf-grid">
        <div className="x-gulf-copy">
          <h2 className="x-giant">
            <span>{t.gulf.title1}</span> <mark className="x-highlight">{t.gulf.title2}</mark>
          </h2>
          <p className="x-lead">{t.gulf.lead}</p>
          <Card tone="photo" padding="none" className="x-gulf-photo">
            <img src="/photos/sys-housekeeper.webp" alt={t.gulf.alt} loading="lazy" />
          </Card>
        </div>
        <ol className="x-reasons">
          {t.gulf.reasons.map((r) => {
            const Icon = REASON_ICON[r.icon];
            return (
              <li key={r.title}>
                <Card className="x-reason">
                  <span className="x-reason-icon" aria-hidden="true">
                    <Icon />
                  </span>
                  <h3 className="x-h3">{r.title}</h3>
                  <p>{r.text}</p>
                </Card>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}

/* ───────────────────────── No more paperwork: each paper habit is struck out and replaced ───────────────────────── */
function Paperless({ t }: { t: Copy }) {
  return (
    <section className="x-section x-paper" id="paperless">
      <div className="x-container">
        <h2 className="x-giant">
          <mark className="x-highlight">{t.paper.word}</mark>
        </h2>
        <p className="x-lead x-paper-lead">{t.paper.lead}</p>
      </div>
      <PaperStage t={t} />
    </section>
  );
}

const FLIP_ICONS = [ScanEye, Radio, ListChecks, BadgeCheck, QrCode, History];

/** Six cards: the old habit on the front (faded, ✕); each flips to its Riwaq replacement as it enters view. */
function PaperStage({ t }: { t: Copy }) {
  return (
    <div className="x-container">
      <ul className="x-flips">
        {t.paper.rows.map((r, i) => (
          <FlipCard key={r.from} from={r.from} to={r.to} i={i} t={t} />
        ))}
      </ul>
    </div>
  );
}

function FlipCard({ from, to, i, t }: { from: string; to: string; i: number; t: Copy }) {
  // In-view state lives in React (not classList) so re-renders from hover/tap keep `is-in`.
  const ref = useRef<HTMLLIElement | null>(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || !("IntersectionObserver" in window)) return setSeen(true);
    const io = new IntersectionObserver(
      (es) => {
        if (es.some((e) => e.isIntersecting)) {
          setSeen(true);
          io.disconnect();
        }
      },
      { threshold: 0.55 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  const Icon = FLIP_ICONS[i] ?? Check;
  const [peek, setPeek] = useState(false);
  const [touched, setTouched] = useState(false);
  const timer = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(timer.current), []);
  // Tap (phones): show the old habit for 2 seconds, then flip back on its own.
  const onTap = () => {
    if (window.matchMedia("(hover: hover)").matches) return;
    window.clearTimeout(timer.current);
    setPeek(true);
    setTouched(true);
    timer.current = window.setTimeout(() => setPeek(false), 2000);
  };
  return (
    <li
      className={cn("x-flip", seen && "is-in", peek && "is-peek", touched && "is-touched")}
      ref={ref}
      onClick={onTap}
      onMouseEnter={() => setTouched(true)}
    >
      <div className="x-flip-inner">
        <Card className="x-flip-face x-flip-front" aria-hidden="true">
          <span className="x-flip-label">{t.paper.fromLabel}</span>
          <X className="x-flip-x" />
          <s>{from}</s>
        </Card>
        <Card className="x-flip-face x-flip-back">
          <span className="x-flip-label">{t.paper.toLabel}</span>
          <span className="x-flip-icon" aria-hidden="true"><Icon /></span>
          <strong>{to}</strong>
          <span className="sr-only">{(t.lang === "ar" ? "بدلاً من: " : "Instead of: ") + from}</span>
        </Card>
      </div>
    </li>
  );
}

/* ───────────────────────── Products: the three screens ───────────────────────── */
function Products({ t }: { t: Copy }) {
  const tabs = t.products.tabs;
  const reduce = useReducedMotion();
  const [active, setActive] = useState(tabs[0]!.id);
  // The section is tall; the stage pins under the header and the tab follows the scroll.
  const ref = useScrollVar<HTMLElement>({
    start: 0,
    end: 1,
    rest: 0,
    onProgress: (p) => {
      const i = Math.min(tabs.length - 1, Math.floor(p * tabs.length));
      const id = tabs[i]!.id;
      setActive((cur) => (cur === id ? cur : id));
    },
  });
  const pointer = useRef(false);
  const pick = (id: string) => {
    setActive(id);
    const el = ref.current;
    const byPointer = pointer.current;
    pointer.current = false;
    // Only a click or tap moves the page; arrow keys just switch the panel.
    if (!el || reduce || !byPointer) return;
    const i = tabs.findIndex((tab) => tab.id === id);
    const top = el.getBoundingClientRect().top + window.scrollY;
    const travel = el.offsetHeight - window.innerHeight;
    window.scrollTo({ top: top + travel * ((i + 0.5) / tabs.length), behavior: "smooth" });
  };
  return (
    <section ref={ref} className={cn("x-section x-products", !reduce && "is-pinned")} id="products">
      <div className="x-products-stage">
        <div className="x-container x-products-inner">
          <div className="x-products-top">
            <div className="x-head">
              <h2 className="x-h1">{t.products.title}</h2>
            </div>
            <p className="x-lead x-products-lead">{t.products.lead}</p>
            {t.products.screensNote && <p className="x-products-note">{t.products.screensNote}</p>}
          </div>
          <Tabs value={active} onValueChange={pick} dir={t.dir} className="x-tabs">
            <div className="x-tabs-bar">
              <TabsList className="x-tabs-list" onPointerDown={() => (pointer.current = true)}>
                {tabs.map((tab) => (
                  <TabsTrigger key={tab.id} value={tab.id} className="x-tabs-trigger">
                    {tab.label}
                  </TabsTrigger>
                ))}
              </TabsList>
              {!reduce && <span className="x-tabs-progress" aria-hidden="true" />}
            </div>
            {tabs.map((tab) => (
              <TabsContent key={tab.id} value={tab.id} className="x-tabs-panel">
                <div className="x-tabs-media">
                  {tab.id === "dashboard" ? (
                    <div className="x-duo">
                      <BrowserShot src="/screens/dashboard-live-board.webp" alt={t.alt.dashboard} />
                      <BrowserShot src="/screens/dashboard-3d-map-wing.webp" alt={t.alt.map} />
                    </div>
                  ) : tab.id === "app" ? (
                    <div className="x-phones">
                      <PhoneShot src="/screens/app-wristband-pairing.webp" alt={t.alt.appBand} />
                      <PhoneShot src="/screens/app-rooms.webp" alt={t.alt.appRooms} />
                      <PhoneShot src="/screens/app-room-ai-inspection.webp" alt={t.alt.appRoom} />
                    </div>
                  ) : (
                    <div className="x-phones x-phones-2">
                      <PhoneShot src="/screens/guest-room-page.webp" alt={t.alt.guest} />
                      <PhoneShot src="/screens/guest-items.webp" alt={t.alt.guestItems} />
                    </div>
                  )}
                </div>
                <div className="x-tabs-copy">
                  <h3 className="x-h2">{tab.title}</h3>
                  <p className="x-lead">{tab.text}</p>
                </div>
              </TabsContent>
            ))}
          </Tabs>
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────── The manager's desktop: the section pins and scroll walks the sidebar pages ───────────────────────── */
const DESK_SHOT: Record<DeskPage, string> = {
  board: "/screens/dashboard-live-board.webp",
  "front-desk": "/screens/dashboard-front-desk.webp",
  assign: "/screens/dashboard-assignments.webp",
  team: "/screens/dashboard-team.webp",
  reports: "/screens/dashboard-reports.webp",
  users: "/screens/dashboard-users.webp",
};

function Desk({ t }: { t: Copy }) {
  const pages = t.desk.pages;
  const reduce = useReducedMotion();
  const [active, setActive] = useState(0);
  const ref = useScrollVar<HTMLElement>({
    start: 0,
    end: 1,
    rest: 0,
    onProgress: (p) => {
      const i = Math.min(pages.length - 1, Math.floor(p * pages.length));
      setActive((cur) => (cur === i ? cur : i));
    },
  });
  // A click scrolls to that page's slice of the pinned section (or just switches when motion is reduced).
  const pick = (i: number) => {
    setActive(i);
    const el = ref.current;
    if (!el || reduce) return;
    const top = el.getBoundingClientRect().top + window.scrollY;
    const travel = el.offsetHeight - window.innerHeight;
    window.scrollTo({ top: top + travel * ((i + 0.5) / pages.length), behavior: "smooth" });
  };
  const current = pages[active]!;
  return (
    <section ref={ref} className={cn("x-section x-desk", !reduce && "is-pinned")} id="desktop">
      <div className="x-desk-stage">
        <div className="x-container x-desk-inner">
          <div className="x-desk-copy">
            <p className="x-eyebrow">{t.desk.eyebrow}</p>
            <h2 className="x-h1">{t.desk.title}</h2>
            <p className="x-lead x-desk-lead">{t.desk.lead}</p>
            <ol className="x-desk-list">
              {pages.map((pg, i) => (
                <li key={pg.id}>
                  <button
                    type="button"
                    className="x-desk-item"
                    aria-current={i === active ? "step" : undefined}
                    onClick={() => pick(i)}
                  >
                    <span className="x-desk-no" aria-hidden="true">
                      {t.lang === "ar" ? arDigits(i + 1) : String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="x-desk-name">
                      {pg.label}
                      {pg.label !== pg.app && <small lang="en">{pg.app}</small>}
                    </span>
                    <span className="x-desk-text">{pg.text}</span>
                  </button>
                </li>
              ))}
            </ol>
          </div>
          <div className="x-desk-media">
            <Card tone="media" padding="none" className="x-desk-window">
              <div className="x-desk-bar" aria-hidden="true">
                <i />
                <i />
                <i />
                <span lang="en">{t.desk.window}</span>
              </div>
              <div className="x-desk-screen">
                {pages.map((pg, i) => (
                  <img
                    key={pg.id}
                    className={cn("x-desk-shot", i === active && "is-on")}
                    src={DESK_SHOT[pg.id]}
                    alt={i === active ? t.desk.shotAlt.replace("{page}", pg.label) : ""}
                    aria-hidden={i === active ? undefined : true}
                    loading="lazy"
                    width={2000}
                    height={1250}
                  />
                ))}
              </div>
            </Card>
            <p className="x-desk-caption" aria-live="polite">
              <strong>{current.label}</strong> {current.text}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────── Your name on everything (live preview) ───────────────────────── */
function YourName({ t }: { t: Copy }) {
  const [name, setName] = useState("");
  const shown = name.trim() || t.brand.defaultName;
  const initial = shown.trim().charAt(0).toUpperCase();
  return (
    <section className="x-section x-name" id="your-name">
      <div className="x-container x-name-grid">
        <div className="x-name-copy">
          <h2 className="x-giant">
            <span>{t.brand.title1}</span> <span className="x-outline-dark">{t.brand.title2}</span>
          </h2>
          <p className="x-lead">{t.brand.lead}</p>
          <TextField
            id="hotel-name-preview"
            label={t.brand.field}
            hint={t.brand.hint}
            placeholder={t.brand.defaultName}
            value={name}
            maxLength={28}
            onChange={(e) => setName(e.target.value)}
            autoComplete="organization"
          />
          <p className="x-caption">{t.brand.note}</p>
        </div>
        <div className="x-name-previews" aria-live="polite">
          <Card padding="none" className="x-mock x-mock-dash">
            <div className="x-mock-side">
              <span className="x-mock-logo">{initial}</span>
              <strong>{shown}</strong>
              <i />
              <i />
              <i />
            </div>
            <div className="x-mock-main">
              <span className="x-mock-label">{t.brand.previewDash}</span>
              <strong className="x-mock-big">
                {t.lang === "ar" ? "٤٢" : "42"} <small>{t.brand.ready}</small>
              </strong>
              <span className="x-mock-bar" />
            </div>
          </Card>
          <div className="x-mock-row">
            <Card padding="none" className="x-mock x-mock-guest">
              <span className="x-mock-label">{t.brand.previewGuest}</span>
              <div className="x-mock-guest-head">
                <span className="x-mock-brandline">{shown}</span>
                <small>{t.brand.welcome}</small>
                <strong>{t.brand.room}</strong>
              </div>
            </Card>
            <Card padding="none" className="x-mock x-mock-staff">
              <span className="x-mock-label">{t.brand.previewStaff}</span>
              <span className="x-mock-logo x-mock-logo-lg">{initial}</span>
              <strong>{shown}</strong>
              <small>{t.brand.whoSigning}</small>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────── Digital transformation journey: the line draws as you scroll ───────────────────────── */
function Journey({ t }: { t: Copy }) {
  const ref = useScrollVar<HTMLOListElement>({ start: 0.85, end: 0.6 });
  return (
    <section className="x-section x-journey">
      <div className="x-container">
        <div className="x-head">
          <h2 className="x-h1">{t.journey.title}</h2>
        </div>
        <ol className="x-steps" ref={ref}>
          {t.journey.steps.map((s, i) => (
            <li key={s.title} className="x-step">
              <span className="x-step-no">{t.lang === "ar" ? arDigits(i + 1) : i + 1}</span>
              <h3 className="x-h3">{s.title}</h3>
              <p>{s.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ───────────────────────── FAQ ───────────────────────── */
function Faq({ t }: { t: Copy }) {
  return (
    <section className="x-section x-faq" id="faq">
      <div className="x-container x-faq-grid">
        <div className="x-head">
          <h2 className="x-h1">{t.faq.title}</h2>
        </div>
        <Accordion type="single" collapsible className="x-accordion" dir={t.dir}>
          {t.faq.items.map((x) => (
            <AccordionItem key={x.q} value={x.q}>
              <AccordionTrigger className="x-accordion-trigger">{x.q}</AccordionTrigger>
              <AccordionContent className="x-accordion-content">{x.a}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}

/* ───────────────────────── Contact ───────────────────────── */
function Contact({ t }: { t: Copy }) {
  const [errors, setErrors] = useState<Partial<Record<"name" | "hotel" | "email", string>>>({});
  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const val = (k: string) => String(data.get(k) ?? "").trim();
    const next: Partial<Record<"name" | "hotel" | "email", string>> = {};
    if (!val("name")) next.name = t.contact.errRequired;
    if (!val("hotel")) next.hotel = t.contact.errRequired;
    if (!val("email")) next.email = t.contact.errRequired;
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val("email"))) next.email = t.contact.errEmail;
    setErrors(next);
    const first = (["name", "hotel", "email"] as const).find((k) => next[k]);
    if (first) {
      document.getElementById(first)?.focus();
      return;
    }
    if (CONTACT_EMAIL) {
      const body = ["name", "hotel", "email", "phone", "message"]
        .map((k) => `${k}: ${val(k)}`)
        .join("\n");
      window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent("Riwaq demo request")}&body=${encodeURIComponent(body)}`;
    } else {
      toast(t.contact.notConnected);
    }
  }
  return (
    <section className="x-contact" id="contact">
      <img className="x-contact-photo" src="/photos/majlis-night.webp" alt="" loading="lazy" />
      <div className="x-contact-veil" aria-hidden="true" />
      <div className="x-container x-contact-grid">
        <div className="x-contact-copy">
          <h2 className="x-giant x-giant-light">{t.contact.title}</h2>
          <p className="x-lead">{t.contact.lead}</p>
        </div>
        <Card padding="lg" className="x-contact-card">
          <form className="x-form" onSubmit={submit} noValidate>
            <div className="x-form-row">
              <TextField
                id="name"
                label={t.contact.name}
                required
                autoComplete="name"
                error={errors.name}
              />
              <TextField
                id="hotel"
                label={t.contact.hotel}
                required
                autoComplete="organization"
                error={errors.hotel}
              />
            </div>
            <div className="x-form-row">
              <TextField
                id="email"
                type="email"
                label={t.contact.email}
                required
                autoComplete="email"
                dir="ltr"
                error={errors.email}
              />
              <TextField
                id="phone"
                type="tel"
                label={t.contact.phone}
                autoComplete="tel"
                dir="ltr"
              />
            </div>
            <TextAreaField id="message" label={t.contact.message} />
            <Button type="submit" size="lg" className="btn-pill">
              {t.contact.submit}
            </Button>
            <p className="x-form-privacy">{t.contact.privacy}</p>
          </form>
        </Card>
      </div>
    </section>
  );
}

/* ───────────────────────── Footer: the wordmark, huge ───────────────────────── */
function Footer({ t }: { t: Copy }) {
  return (
    <footer className="x-footer">
      <svg
        className="x-footer-edge"
        viewBox="0 0 1440 40"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path d="M0 40V22l60-10 80 14 90-18 70 12 110-16 80 14 100-12 90 16 70-14 110 12 80-16 100 14 90-10 80 12 100-14 60 10V40Z" />
      </svg>
      <div className="x-container">
        <div className="x-footer-top">
          <p className="x-footer-tagline">{t.footer.tagline}</p>
          <Button asChild variant="ghost" size="sm" className="btn-pill x-footer-switch">
            <Link to={t.nav.switchHref}>
              <Languages /> {t.nav.switchLabel}
            </Link>
          </Button>
        </div>
        <p className="x-footer-word" aria-hidden="true">
          {t.lang === "ar" ? "رِواق" : "RIWAQ"}
        </p>
        <p className="x-footer-whitelabel">{t.footer.whiteLabel}</p>
        <div className="x-footer-bottom">
          <span>
            © {new Date().getFullYear()} {t.footer.rights}
          </span>
          <span>{t.footer.fictional}</span>
        </div>
      </div>
    </footer>
  );
}
