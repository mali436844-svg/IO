import { CurrencyCode } from "../context/LanguageContext";

export interface BilingualText {
  en: string;
  ar: string;
}

export type RegionalPriceMap = Record<CurrencyCode, number>;

export const CURRENCIES: Record<CurrencyCode, { symbol: string; label: string; regionLabel: string }> = {
  USD: { symbol: "$", label: "USD", regionLabel: "USA / Global" },
  KWD: { symbol: "KWD", label: "KWD", regionLabel: "Kuwait" },
  AED: { symbol: "AED", label: "AED", regionLabel: "UAE / GCC" },
  SAR: { symbol: "SAR", label: "SAR", regionLabel: "Saudi Arabia" },
};

export function formatRegionalPrice(map: RegionalPriceMap, currency: CurrencyCode): string {
  const val = map[currency];
  if (currency === "USD") return `$${val.toLocaleString("en-US")}`;
  return `${CURRENCIES[currency].symbol} ${val.toLocaleString("en-US")}`;
}

export const AUDIT_PRICE: RegionalPriceMap = {
  USD: 190,
  KWD: 55,
  AED: 690,
  SAR: 700,
};

export interface CoreService {
  id: "yt-automation" | "wa-automation" | "web-dev" | "webapp-dev";
  pillar: "Automation" | "Development";
  icon: string;
  accentBg: string;
  accentText: string;
  title: BilingualText;
  tagline: BilingualText;
  summary: BilingualText;
  deliverables: BilingualText[];
  timeline: BilingualText;
  startingPrices: RegionalPriceMap;
  demoSlug: "yt-automation" | "wa-automation" | "web-oud" | "webapp-crm";
}

