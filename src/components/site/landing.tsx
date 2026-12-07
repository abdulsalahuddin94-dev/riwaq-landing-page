import { useState, type FormEvent } from "react";
import {
  ArrowRight,
  BedDouble,
  BellRing,
  Bot,
  Building2,
  CalendarRange,
  Camera,
  Check,
  ClipboardCheck,
  Globe,
  Map as MapIcon,
  MessageSquareText,
  Palette,
  QrCode,
  Receipt,
  ShieldAlert,
  Smartphone,
  Sparkles,
  Users,
  Watch,
} from "lucide-react";
import { toast } from "sonner";

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardTitle } from "@/components/ui/card";
import { TextAreaField, TextField } from "./fields";
import { BrowserShot, PhoneShot } from "./screens";
import { FeatureList, Section, SectionHead } from "./section";

/** Where "Book a demo" requests go. Empty = the form is not connected to an inbox yet. */
const CONTACT_EMAIL = "";

const NAV = [
  { href: "#products", label: "Products" },
  { href: "#ai", label: "AI" },
  { href: "#guest", label: "Guest requests" },
  { href: "#white-label", label: "Your brand" },
  { href: "#faq", label: "FAQ" },
];

export function Landing() {
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only">
        Skip to content
      </a>
      <Header />
      <main id="main">
        <Hero />
        <Products />
        <LiveBoard />
        <Ai />
        <FrontDesk />
        <GuestFlow />
        <Safety />
        <TeamReports />
        <WhiteLabel />
        <Rollout />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

function Header() {
  return (
    <header className="site-header">
      <div className="site-container site-header-inner">
        <a className="brand" href="#top" aria-label="Riwaq home">
          <img src="/riwaq-mark.svg" alt="" width={28} height={32} />
          <span className="brand-word">Riwaq</span>
          <span className="brand-ar" lang="ar">
            رِواق
          </span>
        </a>
        <nav className="site-nav" aria-label="Main">
          {NAV.map((n) => (
            <a key={n.href} href={n.href}>
              {n.label}
            </a>
          ))}
        </nav>
        <Button asChild className="btn-pill">
          <a href="#contact">Book a demo</a>
        </Button>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero" id="top">
      <div className="site-container hero-grid">
        <div className="hero-copy">
          <span className="eyebrow">Hotel operations, under your hotel's name</span>
          <h1 className="display">Every room ready. Every request answered.</h1>
          <p className="lead">
            Riwaq runs housekeeping, guest requests and the front desk board for hotels and resorts in the Gulf. A live
            dashboard for managers, a phone app for housekeepers, an in-room page for guests, and AI that assigns rooms
            and checks the cleaning from photos.
          </p>
          <div className="hero-actions">
            <Button asChild size="lg" className="btn-pill">
              <a href="#contact">
                Book a demo <ArrowRight />
              </a>
            </Button>
            <Button asChild size="lg" variant="outline" className="btn-pill bg-transparent text-white hover:bg-white/10 hover:text-white">
              <a href="#products">See the products</a>
            </Button>
          </div>
          <ul className="hero-points">
            <li>
              <Check /> White label: your logo, your colours
            </li>
            <li>
              <Check /> Dashboard, staff app and guest page
            </li>
            <li>
              <Check /> Staff app in English and Hindi
            </li>
          </ul>
        </div>
        <div className="hero-stage">
          <BrowserShot
            eager
            src="/screens/dashboard-live-board.webp"
            alt="Live Board: readiness gauge, AI morning briefing and rooms by status for the whole hotel"
          />
          <img
            className="hero-phone"
            src="/screens/app-rooms.webp"
            alt="Housekeeper app: rooms to clean today with the AI's suggested next room"
            width={755}
            height={1600}
          />
        </div>
      </div>
    </section>
  );
}

function Products() {
  const items = [
    {
      img: "/screens/dashboard-front-desk.webp",
      phone: false,
      icon: <Building2 />,
      title: "Manager & front desk dashboard",
      text: "One live picture of the hotel: which rooms are ready, who is cleaning what, which guests are waiting, and what the AI changed today.",
    },
    {
      img: "/screens/app-room-ai-inspection.webp",
      phone: true,
      icon: <Smartphone />,
      title: "Housekeeper phone app",
      text: "Sign in with a face and a PIN, see your rooms in order, photograph the room and let AI check it. Built for shared Android phones.",
    },
    {
      img: "/screens/guest-room-page.webp",
      phone: true,
      icon: <QrCode />,
      title: "Guest room page",
      text: "Guests scan the QR in the room and ask for towels, a repair or a taxi. No app to install, no call to reception.",
    },
  ];
  return (
    <Section id="products">
      <SectionHead
        center
        eyebrow="Three products, one system"
        title="Everyone in the hotel sees the same truth"
        lead="Managers, front office, housekeepers and guests each get the screen made for them. When a guest asks for towels, the housekeeper's phone, the front desk and the manager's board all know within seconds."
      />
      <div className="trio">
        {items.map((it) => (
          <Card key={it.title} padding="none" className="reveal overflow-hidden">
            <div className="trio-media">
              <img className={it.phone ? "phone-crop" : undefined} src={it.img} alt="" loading="lazy" />
            </div>
            <CardContent>
              <span className="feature-icon" aria-hidden="true">
                {it.icon}
              </span>
              <CardTitle>{it.title}</CardTitle>
              <CardDescription>{it.text}</CardDescription>
            </CardContent>
          </Card>
        ))}
      </div>
    </Section>
  );
}

function LiveBoard() {
  return (
    <Section id="live-board" tone="tint">
      <div className="split">
        <div className="split-copy reveal">
          <span className="eyebrow">Live Board</span>
          <h2 className="h1">Your whole resort, live, in 3D</h2>
          <p className="lead">
            Open the Live Board and see every room by wing, or fly over a 3D model of your property. Pick a wing and its
            rooms light up with their status and who has them.
          </p>
          <FeatureList
            items={[
              {
                icon: <MapIcon />,
                title: "3D map of your property",
                text: "We model your buildings, pools and paths. Wings, rooms and status sit on the real layout.",
              },
              {
                icon: <BedDouble />,
                title: "Four status lines, never mixed",
                text: "Housekeeping, occupancy, maintenance and availability are separate, so a clean room with a broken AC never shows as ready.",
              },
              {
                icon: <MessageSquareText />,
                title: "Morning briefing by Ai",
                text: "Arrivals, VIPs, rooms at risk, staff on shift and the weather, written for the manager before the day starts.",
              },
            ]}
          />
        </div>
        <BrowserShot
          className="reveal"
          src="/screens/dashboard-3d-map-wing.webp"
          alt="3D map of the resort with the Lagoon Wing selected and its rooms listed by status"
        />
      </div>
    </Section>
  );
}

function Ai() {
  const cards = [
    {
      name: "Ai Autopilot",
      icon: <Bot />,
      img: "/screens/dashboard-assignments.webp",
      title: "Rooms assign themselves",
      text: "Every morning Ai Autopilot shares the rooms out by workload and priority. When someone falls behind, it moves a room to a teammate who is ahead, once per shift, and the manager can undo any move.",
    },
    {
      name: "Ai Vision",
      icon: <Camera />,
      img: "/screens/app-room-ai-inspection.webp",
      title: "Photo inspection, no supervisor round",
      text: "The housekeeper takes four guided photos. Ai Vision checks each point, marks anything to redo, and releases the room to the front desk when it passes.",
    },
    {
      name: "Ask Ai",
      icon: <Sparkles />,
      img: "/screens/dashboard-live-board.webp",
      title: "Ask the hotel a question",
      text: "“Which VIP rooms are not ready?” “Who is behind?” Ask Ai answers from live data and writes the morning briefing.",
    },
  ];
  return (
    <Section id="ai" tone="dark">
      <SectionHead
        eyebrow="AI that does the work"
        title="Less checking, more ready rooms"
        lead="Riwaq's AI is not a chat window on the side. It assigns the rooms, inspects the cleaning and briefs the manager, so your team spends the shift on guests."
      />
      <div className="ai-grid">
        {cards.map((c) => (
          <Card key={c.name} tone="dark" className="ai-card reveal">
            <div className="shot-crop">
              <img src={c.img} alt="" loading="lazy" />
            </div>
            <span className="ai-name">
              {c.icon}
              {c.name}
            </span>
            <CardTitle>{c.title}</CardTitle>
            <CardDescription>{c.text}</CardDescription>
          </Card>
        ))}
      </div>
    </Section>
  );
}

function FrontDesk() {
  return (
    <Section id="front-desk">
      <div className="split split-reverse">
        <div className="split-copy reveal">
          <span className="eyebrow">Front Desk</span>
          <h2 className="h1">Book, move and check in on one calendar</h2>
          <p className="lead">
            A booking calendar with every room's live status. Drag to book, drag to move, and see the moment a room
            passes inspection so the waiting guest gets it first.
          </p>
          <FeatureList
            items={[
              {
                icon: <CalendarRange />,
                title: "Room calendar",
                text: "Arrivals, departures, in-house and free rooms per night, grouped by wing.",
              },
              {
                icon: <Users />,
                title: "Guests waiting come first",
                text: "Queue a guest in the lobby and their room jumps to the top of every housekeeper's list.",
              },
              {
                icon: <Receipt />,
                title: "Extras on the bill",
                text: "Paid guest requests and minibar items land on the room's bill for check-out.",
              },
            ]}
          />
        </div>
        <BrowserShot
          className="reveal"
          src="/screens/dashboard-front-desk.webp"
          alt="Front Desk booking calendar with today's arrivals, departures and free rooms"
        />
      </div>
    </Section>
  );
}

function GuestFlow() {
  const steps = [
    { title: "Guest scans the room QR", text: "A page in your hotel's brand opens on their phone. Housekeeping, something not working, front desk or emergency." },
    { title: "Picks items and quantities", text: "Towels, pillows, water, toiletries. Each item shows Included or its price, so there are no surprises." },
    { title: "The housekeeper gets it", text: "Pictures and quantities on her phone, never prices. One tap for On my way, one for Delivered." },
    { title: "Front desk and manager stay in the loop", text: "Paid items post to the room's bill. A request running late alerts the manager." },
  ];
  return (
    <Section id="guest" tone="tint">
      <SectionHead
        center
        eyebrow="Guest requests"
        title="From QR to doorstep, without a phone call"
        lead="Guests ask in a few taps. The request goes straight to the right housekeeper, not to a busy reception line."
      />
      <div className="phones-row phones-row-guest reveal">
        <PhoneShot src="/screens/guest-room-page.webp" alt="Guest room page: Housekeeping, Something not working, Front desk and Emergency" />
        <PhoneShot src="/screens/guest-items.webp" alt="Guest picks bath towels, pillows and water with plus and minus buttons" />
        <PhoneShot src="/screens/app-guest-requests.webp" alt="Housekeeper sees the request with item pictures and an On my way button" />
      </div>
      <ol className="steps">
        {steps.map((s, i) => (
          <li key={s.title}>
            <Card className="reveal">
              <span className="step-no">{i + 1}</span>
              <CardTitle>{s.title}</CardTitle>
              <CardDescription>{s.text}</CardDescription>
            </Card>
          </li>
        ))}
      </ol>
    </Section>
  );
}

function Safety() {
  return (
    <Section id="safety">
      <div className="split">
        <div className="split-copy reveal">
          <span className="eyebrow">Wristbands & safety</span>
          <h2 className="h1">Know where help is, the second it's needed</h2>
          <p className="lead">
            Shared wristbands wait at the staff entrance and pair to a housekeeper when she signs in. They show which room
            she is in, and a held SOS reaches security and the manager with her location.
          </p>
          <FeatureList
            items={[
              {
                icon: <Watch />,
                title: "Paired per shift",
                text: "No names on the band. It pairs on sign-in and frees itself at the end of the shift.",
              },
              {
                icon: <ShieldAlert />,
                title: "Silent SOS",
                text: "Hold for three seconds. Security and the duty manager see who and where on every screen.",
              },
              {
                icon: <BellRing />,
                title: "Guest emergency",
                text: "The guest page has an emergency button that goes to the manager and security only.",
              },
            ]}
          />
        </div>
        <div className="phones-duo reveal">
          <PhoneShot src="/screens/app-wristband-pairing.webp" alt="Wristband B-24 paired to the housekeeper for this shift" />
          <PhoneShot src="/screens/app-me-sos.webp" alt="Housekeeper profile with the SOS button and today's performance" />
        </div>
      </div>
    </Section>
  );
}

function TeamReports() {
  return (
    <Section id="reports" tone="tint">
      <SectionHead
        center
        eyebrow="Team & reports"
        title="See the shift as it happens, and the day when it ends"
        lead="Each housekeeper's rooms, live wristband line and AI score. Four numbers and four charts at the end of the day, ready to print or export."
      />
      <div className="duo">
        <BrowserShot className="reveal" src="/screens/dashboard-team.webp" alt="Team Progress: rooms done, live wristband line and AI score per housekeeper" />
        <BrowserShot className="reveal" src="/screens/dashboard-reports.webp" alt="Reports: ready rooms, rooms cleaned, average clean time and guest requests on time" />
      </div>
    </Section>
  );
}

function WhiteLabel() {
  const points = [
    { icon: <Palette />, title: "Your logo and colours", text: "Sign-in, sidebar, staff app and guest page carry your brand. Riwaq's name is not on any screen your team or guests see." },
    { icon: <Globe />, title: "Your domain for guests", text: "The room QR opens a page on your own web address, with your name at the top." },
    { icon: <MapIcon />, title: "Your property, modelled", text: "Your wings, room types and 3D layout, not a generic template." },
    { icon: <ClipboardCheck />, title: "Your standards", text: "Your checklists, your items and prices, your rules for what is Included and what is Paid." },
  ];
  return (
    <Section id="white-label">
      <div className="split split-reverse">
        <div className="split-copy reveal">
          <span className="eyebrow">White label</span>
          <h2 className="h1">It looks like your hotel built it</h2>
          <p className="lead">
            Riwaq is delivered under your hotel's name. Below is our showcase property, Marsa Dhahab, a fictional resort we
            use to demo the system. Your version wears your brand the same way.
          </p>
          <div className="wl-grid">
            {points.map((p) => (
              <Card key={p.title} variant="inset">
                <span className="feature-icon" aria-hidden="true">
                  {p.icon}
                </span>
                <CardTitle>{p.title}</CardTitle>
                <CardDescription>{p.text}</CardDescription>
              </Card>
            ))}
          </div>
        </div>
        <div className="stack reveal">
          <BrowserShot
            src="/screens/dashboard-room-drawer.webp"
            url="dashboard.marsadhahab.com"
            alt="Showcase hotel Marsa Dhahab: room drawer with readiness, AI photo inspection result and guest likes"
          />
          <div className="brand-swap" aria-label="The same system in different hotel brands">
            <span className="brand-chip">
              <span className="brand-dot brand-dot-orange" /> Marsa Dhahab
            </span>
            <span className="brand-chip">
              <span className="brand-dot brand-dot-teal" /> Your resort
            </span>
            <span className="brand-chip">
              <span className="brand-dot brand-dot-brass" /> Your heritage hotel
            </span>
          </div>
        </div>
      </div>
    </Section>
  );
}

function Rollout() {
  const steps = [
    { title: "Walk-through", text: "We visit, learn your wings, room types, shifts and standards." },
    { title: "Your brand and property", text: "Logo, colours, guest domain, room list and the 3D model of your site." },
    { title: "Team on board", text: "Staff sign in with a photo and a PIN on shared phones. Wristbands go to the staff entrance." },
    { title: "Go live", text: "Start with one wing or the whole property, with our team on site for the first days." },
  ];
  return (
    <Section id="rollout" tone="tint">
      <SectionHead center eyebrow="Getting started" title="From walk-through to go-live" />
      <ol className="steps">
        {steps.map((s, i) => (
          <li key={s.title}>
            <Card className="reveal">
              <span className="step-no">{i + 1}</span>
              <CardTitle>{s.title}</CardTitle>
              <CardDescription>{s.text}</CardDescription>
            </Card>
          </li>
        ))}
      </ol>
    </Section>
  );
}

function Faq() {
  const qa = [
    {
      q: "Does Riwaq replace our PMS?",
      a: "No. Riwaq runs housekeeping, guest requests and the front desk room board. How it connects to your PMS is scoped with you during the walk-through.",
    },
    {
      q: "Will our guests and staff see the Riwaq name?",
      a: "No. Riwaq is white label: the dashboard, the staff app and the guest page carry your hotel's name, logo and colours.",
    },
    {
      q: "What phones do housekeepers need?",
      a: "Shared Android phones work. Staff sign in by tapping their photo and entering a 4-digit PIN, so nobody needs their own account or email.",
    },
    {
      q: "Which languages are supported?",
      a: "The housekeeper app is in English and Hindi, one language per screen, so a multinational team can read it in their own language. Other languages, such as Arabic or Urdu, are set up per hotel.",
    },
    {
      q: "Do we still need supervisors to inspect rooms?",
      a: "Ai Vision checks every room from the housekeeper's guided photos and releases it when it passes, so supervisors can spend their time on guests and training instead of inspection rounds.",
    },
    {
      q: "Can it handle heritage buildings?",
      a: "Yes. Heritage pieces are flagged in the room, and staff are told to report damage, never to treat it, until a specialist approves.",
    },
  ];
  return (
    <Section id="faq">
      <SectionHead center eyebrow="FAQ" title="Questions hotels ask us" />
      <Accordion type="single" collapsible className="faq">
        {qa.map((x) => (
          <AccordionItem key={x.q} value={x.q}>
            <AccordionTrigger className="text-base">{x.q}</AccordionTrigger>
            <AccordionContent className="text-muted-foreground leading-relaxed">{x.a}</AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    </Section>
  );
}

function Contact() {
  const [sent, setSent] = useState(false);
  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    if (CONTACT_EMAIL) {
      const body = ["name", "hotel", "email", "phone", "message"].map((k) => `${k}: ${data.get(k) ?? ""}`).join("\n");
      window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent("Riwaq demo request")}&body=${encodeURIComponent(body)}`;
    } else {
      toast("Thanks. This form isn't connected to an inbox yet, so nothing was sent.");
    }
    setSent(true);
  }
  return (
    <Section id="contact" tone="dark">
      <div className="contact-grid">
        <div className="split-copy reveal">
          <span className="eyebrow">Book a demo</span>
          <h2 className="h1">See Riwaq running on our showcase resort</h2>
          <p className="lead">
            We'll walk you through the dashboard, the housekeeper app and the guest page on our showcase property, then
            talk about your hotel.
          </p>
        </div>
        <Card padding="lg" className="reveal">
          <form className="contact-form" onSubmit={submit}>
            <div className="row">
              <TextField id="name" label="Your name" required autoComplete="name" />
              <TextField id="hotel" label="Hotel or group" required autoComplete="organization" />
            </div>
            <div className="row">
              <TextField id="email" type="email" label="Work email" required autoComplete="email" />
              <TextField id="phone" type="tel" label="Phone (optional)" autoComplete="tel" />
            </div>
            <TextAreaField id="message" label="Rooms, wings, anything we should know (optional)" />
            <Button type="submit" size="lg" className="btn-pill" disabled={sent}>
              {sent ? "Request noted" : "Request a demo"}
            </Button>
          </form>
        </Card>
      </div>
    </Section>
  );
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-container site-footer-inner">
        <span className="brand">
          <img src="/riwaq-mark.svg" alt="" width={22} height={26} />
          <span>Riwaq · hotel operations, white label</span>
        </span>
        <span>Marsa Dhahab is a fictional showcase property.</span>
      </div>
    </footer>
  );
}
