/**
 * Every word on the site, in English and Arabic (one language per page: `/` and `/ar`).
 * Positioning (Abdul, 2026-12-08): Riwaq is not an app or a product. It is a complete, integrated
 * operating system built on IoT (wristbands and gadgets, room sensors, geofencing), employee
 * management and AI, and we are responsible for turning the resort into a 3D digital twin.
 * It is the hotel's first step into digital transformation. No more paperwork.
 * Keep claims in step with the products (docs/screens.md).
 */
export type Lang = "en" | "ar";

export type Pillar = { no: string; kicker: string; title: string; text: string; points: string[]; photo: string };
export type Swap = { from: string; to: string };
export type Step = { title: string; text: string };
export type QA = { q: string; a: string };
export type DeskPage = "board" | "front-desk" | "assign" | "team" | "reports" | "users";
export type Reason = { icon: "spread" | "people" | "heat" | "heritage"; title: string; text: string };

export interface Copy {
  lang: Lang;
  dir: "ltr" | "rtl";
  meta: { title: string; description: string };
  nav: { system: string; twin: string; gulf: string; products: string; brand: string; faq: string; demo: string; switchLabel: string; switchHref: string; switchShort: string };
  hero: { eyebrow: string; line1: string; line2: string; lead: string; cta: string; cta2: string; chips: string[] };
  manifesto: { eyebrow: string; text: string };
  system: { word: string; stretch: [string, string]; lead: string; pillars: Pillar[] };
  twin: { title1: string; title2: string; lead: string; hud: string[]; showcase: string };
  gulf: { title1: string; title2: string; lead: string; reasons: Reason[]; alt: string };
  paper: { word: string; lead: string; rows: Swap[]; fromLabel: string; toLabel: string };
  products: {
    screensNote: string;
    title: string;
    lead: string;
    tabs: { id: string; label: string; title: string; text: string }[];
  };
  desk: {
    eyebrow: string;
    title: string;
    lead: string;
    window: string;
    /** Alt text of each screenshot; {page} is the page name. */
    shotAlt: string;
    pages: { id: DeskPage; app: string; label: string; text: string }[];
  };
  brand: {
    title1: string;
    title2: string;
    lead: string;
    field: string;
    hint: string;
    defaultName: string;
    previewDash: string;
    previewGuest: string;
    previewStaff: string;
    welcome: string;
    room: string;
    whoSigning: string;
    ready: string;
    note: string;
  };
  journey: { title: string; steps: Step[] };
  faq: { title: string; items: QA[] };
  contact: {
    title: string;
    lead: string;
    name: string;
    hotel: string;
    email: string;
    phone: string;
    message: string;
    submit: string;
    notConnected: string;
    errRequired: string;
    errEmail: string;
    privacy: string;
  };
  footer: { tagline: string; fictional: string; rights: string; whiteLabel: string };
  alt: Record<"band" | "dashboard" | "map" | "appRooms" | "appRoom" | "appBand" | "guest" | "guestItems" | "twin", string>;
}

