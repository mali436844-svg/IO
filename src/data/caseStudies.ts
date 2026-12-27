import ytDesktop from "../assets/cases/yt-desktop.jpg";
import ytMobile from "../assets/cases/yt-mobile.jpg";
import waDesktop from "../assets/cases/wa-desktop.jpg";
import waMobile from "../assets/cases/wa-mobile.jpg";
import webDesktop from "../assets/cases/web-desktop.jpg";
import webMobile from "../assets/cases/web-mobile.jpg";
import appDesktop from "../assets/cases/app-desktop.jpg";
import appMobile from "../assets/cases/app-mobile.jpg";
import { BilingualText } from "./content";
import { DemoSlug } from "../components/demos/LiveDemoRouter";

export interface SuccessStory {
  id: string;
  slug: DemoSlug;
  category: "Automation" | "Web Dev" | "Web App";
  badgeColor: string;
  title: BilingualText;
  subtitle: BilingualText;
  resultPill: BilingualText;
  summary: BilingualText;
  tags: string[];
  desktopImg: string;
  mobileImg: string;
}

export const SUCCESS_STORIES: SuccessStory[] = [
  {
    id: "yt-automation-story",
    slug: "yt-automation",
    category: "Automation",
    badgeColor: "bg-red-50 text-red-700 border-red-200",
    title: {
      en: "YouTube Automation Studio",
      ar: "نظام أتمتة قنوات يوتيوب",
    },
    subtitle: {
      en: "Automated scripts, voiceover, editing & SEO publishing.",
      ar: "أتمتة النصوص والتعليق الصوتي والمونتاج والنشر التلقائي.",
    },
    resultPill: { en: "24 Videos / mo · $3.8K Est. Rev", ar: "٢٤ فيديو شهرياً · أتمتة كاملة" },
    summary: {
      en: "A real production workflow dashboard built to take faceless YouTube channels from AI topic research straight through voiceover, editing review, SEO optimization, and scheduled publishing.",
      ar: "لوحة تحكم إنتاجية حقيقية لإدارة قنوات يوتيوب بدون ظهور الوجه من بحث الأفكار حتى النشر التلقائي ومتابعة العوائد.",
    },
    tags: ["YouTube Automation", "AI Scripts", "SEO Calendar", "Analytics"],
    desktopImg: ytDesktop,
    mobileImg: ytMobile,
  },
  {
    id: "wa-automation-story",
    slug: "wa-automation",
    category: "Automation",
    badgeColor: "bg-emerald-50 text-emerald-700 border-emerald-200",
    title: {
      en: "WhatsApp Automation Hub",
      ar: "نظام أتمتة واتساب للأعمال",
    },
    subtitle: {
      en: "24/7 bilingual replies, lead scoring & instant phone alerts.",
      ar: "رد تلقائي عربي وإنجليزي مع تنبيهات فورية للطلبات.",
    },
    resultPill: { en: "1.1s Reply · 3.4× More Bookings", ar: "رد خلال ١.١ ثانية · ٣.٤× حجوزات" },
    summary: {
      en: "Interactive WhatsApp Business automation console featuring toggleable triggers (Greeting/Pricing, Form Alerts, Reminders, After-Hours Capture) and a live chat flow simulator.",
      ar: "منصة أتمتة واتساب متكاملة تضم قواعد رد تلقائي وتنبيهات فورية للنماذج ومحاكاة مباشرة للمحادثات بالعربية والإنجليزية.",
    },
    tags: ["WhatsApp API", "Auto-Replies", "Lead Alerts", "CRM Sync"],
    desktopImg: waDesktop,
    mobileImg: waMobile,
  },
  {
    id: "web-dev-story",
    slug: "web-oud",
    category: "Web Dev",
    badgeColor: "bg-blue-50 text-[#0A66C2] border-blue-200",
    title: {
      en: "Bilingual Business Storefront",
      ar: "متجر وموقع إلكتروني ثنائي اللغة",
    },
    subtitle: {
      en: "Responsive EN/AR RTL website with live cart & WhatsApp checkout.",
      ar: "موقع متجاوب عربي وإنجليزي مع سلة شراء وطلب عبر واتساب.",
    },
    resultPill: { en: "RTL/LTR · Mobile-First UI", ar: "عربي وإنجليزي · سريع على الجوال" },
    summary: {
      en: "Real responsive e-commerce website featuring instant English/Arabic RTL switching, product filtering, live shopping bag drawer, and pre-filled WhatsApp order confirmation.",
      ar: "متجر حقيقي متجاوب يدعم التبديل الفوري بين العربية والإنجليزية مع فلاتر منتجات وسلة شراء وتأكيد الطلب مباشرة عبر واتساب.",
    },
    tags: ["Bootstrap 5", "React", "Arabic RTL", "WhatsApp Checkout"],
    desktopImg: webDesktop,
    mobileImg: webMobile,
  },
  {
    id: "webapp-story",
    slug: "webapp-crm",
    category: "Web App",
    badgeColor: "bg-indigo-50 text-indigo-700 border-indigo-200",
    title: {
      en: "ClientPulse Executive Web App",
      ar: "تطبيق ويب لإدارة العملاء والمشاريع",
    },
    subtitle: {
      en: "Custom SaaS portal with KPIs, billing tracking & live search.",
      ar: "بوابة عملاء ومشاريع وفواتير مخصصة مع بحث وتقارير.",
    },
    resultPill: { en: "96.4% Paid · Live SaaS App", ar: "لوحة تحكم كاملة · بيانات حية" },
    summary: {
      en: "Custom full-stack style web app built for agencies and executives to manage active projects, deliverables, billing statuses, search/filters, and new project creation.",
      ar: "تطبيق ويب مخصص لإدارة المشاريع والفواتير والعملاء مع بحث فوري وفلاتر حالة ونموذج إضافة مشاريع جديدة.",
    },
    tags: ["Web App", "SaaS UI", "Dashboards", "Client Portal"],
    desktopImg: appDesktop,
    mobileImg: appMobile,
  },
];

export function getRealDemoUrl(slug: DemoSlug): string {
  if (typeof window === "undefined") return `#/demo/${slug}`;
  return `${window.location.origin}${window.location.pathname}#/demo/${slug}`;
}

export function getRealPortfolioUrl(): string {
  if (typeof window === "undefined") return "/";
  return `${window.location.origin}${window.location.pathname}`;
}