export const CORE_SERVICES: CoreService[] = [
  {
    id: "yt-automation",
    pillar: "Automation",
    icon: "bi-youtube",
    accentBg: "bg-red-50",
    accentText: "text-red-600",
    title: { en: "YouTube Automation", ar: "أتمتة قنوات يوتيوب" },
    tagline: {
      en: "Automated scripts, voiceovers, editing queues & SEO publishing.",
      ar: "أتمتة النصوص، التعليق الصوتي، المونتاج، وجدولة النشر.",
    },
    summary: {
      en: "End-to-end faceless YouTube workflow engineered to publish consistently, grow watch hours, and unlock AdSense & sponsor revenue.",
      ar: "نظام متكامل لإدارة قنوات يوتيوب بدون ظهور وجهك، يضمن النشر المستمر ومضاعفة المشاهدات وعوائد الإعلانات.",
    },
    deliverables: [
      { en: "High-RPM niche & AI script pipeline", ar: "بحث المواضيع عالية العائد وأتمتة كتابة النصوص" },
      { en: "Voiceover + editing SOP workflow setup", ar: "نظام تعليق صوتي وجدول مونتاج قابل للتوسع" },
      { en: "Automated titles, SEO tags & thumbnails", ar: "أتمتة العناوين والوصف والصور المصغرة" },
      { en: "Publishing calendar & RPM analytics board", ar: "لوحة جدولة النشر وتحليل الأرباح" },
    ],
    timeline: { en: "5–10 Days", ar: "٥–١٠ أيام" },
    startingPrices: { USD: 1200, KWD: 290, AED: 3500, SAR: 3600 },
    demoSlug: "yt-automation",
  },
  {
    id: "wa-automation",
    pillar: "Automation",
    icon: "bi-whatsapp",
    accentBg: "bg-emerald-50",
    accentText: "text-emerald-600",
    title: { en: "WhatsApp Automation", ar: "أتمتة واتساب للأعمال" },
    tagline: {
      en: "24/7 AI auto-replies, lead qualification & instant owner alerts.",
      ar: "رد تلقائي ٢٤/٧ بالذكاء الاصطناعي وتنبيهات فورية على واتساب.",
    },
    summary: {
      en: "WhatsApp Business automation that replies instantly in English & Arabic, qualifies leads, books calendar calls, and sends executive alerts.",
      ar: "أنظمة واتساب متكاملة ترد فوراً بالعربية والإنجليزية وتؤهل العملاء وتحجز المواعيد وترسل لك تنبيهات فورية.",
    },
    deliverables: [
      { en: "Auto-reply menus & bilingual EN/AR flows", ar: "قوائم رد تلقائي وتدفقات عربية/إنجليزية" },
      { en: "Instant form-to-WhatsApp owner alerts", ar: "تنبيهات واتساب فورية عند تعبئة أي نموذج" },
      { en: "Booking, reminders & follow-up sequences", ar: "تذكيرات الحجوزات وسلاسل المتابعة التلقائية" },
      { en: "HubSpot / Sheets / CRM lead sync", ar: "ربط مباشر مع HubSpot أو Sheets أو CRM" },
    ],
    timeline: { en: "3–7 Days", ar: "٣–٧ أيام" },
    startingPrices: { USD: 950, KWD: 220, AED: 2700, SAR: 2750 },
    demoSlug: "wa-automation",
  },
  {
    id: "web-dev",
    pillar: "Development",
    icon: "bi-globe2",
    accentBg: "bg-blue-50",
    accentText: "text-[#0A66C2]",
    title: { en: "Web Development", ar: "تطوير المواقع الإلكترونية" },
    tagline: {
      en: "Fast, LinkedIn-ready executive websites with EN/AR support.",
      ar: "مواقع شركات سريعة ومتميزة مع دعم كامل للعربية RTL.",
    },
    summary: {
      en: "Clean, high-converting websites built in React, Bootstrap 5 & Tailwind CSS — optimized for mobile speed, SEO, Arabic RTL, and WhatsApp leads.",
      ar: "مواقع احترافية مبنية بـ React و Bootstrap 5 — سريعة وتبني ثقة فورية مع دعم العربية RTL والتحويل المباشر لواتساب.",
    },
    deliverables: [
      { en: "Custom responsive UI (mobile + desktop)", ar: "تصميم واجهة حصرية متجاوبة للجوال والكمبيوتر" },
      { en: "Native English ⇄ Arabic (RTL) toggle", ar: "دعم كامل ثنائي اللغة إنجليزي / عربي RTL" },
      { en: "Lead forms wired directly to WhatsApp", ar: "نماذج عملاء مربوطة مباشرة بواتساب" },
      { en: "SEO meta tags, favicon & social previews", ar: "تهيئة SEO وأيقونة الموقع ومعاينة الروابط" },
    ],
    timeline: { en: "5–12 Days", ar: "٥–١٢ يوماً" },
    startingPrices: { USD: 1250, KWD: 295, AED: 3600, SAR: 3700 },
    demoSlug: "web-oud",
  },
  {
    id: "webapp-dev",
    pillar: "Development",
    icon: "bi-window-stack",
    accentBg: "bg-indigo-50",
    accentText: "text-indigo-600",
    title: { en: "Web Apps Development", ar: "تطوير تطبيقات الويب والأنظمة" },
    tagline: {
      en: "Custom SaaS dashboards, booking engines & client portals.",
      ar: "لوحات تحكم، أنظمة حجوزات وبوابات عملاء مخصصة.",
    },
    summary: {
      en: "Turn manual spreadsheets into reliable web software — multi-role admin portals, billing engines, KPI dashboards, and automated API workflows.",
      ar: "حوّل الجداول اليدوية إلى تطبيق ويب عملي مع تسجيل دخول وصلاحيات وفواتير وتقارير ومؤشرات أداء مباشرة.",
    },
    deliverables: [
      { en: "Auth, multi-role permissions & admin panel", ar: "تسجيل دخول وصلاحيات متعددة ولوحة إدارة" },
      { en: "Search, filters, live tables & CSV reports", ar: "بحث وفلاتر وجداول بيانات وتقارير مالية" },
      { en: "Stripe / local payments + WhatsApp hooks", ar: "ربط بوابات الدفع وإشعارات واتساب الفورية" },
      { en: "Cloud deploy, QA & priority warranty", ar: "رفع سحابي وضمان جودة ودعم فني شامل" },
    ],
    timeline: { en: "2–4 Weeks", ar: "٢–٤ أسابيع" },
    startingPrices: { USD: 2900, KWD: 750, AED: 8900, SAR: 9200 },
    demoSlug: "webapp-crm",
  },
];