const en: Copy = {
  lang: "en",
  dir: "ltr",
  meta: {
    title: "Riwaq · The operating system for paperless resorts",
    description:
      "Not software. A complete operating system for Gulf resorts: IoT wristbands, room sensors, geofencing, a 3D digital twin of your property, employee management and AI. Your first step into digital transformation. No more paperwork.",
  },
  nav: {
    system: "The system",
    twin: "3D twin",
    gulf: "Why the Gulf",
    products: "Screens",
    brand: "White label",
    faq: "FAQ",
    demo: "Book a demo",
    switchLabel: "اقرأ بالعربية",
    switchHref: "/ar",
    switchShort: "عربي",
  },
  hero: {
    eyebrow: "Not software. A complete system.",
    line1: "Run your resort",
    line2: "without paper.",
    lead: "IoT wristbands, room sensors, geofenced zones, a living 3D twin of your property and AI that runs the shift. We install it, model it, brand it and run it with you.",
    cta: "Book a demo",
    cta2: "See the system",
    chips: ["IoT", "Geofencing", "3D digital twin", "Employee management", "AI"],
  },
  manifesto: {
    eyebrow: "Why Riwaq",
    text: "We don't sell you an app and walk away. We wire your resort. A wristband on every shift, a sensor in every room, a fence around every zone and a 3D twin of every building. Then AI runs the day, your team runs the guests, and paper leaves the building for good.",
  },
  system: {
    word: "The system",
    stretch: ["The sys", "tem"],
    lead: "Five layers, one system, installed and run by us.",
    pillars: [
      {
        no: "01",
        kicker: "IoT & gadgets",
        title: "Hardware that knows the shift",
        text: "Shared wristbands wait at the staff entrance and pair to a person when they sign in. Sensors tell you when a guest is in the room and what left the minibar.",
        points: ["Wristbands paired per shift", "Room presence sensors", "Minibar sensors post to the bill"],
        photo: "/photos/sys-wristband-dock.webp",
      },
      {
        no: "02",
        kicker: "Geofencing",
        title: "Every zone. Every person. Live.",
        text: "Wings, rooms and back-of-house are fenced. The system knows who is where, who is heading to which room, and where help is needed.",
        points: ["Live location by wing and room", "Silent SOS with exact location", "Guest emergency to security only"],
        photo: "/photos/sys-geofence.webp",
      },
      {
        no: "03",
        kicker: "3D digital twin",
        title: "We rebuild your resort in 3D",
        text: "Our team models your buildings, pools and paths. Your Live Board runs on that twin, so status sits on the real place, not on a list.",
        points: ["Modelled from your real site", "Fly to any wing or room", "Rooms light up with live status"],
        photo: "/photos/sys-digital-twin.webp",
      },
      {
        no: "04",
        kicker: "Your team + AI",
        title: "Your team, run by the minute",
        text: "Staff sign in on shared phones with their photo and a PIN. Ai Autopilot shares out the rooms, Ai Vision checks the cleaning from four photos and releases the room, and Ask Ai briefs the manager every morning.",
        points: ["Photo + PIN on shared phones", "Ai Autopilot assignments", "Ai Vision photo inspection", "Ask Ai morning briefing"],
        photo: "/photos/sys-ai-vision.webp",
      },
      {
        no: "05",
        kicker: "Guest experience",
        title: "Guests ask. Rooms answer.",
        text: "A QR in every room opens a page in your brand. Towels, a repair or a taxi go straight to the right person, and paid items land on the bill.",
        points: ["No app for guests", "Straight to the housekeeper", "Extras on the folio"],
        photo: "/photos/sys-guest-qr.webp",
      },
    ],
  },
  twin: {
    title1: "Your resort.",
    title2: "Rebuilt in 3D.",
    lead: "We turn your property into a living 3D twin. Wings, rooms, people and requests move on it in real time.",
    hud: ["Simulated showcase", "97 rooms", "13 on shift", "2 guest requests"],
    showcase: "Showcase property: Marsa Dhahab (fictional)",
  },
  gulf: {
    title1: "Built for",
    title2: "Gulf resorts.",
    lead: "Most hotel software is made for a city tower. Gulf resorts are different: spread across beach and desert, run in the heat by teams from a dozen countries, often in heritage buildings. Riwaq is built for exactly that.",
    reasons: [
      {
        icon: "spread",
        title: "Resorts, not towers",
        text: "Villas, wings and lagoons spread over hectares, where radios and paper lists break down. Geofenced zones and a 3D twin show the whole property on one screen.",
      },
      {
        icon: "people",
        title: "Teams from many countries",
        text: "Housekeepers sign in with a photo and a PIN, and the app is picture-first with one language per screen: English and Hindi today, more set up per hotel.",
      },
      {
        icon: "heat",
        title: "Fewer walks in the heat",
        text: "Ai Autopilot counts the walk between rooms when it shares out the shift, and wristband locations end the search for who is where.",
      },
      {
        icon: "heritage",
        title: "Heritage, handled with care",
        text: "Coral stone, carved wood and wind towers are modelled in the twin. Heritage items are flagged for specialist approval, so staff report and never improvise a treatment.",
      },
    ],
    alt: "A housekeeper with a wristband checks her room list on a phone in an arched coral-stone corridor",
  },
  paper: {
    word: "No more paperwork.",
    lead: "Everything your team used to write, carry, call or chase now happens on its own.",
    fromLabel: "Before",
    toLabel: "With Riwaq",
    rows: [
      { from: "Paper checklists", to: "Ai Vision photo inspection" },
      { from: "Radio calls: where are you?", to: "Wristband location, live" },
      { from: "Whiteboard room lists", to: "Ai Autopilot assignments" },
      { from: "Supervisor inspection rounds", to: "Rooms released automatically" },
      { from: "Request slips and phone calls", to: "Guest QR requests" },
      { from: "Logbooks at shift change", to: "Live history of every room" },
    ],
  },
  products: {
    title: "Three screens. One truth.",
    lead: "Managers, housekeepers and guests each get the screen made for them, all running on the same live system.",
    screensNote: "",
    tabs: [
      {
        id: "dashboard",
        label: "Manager dashboard",
        title: "The whole resort, live",
        text: "Readiness, rooms by wing or on the 3D map, front desk calendar, assignments, team and reports.",
      },
      {
        id: "app",
        label: "Housekeeper app",
        title: "The shift in one hand",
        text: "Wristband pairing, rooms in order, AI photo inspection, guest requests and a silent SOS.",
      },
      {
        id: "guest",
        label: "Guest page",
        title: "Scan, ask, done",
        text: "Housekeeping, something not working, front desk or emergency, in a few taps.",
      },
    ],
  },
  desk: {
    eyebrow: "The manager's desktop",
    title: "One desk runs the whole resort.",
    lead: "Six pages in the sidebar, open on any office computer. Scroll through them.",
    window: "Marsa Dhahab · Operations",
    shotAlt: "The {page} page of the manager dashboard, Marsa Dhahab showcase",
    pages: [
      { id: "board", app: "Live Board", label: "Live Board", text: "Every room's status, live. An Ai morning briefing, the readiness ring, and rooms by wing or on the 3D map." },
      { id: "front-desk", app: "Front Desk", label: "Front Desk", text: "Book, change and check guests in and out on one calendar. Drag a booking onto a room; arrivals, departures and occupancy at a glance." },
      { id: "assign", app: "Assignments", label: "Assignments", text: "Ai Autopilot balances rooms across housekeepers by workload and moves a room when someone falls behind. Drag to change it; lists update on their phones." },
      { id: "team", app: "Team Progress", label: "Team Progress", text: "Each housekeeper's day, live from the wristband: where they are, rooms done, Ai Vision scores and the signals that need you." },
      { id: "reports", app: "Reports", label: "Reports", text: "Ready rooms, clean times, rooms per hour and what guests asked for, against yesterday at the same time. Print or save as PDF." },
      { id: "users", app: "Users", label: "Users", text: "Create accounts for the staff app and the dashboard. New people appear on the staff app sign-in straight away." },
    ],
  },
  brand: {
    title1: "Your name.",
    title2: "On everything.",
    lead: "Riwaq never shows its own name to your team or your guests. Type your hotel's name and see it.",
    field: "Your hotel's name",
    hint: "Try it: the preview updates as you type.",
    defaultName: "Marsa Dhahab",
    previewDash: "Dashboard",
    previewGuest: "Guest page",
    previewStaff: "Staff app",
    welcome: "Welcome",
    room: "Room 105",
    whoSigning: "Who's signing in?",
    ready: "rooms ready",
    note: "Logo, colours, domain and room list are set up for you too.",
  },
  journey: {
    title: "Your first step. We take the rest with you.",
    steps: [
      { title: "Walk-through", text: "We survey the property: wings, rooms, shifts, standards and the paper you use today." },
      { title: "3D twin", text: "Our team models your resort in 3D, from the buildings to the paths between them." },
      { title: "Install", text: "Wristbands, docks, room sensors and geofenced zones go in." },
      { title: "Brand & train", text: "Your name and colours on every screen. Staff learn it in a shift." },
      { title: "Go live", text: "One wing or the whole resort. The paper goes." },
    ],
  },
  faq: {
    title: "Questions resorts ask us",
    items: [
      {
        q: "Is Riwaq an app we install?",
        a: "No. Riwaq is a complete system: wristbands and sensors, geofenced zones, a 3D twin of your property, the dashboard, the staff app and the guest page, with AI on top. We install it, set it up and stay with you.",
      },
      {
        q: "Does it replace our PMS?",
        a: "No. Riwaq runs operations: housekeeping, guest requests, staff and the room board. How it connects to your PMS is scoped with you during the walk-through.",
      },
      {
        q: "Will guests and staff see the Riwaq name?",
        a: "No. It is white label: every screen carries your hotel's name, logo and colours.",
      },
      {
        q: "Who builds the 3D model of our resort?",
        a: "We do. We model your buildings, pools and paths from your site and plans, and keep it updated when you build or renovate.",
      },
      {
        q: "What do housekeepers need?",
        a: "A shared Android phone and a wristband from the dock at the staff entrance. They sign in with their photo and a 4-digit PIN. The app is in English and Hindi today; other languages are set up per hotel.",
      },
      {
        q: "Do we still need inspection rounds?",
        a: "Ai Vision checks every room from four guided photos and releases it when it passes, so supervisors can spend their time on guests and training.",
      },
      {
        q: "How long does it take to go live?",
        a: "It depends on the size of the property. We plan it with you after the walk-through, and many resorts start with one wing before rolling out to the rest.",
      },
      {
        q: "Who supplies and maintains the wristbands and sensors?",
        a: "We do. Wristbands, docks and room sensors are part of the system: we supply, install and maintain them, and replace them when needed.",
      },
      {
        q: "What does the property need?",
        a: "Wi-Fi where your team works and shared Android phones for housekeepers. The walk-through checks coverage and tells you if anything is missing.",
      },
      {
        q: "What about staff location and data?",
        a: "Staff locations are used for operations and safety during the shift. Who sees what, and how long data is kept, is set up with you to match your policies and local rules.",
      },
    ],
  },
  contact: {
    title: "Ready to go paperless?",
    lead: "We'll show you the full system running on our showcase resort, then talk about yours.",
    name: "Your name",
    hotel: "Resort or group",
    email: "Work email",
    phone: "Phone (optional)",
    message: "Rooms, wings, anything we should know (optional)",
    submit: "Request a demo",
    notConnected: "This form isn't connected to an inbox yet, so nothing was sent.",
    errRequired: "Please fill this in.",
    errEmail: "Please enter a valid email address.",
    privacy: "We use your details only to contact you about Riwaq.",
  },
  footer: {
    tagline: "The operating system for paperless resorts.",
    fictional: "Marsa Dhahab is a fictional showcase property.",
    rights: "Riwaq",
    whiteLabel: "Riwaq builds it. Your brand runs it.",
  },
  alt: {
    band: "",
    dashboard: "Live Board: readiness, AI morning briefing and rooms by status",
    map: "3D twin of the showcase resort with the Lagoon Wing selected",
    appRooms: "Housekeeper app: rooms to clean, suggested next room and the room being cleaned",
    appRoom: "Housekeeper app: room 316 with Ai Vision's four guided photos",
    appBand: "Wristband B-24 paired to the housekeeper for this shift",
    guest: "Guest room page: Housekeeping, Something not working, Front desk and Emergency",
    guestItems: "Guest picks towels, pillows and water with plus and minus buttons",
    twin: "Top-down 3D model of the whole showcase resort",
  },
};

