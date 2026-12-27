import { useState, useEffect, useRef, FormEvent } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Send, RotateCcw } from "lucide-react";
import aliAvatar from "../assets/ali-raza-portrait.jpg";
import { useLanguage } from "../context/LanguageContext";
import { RegionalPriceMap, formatRegionalPrice } from "../data/content";
import { ALIRAZA_WHATSAPP_DISPLAY, ALIRAZA_WHATSAPP_INTL } from "../utils/whatsapp";
import { EASE_CLEAN } from "./MotionPrimitives";

interface Msg {
  id: string;
  from: "bot" | "user";
  text: string;
  price?: string;
  bullets?: string[];
  showWaCard?: boolean;
}

const TOPICS: Record<
  "yt" | "wa" | "web" | "app",
  {
    standard: RegionalPriceMap;
    growth: RegionalPriceMap;
    en: string;
    ar: string;
    bEn: string[];
    bAr: string[];
  }
> = {
  yt: {
    standard: { USD: 1200, KWD: 290, AED: 3500, SAR: 3600 },
    growth: { USD: 2800, KWD: 690, AED: 8400, SAR: 8600 },
    en: "YouTube Automation — AI scripting, voiceover SOP, editing queue, SEO & RPM dashboard.",
    ar: "أتمتة يوتيوب — نصوص بالذكاء الاصطناعي، تعليق صوتي، مونتاج، SEO ولوحة أرباح.",
    bEn: ["Standard setup in 5–7 days", "Full-Service turnkey + 10 launch videos", "Opt. monthly production management"],
    bAr: ["تأسيس أساسي خلال ٥–٧ أيام", "منظومة متكاملة مع أول ١٠ فيديوهات", "خيار إدارة شهرية متكاملة"],
  },
  wa: {
    standard: { USD: 950, KWD: 220, AED: 2700, SAR: 2750 },
    growth: { USD: 1950, KWD: 490, AED: 5900, SAR: 6000 },
    en: "WhatsApp Automation — 24/7 EN/AR replies, lead alerts, booking flows & CRM sync.",
    ar: "أتمتة واتساب — رد عربي/إنجليزي ٢٤/٧، تنبيهات فورية، حجز مواعيد وربط CRM.",
    bEn: ["Standard setup in 3–5 days", "Full-Service official API + AI agent", "50% start / 50% on delivery"],
    bAr: ["تأسيس خلال ٣–٥ أيام", "API الرسمي + مساعد ذكي متقدم", "٥٠٪ للبدء و٥٠٪ عند التسليم"],
  },
  web: {
    standard: { USD: 1250, KWD: 295, AED: 3600, SAR: 3700 },
    growth: { USD: 2600, KWD: 640, AED: 7800, SAR: 8000 },
    en: "Executive Website — clean white React / Bootstrap 5 UI with native EN/AR RTL parity.",
    ar: "تطوير المواقع — واجهة تنفيذية سريعة بـ React و Bootstrap 5 مع دعم عربي/إنجليزي RTL.",
    bEn: ["Standard: up to 5 pages (5–8 days)", "Flagship: up to 10 pages + CRM funnel", "Mobile-first, SEO & link previews"],
    bAr: ["أساسي: حتى ٥ صفحات (٥–٨ أيام)", "متكامل: حتى ١٠ صفحات + ربط CRM", "متجاوب وسريع ومهيأ لـ SEO"],
  },
  app: {
    standard: { USD: 2900, KWD: 750, AED: 8900, SAR: 9200 },
    growth: { USD: 6500, KWD: 1650, AED: 19500, SAR: 20000 },
    en: "Custom Web App / SaaS — portals, internal dashboards, payments & automated webhooks.",
    ar: "تطبيق ويب مخصص / SaaS — بوابات عملاء، لوحات تحكم، بوابات دفع وإشعارات.",
    bEn: ["MVP portal in 2–3 weeks", "Full SaaS / ERP with SLA warranty", "Stripe & GCC payments ready"],
    bAr: ["نسخة MVP خلال ٢–٣ أسابيع", "نظام متكامل مع ضمان SLA", "يدعم الدفع العالمي والخليجي"],
  },
};

