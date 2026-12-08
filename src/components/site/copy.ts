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

export interface Copy {
  lang: Lang;
  dir: "ltr" | "rtl";
  meta: { title: string; description: string };
  nav: { system: string; twin: string; paper: string; products: string; brand: string; faq: string; demo: string; switchLabel: string; switchHref: string; switchShort: string };
  hero: { eyebrow: string; line1: string; line2: string; lead: string; cta: string; cta2: string; chips: string[] };
  marquee: string[];
  manifesto: { eyebrow: string; text: string };
  system: { word: string; stretch: [string, string]; lead: string; pillars: Pillar[] };
  twin: { eyebrow: string; title1: string; title2: string; lead: string; hud: string[]; showcase: string; tags: string[] };
  paper: { word: string; lead: string; rows: Swap[]; fromLabel: string; toLabel: string };
  products: {
    screensNote: string;
    eyebrow: string;
    title: string;
    lead: string;
    tabs: { id: string; label: string; title: string; text: string }[];
  };
  brand: {
    eyebrow: string;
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
  journey: { eyebrow: string; title: string; steps: Step[] };
  faq: { eyebrow: string; title: string; items: QA[] };
  contact: {
    eyebrow: string;
    title: string;
    lead: string;
    name: string;
    hotel: string;
    email: string;
    phone: string;
    message: string;
    submit: string;
    sent: string;
    notConnected: string;
  };
  footer: { tagline: string; fictional: string; rights: string };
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
    paper: "No paper",
    products: "Products",
    brand: "Your name",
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
  marquee: [
    "IoT wristbands",
    "Geofencing",
    "3D digital twin",
    "Ai Vision",
    "Ai Autopilot",
    "Room sensors",
    "Employee management",
    "Guest QR requests",
    "Silent SOS",
    "Zero paperwork",
  ],
  manifesto: {
    eyebrow: "Why Riwaq",
    text: "We don't sell you an app and walk away. We wire your resort. A wristband on every shift, a sensor in every room, a fence around every zone and a 3D twin of every building. Then AI runs the day, your team runs the guests, and paper leaves the building for good.",
  },
  system: {
    word: "The system",
    stretch: ["The sys", "tem"],
    lead: "Six layers, one platform, installed and run by us.",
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
        kicker: "Employee management",
        title: "Your team, run by the minute",
        text: "Staff sign in with their photo and a PIN on shared phones. Every room, every minute and every request is tracked, and nobody waits for a printed list.",
        points: ["Photo + PIN on shared phones", "Live progress per housekeeper", "Personal performance, no league tables"],
        photo: "/photos/sys-housekeeper.webp",
      },
      {
        no: "05",
        kicker: "Artificial intelligence",
        title: "AI that does the checking",
        text: "Ai Autopilot shares out the rooms and rebalances the shift. Ai Vision inspects the cleaning from four photos and releases the room. Ask Ai briefs the manager every morning.",
        points: ["Ai Autopilot assignments", "Ai Vision photo inspection", "Ask Ai and the morning briefing"],
        photo: "/photos/sys-ai-vision.webp",
      },
      {
        no: "06",
        kicker: "Guest experience",
        title: "Guests ask. Rooms answer.",
        text: "A QR in every room opens a page in your brand. Towels, a repair or a taxi go straight to the right person, and paid items land on the bill.",
        points: ["No app for guests", "Straight to the housekeeper", "Extras on the folio"],
        photo: "/photos/sys-guest-qr.webp",
      },
    ],
  },
  twin: {
    eyebrow: "3D digital twin",
    title1: "Your resort.",
    title2: "Rebuilt in 3D.",
    lead: "We turn your property into a living 3D twin. Wings, rooms, people and requests move on it in real time.",
    hud: ["LIVE", "97 rooms", "13 on shift", "2 guest requests"],
    showcase: "Showcase property: Marsa Dhahab (fictional)",
    tags: ["B-24 · Room 316", "B-06 · Lagoon Wing", "Request · Room 105"],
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
    eyebrow: "What your team touches",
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
  brand: {
    eyebrow: "White label",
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
    eyebrow: "Digital transformation",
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
    eyebrow: "FAQ",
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
    ],
  },
  contact: {
    eyebrow: "Book a demo",
    title: "Ready to go paperless?",
    lead: "We'll show you the full system running on our showcase resort, then talk about yours.",
    name: "Your name",
    hotel: "Resort or group",
    email: "Work email",
    phone: "Phone (optional)",
    message: "Rooms, wings, anything we should know (optional)",
    submit: "Request a demo",
    sent: "Request noted",
    notConnected: "Thanks. This form isn't connected to an inbox yet, so nothing was sent.",
  },
  footer: {
    tagline: "The operating system for paperless resorts.",
    fictional: "Marsa Dhahab is a fictional showcase property.",
    rights: "Riwaq",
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
    paper: "بلا ورق",
    products: "الشاشات",
    brand: "باسمك",
    faq: "أسئلة",
    demo: "اطلب عرضاً",
    switchLabel: "Read in English",
    switchHref: "/",
    switchShort: "EN",
  },
  hero: {
    eyebrow: "ليس برنامجاً. منظومة متكاملة.",
    line1: "أدِر منتجعك",
    line2: "بلا ورق.",
    lead: "أساور ذكية، حساسات في الغرف، مناطق بسياج جغرافي، نسخة ثلاثية الأبعاد حيّة من منتجعك، وذكاء اصطناعي يدير الوردية. نحن نركّبها، ونبنيها، ونضع عليها اسمك، ونشغّلها معك.",
    cta: "اطلب عرضاً",
    cta2: "اكتشف المنظومة",
    chips: ["إنترنت الأشياء", "السياج الجغرافي", "توأم رقمي ثلاثي الأبعاد", "إدارة الموظفين", "ذكاء اصطناعي"],
  },
  marquee: [
    "أساور ذكية",
    "سياج جغرافي",
    "توأم رقمي ثلاثي الأبعاد",
    "Ai Vision",
    "Ai Autopilot",
    "حساسات الغرف",
    "إدارة الموظفين",
    "طلبات الضيوف عبر QR",
    "استغاثة صامتة",
    "صفر ورق",
  ],
  manifesto: {
    eyebrow: "لماذا رِواق",
    text: "لا نبيعك تطبيقاً ونمضي. نحن نوصّل منتجعك بالكامل: سوار في كل وردية، وحساس في كل غرفة، وسياج حول كل منطقة، ونسخة ثلاثية الأبعاد من كل مبنى. ثم يدير الذكاء الاصطناعي اليوم، ويتفرّغ فريقك للضيوف، ويغادر الورق المبنى إلى الأبد.",
  },
  system: {
    word: "المنظومة",
    stretch: ["المن", "ظومة"],
    lead: "ست طبقات، منصة واحدة، نركّبها ونشغّلها معك.",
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
        kicker: "إدارة الموظفين",
        title: "فريقك يُدار بالدقيقة",
        text: "يدخل الموظف بصورته ورمز سري على هواتف مشتركة. كل غرفة وكل دقيقة وكل طلب مسجّل، ولا أحد ينتظر قائمة مطبوعة.",
        points: ["صورة ورمز سري على هواتف مشتركة", "تقدّم كل عاملة نظافة لحظياً", "أداء شخصي بلا ترتيب علني"],
        photo: "/photos/sys-housekeeper.webp",
      },
      {
        no: "٠٥",
        kicker: "الذكاء الاصطناعي",
        title: "ذكاء يقوم بالتدقيق عنك",
        text: "‏Ai Autopilot يوزّع الغرف ويوازن الوردية. ‏Ai Vision يفحص التنظيف من أربع صور ويسلّم الغرفة. و‏Ask Ai يقدّم للمدير ملخّص كل صباح.",
        points: ["توزيع الغرف بـ Ai Autopilot", "فحص بالصور بـ Ai Vision", "‏Ask Ai وملخّص الصباح"],
        photo: "/photos/sys-ai-vision.webp",
      },
      {
        no: "٠٦",
        kicker: "تجربة الضيف",
        title: "الضيف يطلب. الغرفة تستجيب.",
        text: "رمز QR في كل غرفة يفتح صفحة باسم فندقك. المناشف أو الإصلاح أو التاكسي تصل مباشرة للشخص المناسب، والمدفوع منها يُضاف للفاتورة.",
        points: ["بلا تطبيق للضيف", "مباشرة لعاملة النظافة", "الإضافات على فاتورة الغرفة"],
        photo: "/photos/sys-guest-qr.webp",
      },
    ],
  },
  twin: {
    eyebrow: "التوأم الرقمي",
    title1: "منتجعك.",
    title2: "بنسخة ثلاثية الأبعاد.",
    lead: "نحوّل منتجعك إلى توأم رقمي حيّ. الأجنحة والغرف والفريق والطلبات تتحرك عليه لحظة بلحظة.",
    hud: ["مباشر", "٩٧ غرفة", "١٣ في الوردية", "طلبان من الضيوف"],
    showcase: "منتجع العرض: مرسى ذهب (افتراضي)",
    tags: ["B-24 · غرفة ٣١٦", "B-06 · جناح البحيرة", "طلب · غرفة ١٠٥"],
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
    eyebrow: "ما يلمسه فريقك",
    title: "ثلاث شاشات. حقيقة واحدة.",
    lead: "المدير وعاملة النظافة والضيف، لكلٍّ شاشته، وكلها تعمل على المنظومة الحيّة نفسها.",
    screensNote: "الشاشات معروضة بالإنجليزية كما تعمل في فندق العرض التجريبي.",
    tabs: [
      { id: "dashboard", label: "لوحة المدير", title: "المنتجع كله، لحظياً", text: "جاهزية الغرف، الأجنحة أو الخريطة ثلاثية الأبعاد، تقويم الاستقبال، التوزيع، الفريق والتقارير." },
      { id: "app", label: "تطبيق النظافة", title: "الوردية في يد واحدة", text: "اقتران السوار، الغرف بالترتيب، فحص بالصور، طلبات الضيوف واستغاثة صامتة." },
      { id: "guest", label: "صفحة الضيف", title: "امسح، اطلب، انتهى", text: "النظافة، عطل في الغرفة، الاستقبال أو الطوارئ، بلمسات قليلة." },
    ],
  },
  brand: {
    eyebrow: "علامتك أنت",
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
    eyebrow: "التحوّل الرقمي",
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
    eyebrow: "أسئلة",
    title: "أسئلة تطرحها المنتجعات علينا",
    items: [
      { q: "هل رِواق تطبيق نثبّته؟", a: "لا. رِواق منظومة متكاملة: أساور وحساسات، مناطق بسياج جغرافي، نسخة ثلاثية الأبعاد من منتجعك، لوحة التشغيل وتطبيق الموظفين وصفحة الضيف، وفوقها الذكاء الاصطناعي. نحن نركّبها ونجهّزها ونبقى معك." },
      { q: "هل يحلّ محل نظام إدارة الفندق (PMS)؟", a: "لا. رِواق يدير التشغيل: النظافة وطلبات الضيوف والموظفين ولوحة الغرف. طريقة ربطه بنظامك نحددها معك في الجولة الميدانية." },
      { q: "هل سيرى الضيوف والموظفون اسم رِواق؟", a: "لا. المنظومة بعلامتك: كل شاشة تحمل اسم فندقك وشعاره وألوانه." },
      { q: "من يبني النموذج ثلاثي الأبعاد لمنتجعنا؟", a: "نحن. نبني مبانيك ومسابحك وممراتك من موقعك ومخططاتك، ونحدّثه عند أي بناء أو تجديد." },
      { q: "ماذا تحتاج عاملة النظافة؟", a: "هاتف أندرويد مشترك وسوار من محطة مدخل الموظفين. تدخل بصورتها ورمز من ٤ أرقام. التطبيق اليوم بالإنجليزية والهندية، ونضيف لغات أخرى لكل فندق." },
      { q: "هل ما زلنا نحتاج جولات التفتيش؟", a: "‏Ai Vision يفحص كل غرفة من أربع صور موجّهة ويسلّمها عند النجاح، فيتفرّغ المشرفون للضيوف والتدريب." },
    ],
  },
  contact: {
    eyebrow: "اطلب عرضاً",
    title: "جاهز لتودّع الورق؟",
    lead: "نعرض لك المنظومة كاملة تعمل على منتجع العرض، ثم نتحدث عن منتجعك.",
    name: "اسمك",
    hotel: "المنتجع أو المجموعة",
    email: "بريد العمل",
    phone: "الهاتف (اختياري)",
    message: "عدد الغرف والأجنحة وأي شيء يهمّنا معرفته (اختياري)",
    submit: "اطلب عرضاً",
    sent: "تم تسجيل الطلب",
    notConnected: "شكراً. هذا النموذج غير متصل ببريد بعد، لذلك لم يُرسل شيء.",
  },
  footer: {
    tagline: "منظومة تشغيل المنتجعات بلا ورق.",
    fictional: "مرسى ذهب منتجع عرض افتراضي.",
    rights: "رِواق",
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
