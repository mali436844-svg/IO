import { Share2, Languages, Globe2 } from "lucide-react";
import { useLanguage, CurrencyCode } from "../context/LanguageContext";
import { BrandMark } from "./MotionPrimitives";

export type PageKey = "home" | "services" | "stories" | "pricing" | "contact";

interface NavbarProps {
  activePage: PageKey;
  onNavigate: (page: PageKey) => void;
  onShare: () => void;
}

const NAV_ITEMS: { key: PageKey; icon: string; en: string; ar: string }[] = [
  { key: "home", icon: "bi-house-door", en: "Profile", ar: "الرئيسية" },
  { key: "services", icon: "bi-grid", en: "Services", ar: "الخدمات" },
  { key: "stories", icon: "bi-collection-play", en: "Stories", ar: "الأعمال" },
  { key: "pricing", icon: "bi-tag", en: "Pricing", ar: "الأسعار" },
  { key: "contact", icon: "bi-chat-dots", en: "Contact", ar: "تواصل" },
];

export function Navbar({ activePage, onNavigate, onShare }: NavbarProps) {
  const { isAr, toggleLang, currency, setCurrency } = useLanguage();

  const cycleCurrency = () => {
    const order: CurrencyCode[] = ["USD", "KWD", "AED", "SAR"];
    setCurrency(order[(order.indexOf(currency) + 1) % order.length]);
  };

  return (
    <header className="sticky top-0 z-40 bg-white border-b border-[#DFDCD6]">
      <div className="max-w-6xl mx-auto px-3.5 sm:px-6 h-[56px] flex items-center justify-between gap-2">
        {/* Brand */}
        <button
          type="button"
          onClick={() => onNavigate("home")}
          className="flex items-center gap-2 shrink-0 cursor-pointer"
        >
          <BrandMark className="w-8 h-8" />
          <div className="text-start leading-none">
            <div className="text-[14.5px] font-extrabold text-[#0F172A] tracking-tight">
              AliRaza<span className="text-[#0A66C2]">.io</span>
            </div>
            <div className="text-[9.5px] font-medium text-[#64748B] mt-0.5 hidden sm:block">
              {isAr ? "أتمتة · ويب · تطبيقات ويب" : "Automation · Web · Web Apps"}
            </div>
          </div>
        </button>

        {/* Desktop LinkedIn-Style Top Tab Navigation */}
        <nav className="hidden md:flex items-center h-full gap-1">
          {NAV_ITEMS.map((item) => {
            const active = activePage === item.key;
            return (
              <button
                key={item.key}
                type="button"
                onClick={() => onNavigate(item.key)}
                className={`relative h-full px-3.5 flex flex-col items-center justify-center gap-0.5 transition-colors cursor-pointer ${
                  active
                    ? "text-[#0F172A]"
                    : "text-[#64748B] hover:text-[#0F172A]"
                }`}
              >
                <i className={`bi ${item.icon}${active ? "-fill" : ""} text-[15px] ${active ? "text-[#0A66C2]" : ""}`} />
                <span className="text-[11px] font-semibold leading-none">
                  {isAr ? item.ar : item.en}
                </span>
                {active && (
                  <span className="absolute bottom-0 inset-x-1 h-[2.5px] rounded-t-full bg-[#0A66C2]" />
                )}
              </button>
            );
          })}
        </nav>

        {/* Right Compact Controls */}
        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={toggleLang}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full bg-[#F3F2EF] hover:bg-[#E7E5E0] text-[11px] font-bold text-[#0F172A] cursor-pointer transition-colors"
            title="Switch Language EN / AR"
          >
            <Languages className="w-3.5 h-3.5 text-[#0A66C2]" />
            <span>{isAr ? "EN" : "عربي"}</span>
          </button>

          <button
            type="button"
            onClick={cycleCurrency}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full bg-[#F3F2EF] hover:bg-[#E7E5E0] text-[11px] font-mono font-bold text-[#0F172A] cursor-pointer transition-colors"
            title="Switch Currency (USD / KWD / AED / SAR)"
          >
            <Globe2 className="w-3 h-3 text-[#0A66C2]" />
            <span>{currency}</span>
          </button>

          <button
            type="button"
            onClick={onShare}
            aria-label="Share portfolio link"
            className="w-8 h-8 rounded-full bg-[#EFF6FF] hover:bg-[#DBEAFE] text-[#0A66C2] flex items-center justify-center cursor-pointer transition-colors"
          >
            <Share2 className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </header>
  );
}
