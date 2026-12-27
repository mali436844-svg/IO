import tariqImg from "../assets/clients/client-tariq.jpg";
import marcusImg from "../assets/clients/client-marcus.jpg";
import khalidImg from "../assets/clients/client-khalid.jpg";
import elenaImg from "../assets/clients/client-elena.jpg";
import faisalImg from "../assets/clients/client-faisal.jpg";
import davidImg from "../assets/clients/client-david.jpg";
import { BilingualText } from "./content";

export interface ProofMessage {
  from: "client" | "ali";
  text: string;
  time: string;
  dir?: "rtl" | "ltr";
  reaction?: string;
}

export interface ClientProofStory {
  id: string;
  platform: "whatsapp" | "instagram";
  region: "Arabic" | "US";
  serviceTag: "WhatsApp Automation" | "YouTube Automation" | "Web Development" | "Web Apps Dev";
  clientName: string;
  handleOrPhone: string;
  role: BilingualText;
  location: BilingualText;
  dateLabel: string;
  projectValue: string;
  resultBadge: BilingualText;
  avatar: string;
  summary: BilingualText;
  messages: ProofMessage[];
}

export const CLIENT_PROOF_STORIES: ClientProofStory[] = [
  {
    id: "tariq-dubai-wa",
    platform: "whatsapp",
    region: "Arabic",
    serviceTag: "WhatsApp Automation",
    clientName: "Tariq Al-Mansoori",
    handleOrPhone: "+971 50 ••• 4821",
    role: { en: "Founder, Qasr Dental & Aesthetics", ar: "مؤسس عيادات قصر التجميلية" },
    location: { en: "Dubai, UAE 🇦🇪", ar: "دبي، الإمارات 🇦🇪" },
    dateLabel: "Mar 2026",
    projectValue: "AED 5,900 ($1,950)",
    resultBadge: {
      en: "3.4× More Booked Consults",
      ar: "٣.٤× زيادة في حجوزات الاستشارات",
    },
    avatar: tariqImg,
    summary: {
      en: "Bilingual Gulf Arabic & English WhatsApp AI concierge that qualifies leads in 2 seconds and syncs bookings directly to their CRM.",
      ar: "مساعد واتساب ذكي باللهجة الخليجية والإنجليزية يؤهل العملاء خلال ثانيتين ويحجز المواعيد مباشرة في النظام.",
    },
    messages: [
      {
        from: "client",
        dir: "rtl",
        text: "علي يا غالي يعطيك العافية 🙌 البوت صار يرد على العملاء بالليل ويحجز لهم مواعيد الصباح لحاله!",
        time: "11:42 PM",
      },
      {
        from: "ali",
        text: "الله يعافيك طارق! كم عدد الحجوزات التلقائية هذا الأسبوع؟",
        dir: "rtl",
        time: "11:43 PM",
      },
      {
        from: "client",
        dir: "rtl",
        text: "٢٧ موعد مؤكد خلال ٦ أيام فقط 🔥 بدون أي موظف يرد بالليل. والله استثمار AED 5,900 رجع أضعافه بأول أسبوع.",
        time: "11:44 PM",
        reaction: "❤️",
      },
      {
        from: "client",
        text: "Honestly best automation upgrade we did this year. Sending my brother's real estate firm your number tomorrow!",
        dir: "ltr",
        time: "11:45 PM",
      },
    ],
  },
  {
    id: "marcus-austin-ig",
    platform: "instagram",
    region: "US",
    serviceTag: "YouTube Automation",
    clientName: "Marcus Vance",
    handleOrPhone: "@marcusvance.media",
    role: { en: "Managing Partner, Vance Digital", ar: "شريك إداري · فانس ديجيتال" },
    location: { en: "Austin, Texas 🇺🇸", ar: "أوستن، تكساس 🇺🇸" },
    dateLabel: "Feb 2026",
    projectValue: "$2,800 Turnkey",
    resultBadge: {
      en: "$9.2K / mo Channel Revenue",
      ar: "٩٬٢٠٠$ عوائد شهرية للقناة",
    },
    avatar: marcusImg,
    summary: {
      en: "Complete turnkey YouTube Automation pipeline — AI script research, studio voiceover SOPs, A/B thumbnails & automated scheduling.",
      ar: "نظام أتمتة يوتيوب كامل — بحث نصوص، تعليق صوتي، صور مصغرة ونشر تلقائي حقق نمواً قياسياً.",
    },
    messages: [
      {
        from: "client",
        text: "Bro check the studio screenshot I just checked 😂 we crossed 184K views this month and AdSense alone hit $9.2K",
        time: "2:15 PM",
        reaction: "🔥",
      },
      {
        from: "ali",
        text: "Massive milestone Marcus! And that's without you recording a single video manually.",
        time: "2:16 PM",
      },
      {
        from: "client",
        text: "Literally zero filming. Your editing queue & title workflow ran like clockwork while I was in Europe for 2 weeks.",
        time: "2:17 PM",
      },
      {
        from: "client",
        text: "Ready to kick off channel #2 next Monday on the same $2,800 build? 🙌",
        time: "2:18 PM",
      },
    ],
  },
  {
    id: "khalid-kuwait-wa",
    platform: "whatsapp",
    region: "Arabic",
    serviceTag: "Web Development",
    clientName: "Khalid Al-Rashid",
    handleOrPhone: "+965 99 ••• 7310",
    role: { en: "CEO, Al-Rashid Interiors", ar: "الرئيس التنفيذي · الرشيد للديكور" },
    location: { en: "Kuwait City, Kuwait 🇰🇼", ar: "مدينة الكويت، الكويت 🇰🇼" },
    dateLabel: "Mar 2026",
    projectValue: "KWD 640 Build",
    resultBadge: {
      en: "+68% Mobile Inquiries",
      ar: "+٦٨٪ زيادة في طلبات الجوال",
    },
    avatar: khalidImg,
    summary: {
      en: "Executive bilingual English/Arabic RTL flagship website built for instant mobile speed and direct WhatsApp consultation bookings.",
      ar: "موقع تنفيذي ثنائي اللغة عربي/إنجليزي RTL مصمم بسرعة فائقة للجوال وربط مباشر مع استشارات واتساب.",
    },
    messages: [
      {
        from: "client",
        dir: "rtl",
        text: "السلام عليكم علي، الموقع الجديد طالع تحفة ما شاء الله ✨ التصميم الأبيض والسرعة على الآيفون خيالية!",
        time: "4:08 PM",
      },
      {
        from: "ali",
        dir: "rtl",
        text: "وعليكم السلام أستاذ خالد، يسعدني جداً أنه أعجبكم! كيف تفاعل العملاء مع النسخة العربية؟",
        time: "4:09 PM",
      },
      {
        from: "client",
        dir: "rtl",
        text: "كل عملائنا بالكويت يمدحون ترتيب الصفحات بدون تعقيد. الطلبات على الواتساب زادت تقريباً ٧٠٪ من يوم ما أطلقنا الرابط على لينكدإن.",
        time: "4:11 PM",
        reaction: "🚀",
      },
      {
        from: "client",
        dir: "rtl",
        text: "إن شاء الله نبدأ معاك مشروع لوحة العملاء الشهر الجاي 👌",
        time: "4:12 PM",
      },
    ],
  },
  {
    id: "elena-miami-wa",
    platform: "whatsapp",
    region: "US",
    serviceTag: "Web Apps Dev",
    clientName: "Elena Brooks",
    handleOrPhone: "+1 (305) ••• 8819",
    role: { en: "Founder, Brooks Growth Ops", ar: "مؤسسة · بروكس جروث أوبس" },
    location: { en: "Miami, Florida 🇺🇸", ar: "ميامي، فلوريدا 🇺🇸" },
    dateLabel: "Jan 2026",
    projectValue: "$6,500 Web App",
    resultBadge: {
      en: "18 hrs/wk Manual Work Gone",
      ar: "توفير ١٨ ساعة عمل يدوي أسبوعياً",
    },
    avatar: elenaImg,
    summary: {
      en: "Custom SaaS Client Portal replacing messy spreadsheets with multi-role logins, Stripe invoicing, live KPIs & WhatsApp alerts.",
      ar: "تطبيق ويب مخصص لإدارة العملاء والفواتير بدلاً من الجداول اليدوية مع تسجيل دخول وصلاحيات وتنبيهات فورية.",
    },
    messages: [
      {
        from: "client",
        text: "Ali!! Our whole team just switched off spreadsheets today. The new client portal is SO clean 😍",
        time: "10:21 AM",
      },
      {
        from: "ali",
        text: "Love hearing that Elena! Any bugs on the Stripe invoice sync?",
        time: "10:22 AM",
      },
      {
        from: "client",
        text: "Zero bugs. Two clients paid retainers inside the portal within an hour of getting their login links. Saved me ~18 hrs/week easily.",
        time: "10:24 AM",
        reaction: "💯",
      },
      {
        from: "client",
        text: "Worth every dollar of the $6.5K build. Leaving you a glowing LinkedIn recommendation right now!",
        time: "10:25 AM",
      },
    ],
  },
  {
    id: "faisal-riyadh-ig",
    platform: "instagram",
    region: "Arabic",
    serviceTag: "YouTube Automation",
    clientName: "Faisal Al-Otaibi",
    handleOrPhone: "@faisal.ventures",
    role: { en: "Director, Najd Advisory", ar: "مدير تنفيذي · نجد للاستشارات" },
    location: { en: "Riyadh, Saudi Arabia 🇸🇦", ar: "الرياض، السعودية 🇸🇦" },
    dateLabel: "Feb 2026",
    projectValue: "SAR 12,000 Bundle",
    resultBadge: {
      en: "2.6× Inbound CEO Leads",
      ar: "٢.٦× زيادة في عملاء الـ B2B",
    },
    avatar: faisalImg,
    summary: {
      en: "Combined YouTube Automation media channel + WhatsApp executive alert bot turning video viewers directly into booked Saudi consulting calls.",
      ar: "دمج نظام أتمتة يوتيوب مع بوت واتساب التنفيذي لتحويل المشاهدين مباشرة إلى استشارات مدفوعة.",
    },
    messages: [
      {
        from: "client",
        dir: "rtl",
        text: "أهلاً علي رضا، بس حبيت أشكرك صراحة على النظام 💯 الفيديوهات صارت تنزل أوتوماتيك والليدز توصّلني على واتساب لحظة بلحظة",
        time: "8:30 PM",
      },
      {
        from: "ali",
        dir: "rtl",
        text: "تسلم يا فيصل! فخور بالنتائج مع فريقكم في الرياض.",
        time: "8:31 PM",
      },
      {
        from: "client",
        dir: "rtl",
        text: "أمس قفلنا عقد استشارة مع شركة من جدة شافتنا على يوتيوب وحجزت عبر البوت في أقل من دقيقتين 👏",
        time: "8:32 PM",
        reaction: "🔥",
      },
      {
        from: "client",
        text: "10/10 execution and super responsive even on tight deadlines.",
        dir: "ltr",
        time: "8:33 PM",
      },
    ],
  },
  {
    id: "david-sandiego-ig",
    platform: "instagram",
    region: "US",
    serviceTag: "Web Development",
    clientName: "David Kim",
    handleOrPhone: "@davidkim.builds",
    role: { en: "CEO, Pacific Scale Agency", ar: "الرئيس التنفيذي · باسيفيك سكيل" },
    location: { en: "San Diego, California 🇺🇸", ar: "سان دييغو، كاليفورنيا 🇺🇸" },
    dateLabel: "Mar 2026",
    projectValue: "$2,600 Website",
    resultBadge: {
      en: "2× $15K Deals in 10 Days",
      ar: "إغلاق صفقتين بقيمة ٣٠ ألف$ في ١٠ أيام",
    },
    avatar: davidImg,
    summary: {
      en: "Ultra-fast LinkedIn-inspired white executive website designed specifically to convert cold outreach into high-ticket agency retainers.",
      ar: "موقع تنفيذي أبيض سريع جداً مستوحى من لينكدإن، مصمم لتحويل زوار التواصل المباشر إلى عقود كبرى.",
    },
    messages: [
      {
        from: "client",
        text: "Ali man, I have to tell you — I dropped the new site link in my LinkedIn DMs this week and two CEOs literally complimented how clean it is on mobile.",
        time: "1:04 PM",
      },
      {
        from: "ali",
        text: "That's exactly the goal! Did those conversations convert?",
        time: "1:05 PM",
      },
      {
        from: "client",
        text: "Both signed. Two $15K retainers in 10 days 😅 Having zero fluff and instant WhatsApp contact made all the difference.",
        time: "1:07 PM",
        reaction: "🚀",
      },
      {
        from: "client",
        text: "I'm booking you for our client web app build next month. Appreciate you brother!",
        time: "1:08 PM",
      },
    ],
  },
];