export type PricingTierKey = "standard" | "growth";

export interface PricingPackage {
  id: string;
  tier: PricingTierKey;
  tag: BilingualText;
  title: BilingualText;
  desc: BilingualText;
  prices: RegionalPriceMap;
  billing: BilingualText;
  retainerNote?: BilingualText;
  featured?: boolean;
  turnaround: BilingualText;
  features: BilingualText[];
}

export const PRICING_PACKAGES: PricingPackage[] = [
  // ---- STANDARD TIER (Reasonable LinkedIn Entry Points — Easy "Yes") ----
  {
    id: "wa-std",
    tier: "standard",
    tag: { en: "Fastest ROI", ar: "أسرع عائد" },
    title: { en: "WhatsApp Automation", ar: "أتمتة واتساب للأعمال" },
    desc: {
      en: "Essential 24/7 auto-replies & instant lead alerts for growing businesses.",
      ar: "رد تلقائي ٢٤/٧ وتنبيهات فورية لكل عميل جديد.",
    },
    prices: { USD: 950, KWD: 220, AED: 2700, SAR: 2750 },
    billing: { en: "one-time setup", ar: "دفعة تأسيس واحدة" },
    turnaround: { en: "3–5 days", ar: "٣–٥ أيام" },
    features: [
      { en: "Bilingual EN/AR auto-reply & FAQ menu", ar: "قائمة رد تلقائي عربي وإنجليزي" },
      { en: "Instant form-to-WhatsApp owner alerts", ar: "تنبيهات فورية من نماذج الموقع لواتساب" },
      { en: "Google Sheets / email lead capture sync", ar: "حفظ تلقائي لبيانات العملاء في Sheets" },
      { en: "14-day post-launch support & tweaks", ar: "١٤ يوماً دعم وتعديلات بعد الإطلاق" },
    ],
  },
  {
    id: "yt-std",
    tier: "standard",
    tag: { en: "Creator Favorite", ar: "الأكثر طلباً" },
    title: { en: "YouTube Automation", ar: "أتمتة قنوات يوتيوب" },
    desc: {
      en: "Structured AI scripting, SEO & publishing system ready to scale.",
      ar: "نظام منظم للنصوص وSEO والجدولة لتنمية قناتك.",
    },
    prices: { USD: 1200, KWD: 290, AED: 3500, SAR: 3600 },
    billing: { en: "channel blueprint + setup", ar: "تأسيس نظام القناة بالكامل" },
    featured: true,
    turnaround: { en: "5–7 days", ar: "٥–٧ أيام" },
    features: [
      { en: "High-RPM niche research & 30 topic plan", ar: "بحث نيتش عالي العائد وخطة ٣٠ فيديو" },
      { en: "AI script + voiceover production SOP", ar: "قوالب أتمتة النصوص والتعليق الصوتي" },
      { en: "Title, SEO tags & upload calendar system", ar: "أتمتة العناوين والوصف وجدولة النشر" },
      { en: "Performance tracking dashboard template", ar: "لوحة متابعة المشاهدات والعوائد" },
    ],
  },
  {
    id: "web-std",
    tier: "standard",
    tag: { en: "LinkedIn Ready", ar: "مثالي للينكدإن" },
    title: { en: "Business Website", ar: "موقع شركات احترافي" },
    desc: {
      en: "Clean, white executive site built to convert LinkedIn & mobile traffic.",
      ar: "موقع سريع وأنيق يحوّل زوار لينكدإن والجوال لعملاء.",
    },
    prices: { USD: 1250, KWD: 295, AED: 3600, SAR: 3700 },
    billing: { en: "one-time project", ar: "تكلفة مشروع ثابتة" },
    turnaround: { en: "5–8 days", ar: "٥–٨ أيام" },
    features: [
      { en: "Up to 5 clean pages (React / Bootstrap 5)", ar: "حتى ٥ صفحات متجاوبة بـ React و Bootstrap 5" },
      { en: "Optional English ⇄ Arabic (RTL) switch", ar: "تحويل فوري بين الإنجليزية والعربية RTL" },
      { en: "Lead form wired straight to WhatsApp", ar: "نماذج تواصل مربوطة مباشرة بواتساب" },
      { en: "SEO basics, favicon & share preview card", ar: "تهيئة SEO ومعاينة روابط احترافية" },
    ],
  },
  {
    id: "app-std",
    tier: "standard",
    tag: { en: "MVP Portal", ar: "نسخة أولى عملية" },
    title: { en: "Starter Web App", ar: "تطبيق ويب / بوابة عملاء" },
    desc: {
      en: "Focused internal dashboard, booking app, or client portal MVP.",
      ar: "لوحة تحكم أو نظام حجز أو بوابة عملاء مركّزة.",
    },
    prices: { USD: 2900, KWD: 750, AED: 8900, SAR: 9200 },
    billing: { en: "starting MVP scope", ar: "نطاق MVP عملي" },
    turnaround: { en: "2–3 weeks", ar: "٢–٣ أسابيع" },
    features: [
      { en: "Secure login + admin & user dashboard", ar: "تسجيل دخول آمن ولوحة تحكم وإدارة" },
      { en: "Database, search, filters & CRUD actions", ar: "قاعدة بيانات وبحث وفلاتر وإدارة سجلات" },
      { en: "WhatsApp / email notification triggers", ar: "تنبيهات واتساب وبريد إلكتروني تلقائية" },
      { en: "Cloud deploy + 30-day bug warranty", ar: "رفع سحابي مع ضمان صيانة ٣٠ يوماً" },
    ],
  },

  // ---- GROWTH / FULL-SERVICE TIER (High-Ticket Scale for CEOs & Brands) ----
  {
    id: "wa-pro",
    tier: "growth",
    tag: { en: "AI Concierge", ar: "مساعد ذكي متكامل" },
    title: { en: "WhatsApp AI Engine", ar: "أتمتة واتساب بالذكاء المتقدم" },
    desc: {
      en: "Official API + custom AI sales agent synced directly to your CRM.",
      ar: "API الرسمي مع مساعد مبيعات ذكي مربوط بالـ CRM.",
    },
    prices: { USD: 1950, KWD: 490, AED: 5900, SAR: 6000 },
    billing: { en: "turnkey setup", ar: "تسليم متكامل" },
    retainerNote: { en: "Opt. ongoing tuning retainer", ar: "خيار متابعة وتحسين شهري" },
    turnaround: { en: "7–10 days", ar: "٧–١٠ أيام" },
    features: [
      { en: "Official Meta WhatsApp Business API setup", ar: "إعداد WhatsApp Business API الرسمي" },
      { en: "Custom AI trained on your pricing & offers", ar: "تدريب الذكاء الاصطناعي على خدماتك وأسعارك" },
      { en: "Calendar booking & no-show recovery flows", ar: "حجز مواعيد وتذكيرات تلقائية لتقليل الإلغاء" },
      { en: "HubSpot / GoHighLevel two-way CRM sync", ar: "ربط ثنائي الاتجاه مع HubSpot أو GoHighLevel" },
      { en: "30-day optimization & priority SLA", ar: "٣٠ يوماً تحسين ومتابعة بأولوية" },
    ],
  },
  {
    id: "yt-pro",
    tier: "growth",
    tag: { en: "Best for Brands", ar: "الأفضل للشركات" },
    title: { en: "YouTube Turnkey Engine", ar: "منظومة يوتيوب الكاملة" },
    desc: {
      en: "Full automated production workflow + executive revenue tracking.",
      ar: "منظومة إنتاج ونشر متكاملة مع لوحة متابعة الأرباح.",
    },
    prices: { USD: 2800, KWD: 690, AED: 8400, SAR: 8600 },
    billing: { en: "full pipeline launch", ar: "إطلاق منظومة كاملة" },
    retainerNote: { en: "Opt. managed production monthly", ar: "خيار إدارة شهرية متكاملة" },
    featured: true,
    turnaround: { en: "10–14 days", ar: "١٠–١٤ يوماً" },
    features: [
      { en: "Everything in Standard + 10 ready launch videos", ar: "كل ميزات الأساسية + تجهيز أول ١٠ فيديوهات" },
      { en: "A/B thumbnail & high-CTR hook frameworks", ar: "نظام صور مصغرة وعناوين لرفع نسبة النقر" },
      { en: "Automated SEO chapters, tags & scheduling", ar: "تهيئة SEO تلقائية وجدولة نشر مستمرة" },
      { en: "Live RPM, watch-hours & sponsor dashboard", ar: "لوحة تحكم للأرباح والمشاهدات والرعايات" },
      { en: "Team handoff SOPs + 30-day advisory", ar: "أدلة تشغيل للفريق واستشارة لمدة ٣٠ يوماً" },
    ],
  },
  {
    id: "web-pro",
    tier: "growth",
    tag: { en: "Executive Flagship", ar: "واجهة شركات متكاملة" },
    title: { en: "Full Bilingual Flagship", ar: "موقع شركات متكامل ثنائي اللغة" },
    desc: {
      en: "Multi-page executive site, CRM funnels, full Arabic RTL & SEO.",
      ar: "موقع متعدد الصفحات مع عربي/إنجليزي RTL ومسارات مبيعات.",
    },
    prices: { USD: 2600, KWD: 640, AED: 7800, SAR: 8000 },
    billing: { en: "fixed full-scope investment", ar: "استثمار ثابت شامل" },
    turnaround: { en: "10–14 days", ar: "١٠–١٤ يوماً" },
    features: [
      { en: "Up to 10 bespoke pages + case study demos", ar: "حتى ١٠ صفحات حصرية مع نماذج أعمال تفاعلية" },
      { en: "Full native English ⇄ Arabic (RTL) parity", ar: "توافق أصلي كامل عربي/إنجليزي RTL" },
      { en: "CRM funnels, analytics & pixel tracking", ar: "ربط CRM وتحليلات وبكسل الإعلانات" },
      { en: "Core Web Vitals speed + technical SEO", ar: "سرعة فائقة وتهيئة SEO متقدمة" },
      { en: "45 days priority support & updates", ar: "٤٥ يوماً دعم وتحديثات بأولوية" },
    ],
  },
  {
    id: "app-pro",
    tier: "growth",
    tag: { en: "Enterprise SaaS", ar: "أنظمة شركات كبرى" },
    title: { en: "Full SaaS / ERP Web App", ar: "منصة SaaS / ERP مخصصة" },
    desc: {
      en: "Multi-role software, online payments, APIs & dedicated SLA support.",
      ar: "برمجيات متعددة الصلاحيات مع دفع إلكتروني وAPI وضمان SLA.",
    },
    prices: { USD: 6500, KWD: 1650, AED: 19500, SAR: 20000 },
    billing: { en: "starting full-build scope", ar: "يبدأ من (بناء كامل)" },
    turnaround: { en: "3–5 weeks", ar: "٣–٥ أسابيع" },
    features: [
      { en: "Multi-role architecture & executive admin", ar: "هندسة متعددة الصلاحيات ولوحة تنفيذية" },
      { en: "Stripe / GCC payment rails & auto-invoicing", ar: "ربط الدفع العالمي والخليجي والفوترة التلقائية" },
      { en: "Live APIs, CSV reports & WhatsApp webhooks", ar: "ربط APIs وتقارير مالية وتنبيهات واتساب" },
      { en: "Automated QA testing & cloud deployment", ar: "اختبارات جودة ورفع سحابي آمن" },
      { en: "60-day SLA warranty & team onboarding", ar: "ضمان ٦٠ يوماً وتدريب فريقك على النظام" },
    ],
  },
];

export const SERVICE_CHECKLIST_OPTIONS: { id: string; en: string; ar: string }[] = [
  { id: "yt", en: "YouTube Automation", ar: "أتمتة قنوات يوتيوب" },
  { id: "wa", en: "WhatsApp Automation", ar: "أتمتة واتساب للأعمال" },
  { id: "web", en: "Web Development", ar: "تطوير موقع إلكتروني" },
  { id: "app", en: "Web Apps Development", ar: "تطوير تطبيق ويب / نظام" },
];