export function AiChatWidget({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (v: boolean) => void;
}) {
  const { isAr, currency, market } = useLanguage();
  const [name, setName] = useState("");
  const [input, setInput] = useState("");
  const [lastRangeLabel, setLastRangeLabel] = useState(
    formatRegionalPrice(TOPICS.wa.standard, currency)
  );
  const [msgs, setMsgs] = useState<Msg[]>(() => [
    {
      id: "init",
      from: "bot",
      text: isAr
        ? `أهلاً! أعرض لك الآن أسعار ${market === "us" ? "السوق الأمريكي/العالمي" : "الشرق الأوسط"} (${currency}). اختر خدمة بالأسفل:`
        : `Hi! Showing ${market === "us" ? "USA / Global" : "Middle East"} pricing (${currency}). Tap a service below for Standard & Full-Service rates:`,
      showWaCard: true,
    },
  ]);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (open) endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [msgs, open]);

  useEffect(() => {
    setMsgs((prev) => {
      if (prev.length !== 1 || prev[0].id !== "init") return prev;
      return [
        {
          id: "init",
          from: "bot",
          text: isAr
            ? `أهلاً! أعرض لك الآن أسعار ${market === "us" ? "السوق الأمريكي/العالمي" : "الشرق الأوسط"} (${currency}). اختر خدمة بالأسفل:`
            : `Hi! Showing ${market === "us" ? "USA / Global" : "Middle East"} pricing (${currency}). Tap a service below for Standard & Full-Service rates:`,
          showWaCard: true,
        },
      ];
    });
  }, [isAr, market, currency]);

  const sendTopic = (key: keyof typeof TOPICS) => {
    const t = TOPICS[key];
    const rangeStr = `${formatRegionalPrice(t.standard, currency)} – ${formatRegionalPrice(t.growth, currency)}`;
    setLastRangeLabel(rangeStr);
    const labelMap = isAr
      ? { yt: "أتمتة يوتيوب", wa: "أتمتة واتساب", web: "تطوير موقع", app: "تطبيق ويب" }
      : { yt: "YouTube Automation", wa: "WhatsApp Automation", web: "Web Development", app: "Web Apps Dev" };

    setMsgs((prev) => [
      ...prev,
      { id: `u-${Date.now()}`, from: "user", text: labelMap[key] },
      {
        id: `b-${Date.now() + 1}`,
        from: "bot",
        text: isAr ? t.ar : t.en,
        price: rangeStr,
        bullets: isAr ? t.bAr : t.bEn,
        showWaCard: true,
      },
    ]);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const val = input.trim().toLowerCase();
    if (!val) return;
    setMsgs((prev) => [...prev, { id: `u-${Date.now()}`, from: "user", text: input.trim() }]);
    setInput("");

    let key: keyof typeof TOPICS = "wa";
    if (val.includes("yt") || val.includes("youtube") || val.includes("يوتيوب")) key = "yt";
    else if (val.includes("app") || val.includes("saas") || val.includes("portal") || val.includes("تطبيق")) key = "app";
    else if (val.includes("web") || val.includes("site") || val.includes("موقع")) key = "web";

    const t = TOPICS[key];
    const rangeStr = `${formatRegionalPrice(t.standard, currency)} – ${formatRegionalPrice(t.growth, currency)}`;
    setLastRangeLabel(rangeStr);
    setTimeout(() => {
      setMsgs((prev) => [
        ...prev,
        {
          id: `b-${Date.now()}`,
          from: "bot",
          text: isAr ? t.ar : t.en,
          price: rangeStr,
          bullets: isAr ? t.bAr : t.bEn,
          showWaCard: true,
        },
      ]);
    }, 300);
  };

  const waHref = `https://wa.me/${ALIRAZA_WHATSAPP_INTL}?text=${encodeURIComponent(
    `Hi Ali Raza, chatting on AliRaza.io Quick Ask${name ? " — Name: " + name : ""}. Interested in ${lastRangeLabel} (${market === "us" ? "USA/Global" : "Middle East"}).`
  )}`;

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => onOpenChange(false)}
            className="fixed inset-0 z-[55] bg-slate-900/35 sm:bg-slate-900/15"
          />

          <motion.div
            role="dialog"
            aria-label="Ali Raza Instant Reply"
            initial={{ opacity: 0, y: 18, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 18, scale: 0.97 }}
            transition={{ duration: 0.2, ease: EASE_CLEAN }}
            className="fixed z-[60] left-3 right-3 bottom-16 mx-auto max-w-[376px] h-[min(76dvh,540px)] flex flex-col rounded-2xl bg-white border border-[#DFDCD6] shadow-2xl overflow-hidden sm:left-auto sm:right-6 sm:bottom-6 sm:mx-0 sm:w-[372px]"
          >
            <div className="shrink-0 px-4 py-3 bg-[#0A66C2] text-white flex items-center justify-between gap-2">
              <div className="flex items-center gap-2.5 min-w-0">
                <img
                  src={aliAvatar}
                  alt="Ali Raza"
                  className="w-10 h-10 rounded-full object-cover object-top border-2 border-white/80 shrink-0"
                />
                <div className="min-w-0">
                  <div className="text-[13.5px] font-bold leading-tight truncate flex items-center gap-1">
                    <span>{isAr ? "علي رضا · رد فوري" : "Ali Raza · Instant Reply"}</span>
                    <i className="bi bi-patch-check-fill text-[12px] text-emerald-300" />
                  </div>
                  <div className="text-[11px] text-blue-100 truncate">
                    {market === "us" ? `🇺🇸 USA/Global (${currency})` : `🌍 Middle East (${currency})`}
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-1 shrink-0">
                <button
                  type="button"
                  onClick={() =>
                    setMsgs([
                      {
                        id: "reset",
                        from: "bot",
                        text: isAr
                          ? "اختر خدمة بالأسفل وسأعطيك الأسعار الأساسية والمتكاملة."
                          : "Choose a service below for Standard & Full-Service rates.",
                        showWaCard: true,
                      },
                    ])
                  }
                  aria-label="Reset"
                  className="w-7 h-7 rounded-full hover:bg-white/15 flex items-center justify-center cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => onOpenChange(false)}
                  aria-label="Close chat"
                  className="w-7 h-7 rounded-full hover:bg-white/15 flex items-center justify-center cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="flex-1 min-h-0 overflow-y-auto p-3.5 space-y-3 bg-[#F3F2EF]">
              {msgs.map((m) => (
                <div key={m.id} className={`flex flex-col ${m.from === "user" ? "items-end" : "items-start"}`}>
                  <div
                    className={`max-w-[90%] rounded-2xl px-3.5 py-2.5 text-[12.5px] leading-relaxed shadow-sm ${
                      m.from === "user"
                        ? "bg-[#0A66C2] text-white"
                        : "bg-white text-[#0F172A] border border-[#E2E8F0]"
                    }`}
                  >
                    <p>{m.text}</p>
                    {m.price && (
                      <div className="mt-1.5 font-mono font-bold text-[#0A66C2]">
                        {isAr ? "النطاق:" : "Standard – Full:"} {m.price}
                      </div>
                    )}
                    {m.bullets && (
                      <ul className="mt-1.5 space-y-1 text-[12px]">
                        {m.bullets.map((b) => (
                          <li key={b} className="flex items-start gap-1.5">
                            <span className="text-[#16A34A] font-bold">✓</span>
                            <span>{b}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>

                  {m.showWaCard && (
                    <a
                      href={waHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#16A34A] hover:bg-[#15803D] text-white text-[11.5px] font-bold shadow-sm"
                    >
                      <i className="bi bi-whatsapp" />
                      <span>
                        {isAr
                          ? `أكمل مع علي (${ALIRAZA_WHATSAPP_DISPLAY})`
                          : `Continue on WhatsApp (${ALIRAZA_WHATSAPP_DISPLAY})`}
                      </span>
                    </a>
                  )}
                </div>
              ))}
              <div ref={endRef} />
            </div>

            <div className="shrink-0 px-3 pt-2 pb-1.5 bg-white border-t border-[#E2E8F0] flex items-center gap-1.5 overflow-x-auto" style={{ scrollbarWidth: "none" }}>
              {[
                { k: "yt" as const, en: "YouTube Auto", ar: "يوتيوب" },
                { k: "wa" as const, en: "WhatsApp Auto", ar: "واتساب" },
                { k: "web" as const, en: "Web Dev", ar: "مواقع" },
                { k: "app" as const, en: "Web Apps", ar: "تطبيقات" },
              ].map((c) => (
                <button
                  key={c.k}
                  type="button"
                  onClick={() => sendTopic(c.k)}
                  className="shrink-0 px-2.5 py-1 rounded-full bg-[#EFF6FF] hover:bg-[#DBEAFE] text-[#0A66C2] text-[11px] font-bold cursor-pointer"
                >
                  {isAr ? c.ar : c.en}
                </button>
              ))}
            </div>

            <form onSubmit={handleSubmit} className="shrink-0 p-2.5 bg-white border-t border-[#E2E8F0] space-y-1.5">
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder={isAr ? "اسمك (اختياري)..." : "Your name (optional)..."}
                className="li-input w-full px-3 py-1.5 rounded-lg text-[12px]"
              />
              <div className="flex items-center gap-1.5">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder={isAr ? "اسأل عن السعر أو الخدمة..." : "Ask about pricing or scope..."}
                  className="li-input flex-1 min-w-0 px-3 py-2 rounded-lg text-[12.5px]"
                />
                <button
                  type="submit"
                  aria-label="Send"
                  className="w-9 h-9 rounded-lg bg-[#0A66C2] text-white flex items-center justify-center shrink-0 cursor-pointer"
                >
                  <Send className="w-3.5 h-3.5" />
                </button>
              </div>
            </form>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
