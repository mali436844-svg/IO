import { Share2 } from "lucide-react";
import aliPortrait from "../../assets/ali-raza-portrait.jpg";
import { useLanguage } from "../../context/LanguageContext";
import { CORE_SERVICES, formatRegionalPrice } from "../../data/content";
import { ALIRAZA_EMAIL, ALIRAZA_WHATSAPP_DISPLAY, ALIRAZA_WHATSAPP_INTL } from "../../utils/whatsapp";
import { PageKey } from "../Navbar";

interface ProfileHomePageProps {
  onNavigate: (page: PageKey) => void;
  onSharePortfolio: () => void;
}

export function ProfileHomePage({ onNavigate, onSharePortfolio }: ProfileHomePageProps) {
  const { isAr, currency } = useLanguage();

  return (
    <div className="space-y-4">
      {/* Main LinkedIn-Style Executive Profile Card */}
      <section className="li-card rounded-2xl overflow-hidden">
        {/* Clean Subtle Architectural Blue Banner */}
        <div
          className="h-24 sm:h-28 relative z-0"
          style={{
            background:
              "linear-gradient(125deg, #0A66C2 0%, #004182 55%, #0F172A 100%)",
          }}
        >
          <div className="absolute inset-0 opacity-15" style={{
            backgroundImage:
              "linear-gradient(to right, #fff 1px, transparent 1px), linear-gradient(to bottom, #fff 1px, transparent 1px)",
            backgroundSize: "36px 36px",
          }} />
          <div className="absolute top-3 end-3 flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/15 backdrop-blur-md border border-white/25 text-white text-[11px] font-semibold">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
            <span>{isAr ? "متاح لمشاريع جديدة" : "Open to Projects"}</span>
          </div>
        </div>

        {/* Overlapping Portrait + Profile Info */}
        <div className="px-5 sm:px-7 pb-5 relative z-10">
          <div className="flex flex-wrap items-end justify-between gap-3 -mt-12 sm:-mt-14 mb-3">
            <img
              src={aliPortrait}
              alt="Ali Raza — Automation, Web & Web Apps Developer"
              className="relative z-20 w-24 h-24 sm:w-28 sm:h-28 rounded-full object-cover object-top border-4 border-white shadow-md bg-white"
            />
            <div className="flex items-center gap-2 pt-2">
              <button
                type="button"
                onClick={onSharePortfolio}
                className="px-3 py-1.5 rounded-full border border-[#CBD5E1] hover:bg-[#F8FAFC] text-[12px] font-semibold text-[#334155] inline-flex items-center gap-1.5 cursor-pointer"
              >
                <Share2 className="w-3.5 h-3.5 text-[#0A66C2]" />
                <span>{isAr ? "مشاركة" : "Share Link"}</span>
              </button>
              <a
                href={`https://wa.me/${ALIRAZA_WHATSAPP_INTL}?text=${encodeURIComponent(
                  isAr
                    ? "مرحباً علي رضا، أتواصل معك من ملفك الرسمي AliRaza.io"
                    : "Hi Ali Raza, connecting from your AliRaza.io LinkedIn portfolio."
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-1.5 rounded-full bg-[#16A34A] hover:bg-[#15803D] text-white text-[12px] font-bold inline-flex items-center gap-1.5 transition-colors"
              >
                <i className="bi bi-whatsapp" />
                <span>{isAr ? "واتساب مباشر" : "WhatsApp"}</span>
              </a>
            </div>
          </div>

          <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-5">
            <div className="max-w-2xl">
              <div className="flex items-center gap-2">
                <h1 className="text-[24px] sm:text-[28px] font-extrabold tracking-tight text-[#0F172A]">
                  {isAr ? "علي رضا" : "Ali Raza"}
                </h1>
                <i className="bi bi-patch-check-fill text-[#0A66C2] text-[18px]" title="Verified" />
              </div>

              <p className="text-[15px] sm:text-[16px] font-semibold text-[#1E293B] mt-1">
                {isAr
                  ? "أتمتة يوتيوب وواتساب · تطوير المواقع الإلكترونية · تطوير تطبيقات الويب"
                  : "YouTube & WhatsApp Automation · Web Development · Web Apps Development"}
              </p>

              <p className="text-[13.5px] sm:text-[14px] text-[#475569] leading-[1.6] mt-2.5 max-w-xl">
                {isAr
                  ? "أساعد الرؤساء التنفيذيين والشركات على زيادة المبيعات وتوفير الوقت عبر أنظمة أتمتة ذكية ومواقع سريعة وتطبيقات ويب عملية بأسعار واضحة ومناسبة."
                  : "Helping CEOs, founders, and growing teams save time and increase revenue with automated YouTube & WhatsApp systems, fast websites, and custom web apps — at transparent, ROI-focused pricing."}
              </p>

              <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[12.5px] text-[#64748B]">
                <span className="inline-flex items-center gap-1">
                  <i className="bi bi-geo-alt text-[#0A66C2]" />
                  {isAr ? "عمل عن بُعد · عملاء في الخليج والعالم" : "Remote · Serving GCC & Worldwide"}
                </span>
                <a href={`mailto:${ALIRAZA_EMAIL}`} className="hover:text-[#0A66C2] font-mono text-[12px]">
                  {ALIRAZA_EMAIL}
                </a>
                <span dir="ltr" className="font-mono text-[12px] text-[#16A34A] font-semibold">
                  {ALIRAZA_WHATSAPP_DISPLAY}
                </span>
              </div>
            </div>

            {/* Clean Compact Metrics Box */}
            <div className="grid grid-cols-3 lg:grid-cols-1 gap-2 shrink-0 lg:w-52">
              <div className="rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] px-2.5 py-2 flex flex-col items-center lg:flex-row lg:items-center lg:justify-between">
                <span className="text-[10.5px] sm:text-[11px] text-[#64748B] whitespace-nowrap">{isAr ? "أتمتة" : "Automations"}</span>
                <span className="text-[15px] sm:text-[16px] font-extrabold font-mono text-[#0A66C2] whitespace-nowrap">45+</span>
              </div>
              <div className="rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] px-2.5 py-2 flex flex-col items-center lg:flex-row lg:items-center lg:justify-between">
                <span className="text-[10.5px] sm:text-[11px] text-[#64748B] whitespace-nowrap">{isAr ? "مواقع وتطبيقات" : "Web & Apps"}</span>
                <span className="text-[15px] sm:text-[16px] font-extrabold font-mono text-[#0F172A] whitespace-nowrap">60+</span>
              </div>
              <div className="rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] px-2.5 py-2 flex flex-col items-center lg:flex-row lg:items-center lg:justify-between">
                <span className="text-[10.5px] sm:text-[11px] text-[#64748B] whitespace-nowrap">{isAr ? "سرعة الرد" : "Avg. Reply"}</span>
                <span className="text-[15px] sm:text-[16px] font-extrabold font-mono text-[#16A34A] whitespace-nowrap">&lt;4 hrs</span>
              </div>
            </div>
          </div>

          {/* Primary Page-Switch CTA Row */}
          <div className="mt-5 pt-4 border-t border-[#E2E8F0] flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => onNavigate("stories")}
              className="px-5 py-2.5 rounded-full bg-[#0A66C2] hover:bg-[#004182] text-white text-[13.5px] font-bold transition-colors cursor-pointer"
            >
              {isAr ? "إثباتات محادثات العملاء (6)" : "Client Chat Proof (6)"}
            </button>
            <button
              type="button"
              onClick={() => onNavigate("pricing")}
              className="px-5 py-2.5 rounded-full border border-[#0A66C2] text-[#0A66C2] hover:bg-[#EFF6FF] text-[13.5px] font-bold transition-colors cursor-pointer"
            >
              {isAr ? "استعرض الأسعار المناسبة" : "View Pricing"}
            </button>
            <button
              type="button"
              onClick={() => onNavigate("contact")}
              className="px-5 py-2.5 rounded-full bg-[#F3F2EF] hover:bg-[#E7E5E0] text-[#0F172A] text-[13.5px] font-semibold transition-colors cursor-pointer"
            >
              {isAr ? "ابدأ مشروعك" : "Book / Contact"}
            </button>
          </div>
        </div>
      </section>

      {/* Core Offer Snapshot — fits cleanly on 1 single executive desktop screen */}
      <section className="li-card rounded-2xl p-5">
        <div className="flex items-center justify-between gap-2 mb-3.5">
          <h2 className="text-[15.5px] font-bold text-[#0F172A]">
            {isAr ? "الخدمات الرئيسية" : "What I Build"}
          </h2>
          <button
            type="button"
            onClick={() => onNavigate("services")}
            className="text-[12.5px] font-semibold text-[#0A66C2] hover:underline cursor-pointer"
          >
            {isAr ? "عرض كل التفاصيل ←" : "See all details →"}
          </button>
        </div>

        <div className="row g-3">
          {CORE_SERVICES.map((s) => (
            <div key={s.id} className="col-12 col-sm-6 col-lg-3 flex">
              <button
                type="button"
                onClick={() => onNavigate("stories")}
                className="flex-1 text-start rounded-xl border border-[#E2E8F0] hover:border-[#0A66C2]/50 bg-[#FAFAFA] hover:bg-white p-3.5 transition-all cursor-pointer flex flex-col justify-between"
              >
                <div>
                  <div className={`w-9 h-9 rounded-lg ${s.accentBg} ${s.accentText} flex items-center justify-center mb-2`}>
                    <i className={`bi ${s.icon} text-[17px]`} />
                  </div>
                  <div className="font-bold text-[14px] text-[#0F172A] leading-snug">
                    {isAr ? s.title.ar : s.title.en}
                  </div>
                  <p className="text-[11.5px] text-[#64748B] mt-1 leading-snug">
                    {isAr ? s.tagline.ar : s.tagline.en}
                  </p>
                </div>
                <div className="mt-2.5 pt-2 border-t border-[#E2E8F0] flex items-center justify-between text-[11.5px]">
                  <span className="font-mono font-bold text-[#0A66C2]">
                    {isAr ? "من" : "From"} {formatRegionalPrice(s.startingPrices, currency)}
                  </span>
                  <span className="text-[#0A66C2] font-semibold">{isAr ? "الأعمال ←" : "Proof →"}</span>
                </div>
              </button>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