const ar: Copy = {
  lang: "ar",
  dir: "rtl",
  meta: {
    title: "رِواق · منظومة تشغيل المنتجعات بلا ورق",
    description:
      "ليس برنامجاً. منظومة تشغيل متكاملة لمنتجعات الخليج: أساور ذكية وحساسات إنترنت الأشياء، سياج جغرافي، نسخة ثلاثية الأبعاد من منتجعك، إدارة الموظفين والذكاء الاصطناعي. أول خطوة في تحوّلك الرقمي، ووداعاً للورق.",
  },
  nav: {
    system: "المنظومة",
    twin: "التوأم الرقمي",
    gulf: "لماذا الخليج",
    products: "الشاشات",
    brand: "بعلامتك",
    faq: "أسئلة",
    demo: "اطلب عرضاً",
    switchLabel: "Read in English",
    switchHref: "/",
    switchShort: "EN",
  },
  hero: {
    eyebrow: "ليس برنامجاً. منظومة متكاملة.",
    line1: "أدِر مـنـتـجـعك",
    line2: "بدون أي أوراق.",
    lead: "أساور ذكية، حساسات في الغرف، مناطق بسياج جغرافي، نسخة ثلاثية الأبعاد حيّة من منتجعك، وذكاء اصطناعي يدير الوردية. نحن نركّبها، ونبنيها، ونضع عليها اسمك، ونشغّلها معك.",
    cta: "اطلب عرضاً",
    cta2: "اكتشف المنظومة",
    chips: ["إنترنت الأشياء", "السياج الجغرافي", "توأم رقمي ثلاثي الأبعاد", "إدارة الموظفين", "ذكاء اصطناعي"],
  },
  manifesto: {
    eyebrow: "لماذا رِواق",
    text: "لا نبيعك تطبيقاً ونمضي. نحن نوصّل منتجعك بالكامل: سوار في كل وردية، وحساس في كل غرفة، وسياج حول كل منطقة، ونسخة ثلاثية الأبعاد من كل مبنى. ثم يدير الذكاء الاصطناعي اليوم، ويتفرّغ فريقك للضيوف، ويغادر الورق المبنى إلى الأبد.",
  },
  system: {
    word: "المنظومة",
    stretch: ["المن", "ظومة"],
    lead: "خمس طبقات، منظومة واحدة، نركّبها ونشغّلها معك.",
    pillars: [
      {
        no: "٠١",
        kicker: "إنترنت الأشياء والأجهزة",
        title: "أجهزة تعرف الوردية",
        text: "أساور مشتركة تنتظر عند مدخل الموظفين وتقترن بصاحبها لحظة تسجيل الدخول. وحساسات تخبرك متى يكون الضيف في غرفته وما الذي خرج من الميني بار.",
        points: ["سوار يقترن مع كل وردية", "حساسات تواجد في الغرف", "حساسات الميني بار تُضاف للفاتورة"],
        photo: "/photos/sys-wristband-dock.webp",
      },
      {
        no: "٠٢",
        kicker: "السياج الجغرافي",
        title: "كل منطقة. كل شخص. لحظياً.",
        text: "الأجنحة والغرف ومناطق الخدمة محاطة بسياج رقمي. المنظومة تعرف من أين، ومن في طريقه إلى أي غرفة، وأين تُحتاج المساعدة.",
        points: ["الموقع لحظياً حسب الجناح والغرفة", "استغاثة صامتة بالموقع الدقيق", "طوارئ الضيوف للأمن فقط"],
        photo: "/photos/sys-geofence.webp",
      },
      {
        no: "٠٣",
        kicker: "التوأم الرقمي",
        title: "نعيد بناء منتجعك ثلاثي الأبعاد",
        text: "فريقنا يبني نموذجاً لمبانيك ومسابحك وممراتك. لوحة التشغيل تعمل على هذا التوأم، فتظهر الحالة على المكان الحقيقي، لا في قائمة.",
        points: ["مبني من موقعك الحقيقي", "انتقل لأي جناح أو غرفة", "الغرف تضيء بحالتها اللحظية"],
        photo: "/photos/sys-digital-twin.webp",
      },
      {
        no: "٠٤",
        kicker: "فريقك والذكاء الاصطناعي",
        title: "فريقك يُدار بالدقيقة",
        text: "يدخل الموظف على هاتف مشترك بصورته ورمز سري. ‏Ai Autopilot يوزّع الغرف، و‏Ai Vision يفحص التنظيف من أربع صور ويسلّم الغرفة، و‏Ask Ai يقدّم للمدير ملخّص كل صباح.",
        points: ["صورة ورمز سري على هواتف مشتركة", "توزيع الغرف بـ Ai Autopilot", "فحص بالصور بـ Ai Vision", "‏Ask Ai وملخّص الصباح"],
        photo: "/photos/sys-ai-vision.webp",
      },
      {
        no: "٠٥",
        kicker: "تجربة الضيف",
        title: "الضيف يطلب. الغرفة تستجيب.",
        text: "رمز QR في كل غرفة يفتح صفحة باسم فندقك. المناشف أو الإصلاح أو التاكسي تصل مباشرة للشخص المناسب، والمدفوع منها يُضاف للفاتورة.",
        points: ["بلا تطبيق للضيف", "مباشرة لعاملة النظافة", "الإضافات على فاتورة الغرفة"],
        photo: "/photos/sys-guest-qr.webp",
      },
    ],
  },
  twin: {
    title1: "منتجعك.",
    title2: "بنسخة ثلاثية الأبعاد.",
    lead: "نحوّل منتجعك إلى توأم رقمي حيّ. الأجنحة والغرف والفريق والطلبات تتحرك عليه لحظة بلحظة.",
    hud: ["عرض توضيحي بالمحاكاة", "٩٧ غرفة", "١٣ في الوردية", "طلبان من الضيوف"],
    showcase: "منتجع العرض: مرسى ذهب (افتراضي)",
  },
  gulf: {
    title1: "صُمّمت",
    title2: "لمنتجعات الخليج.",
    lead: "معظم أنظمة الفنادق مصممة لبرج في وسط المدينة. منتجعات الخليج مختلفة: ممتدة بين الشاطئ والصحراء، تعمل في الحرّ، بفرق من جنسيات كثيرة، وكثيراً في مبانٍ تراثية. رِواق بُني لهذا بالضبط.",
    reasons: [
      {
        icon: "spread",
        title: "منتجعات، لا أبراج",
        text: "فلل وأجنحة وبحيرات على مساحات واسعة، حيث يعجز اللاسلكي والقوائم الورقية. المناطق بسياج جغرافي والتوأم الرقمي يعرضان المنتجع كله على شاشة واحدة.",
      },
      {
        icon: "people",
        title: "فرق من جنسيات كثيرة",
        text: "تدخل عاملة النظافة بصورتها ورمز سري، والتطبيق يعتمد على الصور بلغة واحدة في كل شاشة: الإنجليزية والهندية اليوم، ولغات أخرى لكل فندق.",
      },
      {
        icon: "heat",
        title: "مشي أقل في الحرّ",
        text: "‏Ai Autopilot يحسب المسافة بين الغرف عند توزيع الوردية، ومواقع الأساور تنهي البحث عن مكان كل موظف.",
      },
      {
        icon: "heritage",
        title: "تراث يُعامل بعناية",
        text: "الحجر المرجاني والخشب المنقوش والبراجيل ضمن التوأم الرقمي. والقطع التراثية تُعلَّم بانتظار موافقة المختص، فيبلّغ الفريق ولا يجتهد في المعالجة.",
      },
    ],
    alt: "عاملة نظافة بسوار ذكي تراجع قائمة غرفها على الهاتف في رواق من الحجر المرجاني",
  },
  paper: {
    word: "وداعاً للورق.",
    lead: "كل ما كان فريقك يكتبه أو يحمله أو يتصل به أو يلاحقه، يحدث الآن تلقائياً.",
    fromLabel: "قبل",
    toLabel: "مع رِواق",
    rows: [
      { from: "قوائم تفتيش ورقية", to: "فحص بالصور بـ Ai Vision" },
      { from: "مكالمات لاسلكي: أين أنت؟", to: "موقع السوار لحظياً" },
      { from: "قوائم الغرف على السبّورة", to: "توزيع تلقائي بـ Ai Autopilot" },
      { from: "جولات تفتيش المشرفين", to: "تسليم الغرف تلقائياً" },
      { from: "قصاصات الطلبات والمكالمات", to: "طلبات الضيوف عبر QR" },
      { from: "دفاتر تسليم الوردية", to: "سجل حيّ لكل غرفة" },
    ],
  },
  products: {
    title: "ثلاث شاشات. حقيقة واحدة.",
    lead: "المدير وعاملة النظافة والضيف، لكلٍّ شاشته، وكلها تعمل على المنظومة الحيّة نفسها.",
    screensNote: "الشاشات معروضة بالإنجليزية كما تعمل في فندق العرض التجريبي.",
    tabs: [
      { id: "dashboard", label: "لوحة المدير", title: "المنتجع كله، لحظياً", text: "جاهزية الغرف، الأجنحة أو الخريطة ثلاثية الأبعاد، تقويم الاستقبال، التوزيع، الفريق والتقارير." },
      { id: "app", label: "تطبيق النظافة", title: "الوردية في يد واحدة", text: "اقتران السوار، الغرف بالترتيب، فحص بالصور، طلبات الضيوف واستغاثة صامتة." },
      { id: "guest", label: "صفحة الضيف", title: "امسح، اطلب، انتهى", text: "النظافة، عطل في الغرفة، الاستقبال أو الطوارئ، بلمسات قليلة." },
    ],
  },
  desk: {
    eyebrow: "شاشة المدير على الكمبيوتر",
    title: "مكتب واحد يدير المنتجع كله.",
    lead: "ست صفحات في القائمة الجانبية، تفتح على أي كمبيوتر في المكتب. مرّر لتراها.",
    window: "Marsa Dhahab · Operations",
    shotAlt: "صفحة {page} في لوحة المدير، فندق العرض مرسى ذهب",
    pages: [
      { id: "board", app: "Live Board", label: "لوحة التشغيل", text: "حالة كل غرفة لحظة بلحظة: ملخّص الصباح من Ai، ونسبة الجاهزية، والغرف حسب الجناح أو على الخريطة ثلاثية الأبعاد." },
      { id: "front-desk", app: "Front Desk", label: "الاستقبال", text: "احجز وعدّل وسجّل دخول الضيوف وخروجهم على تقويم واحد. اسحب الحجز إلى غرفة، والوصول والمغادرة والإشغال أمامك." },
      { id: "assign", app: "Assignments", label: "توزيع الغرف", text: "‏Ai Autopilot يوزّع الغرف على عاملات النظافة حسب الحِمل، وينقل غرفة إذا تأخرت إحداهن. اسحب لتغيّر، والقوائم تتحدّث على هواتفهن." },
      { id: "team", app: "Team Progress", label: "تقدّم الفريق", text: "يوم كل عاملة نظافة لحظياً من السوار: أين هي، وكم غرفة أنهت، ودرجات Ai Vision، والتنبيهات التي تحتاجك." },
      { id: "reports", app: "Reports", label: "التقارير", text: "الغرف الجاهزة ومدة التنظيف والغرف في الساعة وطلبات الضيوف، مقارنةً بالأمس في الوقت نفسه. اطبعها أو احفظها PDF." },
      { id: "users", app: "Users", label: "المستخدمون", text: "أنشئ حسابات تطبيق الموظفين ولوحة التشغيل. الموظف الجديد يظهر في شاشة الدخول على التطبيق فوراً." },
    ],
  },
  brand: {
    title1: "اسمك أنت.",
    title2: "على كل شيء.",
    lead: "رِواق لا يُظهر اسمه لفريقك أو ضيوفك أبداً. اكتب اسم فندقك وشاهده.",
    field: "اسم فندقك",
    hint: "جرّب: المعاينة تتغير وأنت تكتب.",
    defaultName: "مرسى ذهب",
    previewDash: "لوحة التشغيل",
    previewGuest: "صفحة الضيف",
    previewStaff: "تطبيق الموظفين",
    welcome: "أهلاً بك",
    room: "غرفة ١٠٥",
    whoSigning: "من يسجّل الدخول؟",
    ready: "غرفة جاهزة",
    note: "الشعار والألوان والنطاق وقائمة الغرف نجهّزها لك أيضاً.",
  },
  journey: {
    title: "أنت تخطو الخطوة الأولى. ونكمل الطريق معك.",
    steps: [
      { title: "جولة ميدانية", text: "ندرس المنتجع: الأجنحة والغرف والورديات والمعايير والورق الذي تستخدمه اليوم." },
      { title: "التوأم الرقمي", text: "فريقنا يبني منتجعك ثلاثي الأبعاد، من المباني حتى الممرات بينها." },
      { title: "التركيب", text: "الأساور ومحطات الشحن وحساسات الغرف ومناطق السياج الجغرافي." },
      { title: "العلامة والتدريب", text: "اسمك وألوانك على كل شاشة. والفريق يتعلّمها في وردية." },
      { title: "الانطلاق", text: "جناح واحد أو المنتجع كله. والورق يغادر." },
    ],
  },
  faq: {
    title: "أسئلة تطرحها المنتجعات علينا",
    items: [
      { q: "هل رِواق تطبيق نثبّته؟", a: "لا. رِواق منظومة متكاملة: أساور وحساسات، مناطق بسياج جغرافي، نسخة ثلاثية الأبعاد من منتجعك، لوحة التشغيل وتطبيق الموظفين وصفحة الضيف، وفوقها الذكاء الاصطناعي. نحن نركّبها ونجهّزها ونبقى معك." },
      { q: "هل يحلّ محل نظام إدارة الفندق (PMS)؟", a: "لا. رِواق يدير التشغيل: النظافة وطلبات الضيوف والموظفين ولوحة الغرف. طريقة ربطه بنظامك نحددها معك في الجولة الميدانية." },
      { q: "هل سيرى الضيوف والموظفون اسم رِواق؟", a: "لا. المنظومة بعلامتك: كل شاشة تحمل اسم فندقك وشعاره وألوانه." },
      { q: "من يبني النموذج ثلاثي الأبعاد لمنتجعنا؟", a: "نحن. نبني مبانيك ومسابحك وممراتك من موقعك ومخططاتك، ونحدّثه عند أي بناء أو تجديد." },
      { q: "ماذا تحتاج عاملة النظافة؟", a: "هاتف أندرويد مشترك وسوار من محطة مدخل الموظفين. تدخل بصورتها ورمز من ٤ أرقام. التطبيق اليوم بالإنجليزية والهندية، ونضيف لغات أخرى لكل فندق." },
      { q: "هل ما زلنا نحتاج جولات التفتيش؟", a: "‏Ai Vision يفحص كل غرفة من أربع صور موجّهة ويسلّمها عند النجاح، فيتفرّغ المشرفون للضيوف والتدريب." },
      { q: "كم يستغرق التشغيل؟", a: "يعتمد على حجم المنتجع. نخطّط له معك بعد الجولة الميدانية، وكثير من المنتجعات تبدأ بجناح واحد ثم تكمل الباقي." },
      { q: "من يوفّر الأساور والحساسات ويصونها؟", a: "نحن. الأساور ومحطات الشحن وحساسات الغرف جزء من المنظومة: نوفّرها ونركّبها ونصونها ونستبدلها عند الحاجة." },
      { q: "ماذا يحتاج المنتجع؟", a: "شبكة Wi-Fi في أماكن عمل الفريق، وهواتف أندرويد مشتركة لعاملات النظافة. الجولة الميدانية تفحص التغطية وتخبرك بما ينقص." },
      { q: "ماذا عن مواقع الموظفين وبياناتهم؟", a: "مواقع الموظفين تُستخدم للتشغيل والسلامة أثناء الوردية. من يرى ماذا، ومدة حفظ البيانات، نضبطها معك بما يوافق سياساتك والأنظمة المحلية." },
    ],
  },
  contact: {
    title: "جاهز لتودّع الورق؟",
    lead: "نعرض لك المنظومة كاملة تعمل على منتجع العرض، ثم نتحدث عن منتجعك.",
    name: "اسمك",
    hotel: "المنتجع أو المجموعة",
    email: "بريد العمل",
    phone: "الهاتف (اختياري)",
    message: "عدد الغرف والأجنحة وأي شيء يهمّنا معرفته (اختياري)",
    submit: "اطلب عرضاً",
    notConnected: "هذا النموذج غير متصل ببريد بعد، لذلك لم يُرسل شيء.",
    errRequired: "من فضلك املأ هذا الحقل.",
    errEmail: "من فضلك اكتب بريداً إلكترونياً صحيحاً.",
    privacy: "نستخدم بياناتك فقط للتواصل معك بخصوص رِواق.",
  },
  footer: {
    tagline: "منظومة تشغيل المنتجعات بلا ورق.",
    fictional: "مرسى ذهب منتجع عرض افتراضي.",
    rights: "رِواق",
    whiteLabel: "رِواق يبنيها. وعلامتك تشغّلها.",
  },
  alt: {
    band: "",
    dashboard: "لوحة التشغيل: الجاهزية وملخّص الصباح والغرف حسب الحالة",
    map: "التوأم الرقمي لمنتجع العرض مع جناح البحيرة محدداً",
    appRooms: "تطبيق النظافة: الغرف المطلوبة والغرفة المقترحة التالية",
    appRoom: "تطبيق النظافة: غرفة ٣١٦ مع صور Ai Vision الأربع",
    appBand: "السوار B-24 مقترن بعاملة النظافة لهذه الوردية",
    guest: "صفحة الضيف: النظافة، عطل، الاستقبال والطوارئ",
    guestItems: "الضيف يختار المناشف والوسائد والماء",
    twin: "النموذج ثلاثي الأبعاد لمنتجع العرض كاملاً من الأعلى",
  },
};

export const COPY: Record<Lang, Copy> = { en, ar };
