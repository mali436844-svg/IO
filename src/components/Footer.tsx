import { useLanguage } from "../context/LanguageContext";
import { ALIRAZA_EMAIL, ALIRAZA_WHATSAPP_DISPLAY, ALIRAZA_WHATSAPP_INTL } from "../utils/whatsapp";
import { PageKey } from "./Navbar";

export function Footer({ onNavigate }: { onNavigate: (p: PageKey) => void }) {
  const { isAr } = useLanguage();

  return (
    <footer className="max-w-6xl mx-auto px-4 sm:px-6 pt-6 pb-20 md:pb-8 text-[12px] text-[#64748B]">
      <div className="border-t border-[#DFDCD6] pt-4 flex flex-col sm:flex-row items-center justify-between gap-3">
        <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-1">
          <span className="font-bold text-[#0F172A]">AliRaza.io</span>
          <button type="button" onClick={() => onNavigate("services")} className="hover:text-[#0A66C2] cursor-pointer">
            {isAr ? "الخدمات" : "Services"}
          </button>
          <button type="button" onClick={() => onNavigate("stories")} className="hover:text-[#0A66C2] cursor-pointer">
            {isAr ? "الأعمال" : "Success Stories"}
          </button>
          <button type="button" onClick={() => onNavigate("pricing")} className="hover:text-[#0A66C2] cursor-pointer">
            {isAr ? "الأسعار" : "Pricing"}
          </button>
          <button type="button" onClick={() => onNavigate("contact")} className="hover:text-[#0A66C2] cursor-pointer">
            {isAr ? "تواصل" : "Contact"}
          </button>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-4 font-mono text-[11.5px]">
          <a href={`mailto:${ALIRAZA_EMAIL}`} className="hover:text-[#0A66C2]">
            {ALIRAZA_EMAIL}
          </a>
          <a
            href={`https://wa.me/${ALIRAZA_WHATSAPP_INTL}`}
            target="_blank"
            rel="noopener noreferrer"
            dir="ltr"
            className="text-[#16A34A] font-semibold hover:underline"
          >
            {ALIRAZA_WHATSAPP_DISPLAY}
          </a>
        </div>
      </div>
    </footer>
  );
}
