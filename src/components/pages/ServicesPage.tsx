import { useLanguage } from "../../context/LanguageContext";
import { CORE_SERVICES, formatRegionalPrice } from "../../data/content";
import { ALIRAZA_WHATSAPP_INTL } from "../../utils/whatsapp";
import { PageKey } from "../Navbar";

interface ServicesPageProps {
  onNavigate: (page: PageKey) => void;
  onSelectServiceForContact: (serviceName: string) => void;
}

export function ServicesPage({ onNavigate, onSelectServiceForContact }: ServicesPageProps) {
  const { isAr, currency } = useLanguage();

  return (
    <div className="space-y-4">
      <div className="li-card rounded-2xl p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <span className="text-[11px] font-mono uppercase tracking-wider text-[#0A66C2] font-bold">
            {isAr ? "الخدمات المتخصصة" : "Focused Executive Services"}
          </span>
          <h1 className="text-[22px] sm:text-[26px] font-extrabold text-[#0F172A] mt-0.5">
            {isAr
              ? "أتمتة، مواقع إلكترونية، وتطبيقات ويب."
              : "Automation, Web Dev & Web Apps."}
          </h1>
        </div>
        <button
          type="button"
          onClick={() => onNavigate("stories")}
          className="w-fit px-4 py-2 rounded-full bg-[#EFF6FF] hover:bg-[#DBEAFE] text-[#0A66C2] text-[12.5px] font-bold cursor-pointer"
        >
          {isAr ? "شاهد أمثلة حقيقية ←" : "See Real Proof →"}
        </button>
      </div>

      <div className="row g-4">
        {CORE_SERVICES.map((service) => {
          const title = isAr ? service.title.ar : service.title.en;
          const waHref = `https://wa.me/${ALIRAZA_WHATSAPP_INTL}?text=${encodeURIComponent(
            `Hi Ali Raza, I'm interested in ${service.title.en} (starting ${formatRegionalPrice(service.startingPrices, currency)}). Can we discuss scope?`
          )}`;

          return (
            <div key={service.id} className="col-12 col-md-6 flex">
              <div className="li-card li-card-hover rounded-2xl p-5 sm:p-6 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-start justify-between gap-3 mb-3.5">
                    <div className={`w-11 h-11 rounded-xl ${service.accentBg} ${service.accentText} flex items-center justify-center text-[20px]`}>
                      <i className={`bi ${service.icon}`} />
                    </div>
                    <span className="px-2.5 py-1 rounded-full bg-[#F1F5F9] text-[#475569] text-[11px] font-mono font-semibold">
                      {isAr ? service.timeline.ar : service.timeline.en}
                    </span>
                  </div>

                  <h2 className="text-[19px] font-extrabold text-[#0F172A] mb-1.5">
                    {title}
                  </h2>
                  <p className="text-[13.5px] text-[#475569] leading-[1.6] mb-4">
                    {isAr ? service.summary.ar : service.summary.en}
                  </p>

                  <ul className="space-y-2 mb-5">
                    {service.deliverables.map((d) => (
                      <li key={d.en} className="flex items-start gap-2 text-[13px] text-[#1E293B]">
                        <i className="bi bi-check-circle-fill text-[#0A66C2] text-[13px] mt-0.5 shrink-0" />
                        <span>{isAr ? d.ar : d.en}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-4 border-t border-[#E2E8F0]">
                  <div className="flex items-baseline justify-between mb-3">
                    <div>
                      <span className="text-[11px] text-[#64748B] block">
                        {isAr ? "تبدأ التكلفة من" : "Starting from"}
                      </span>
                      <span className="text-[20px] font-extrabold font-mono text-[#0F172A]">
                        {formatRegionalPrice(service.startingPrices, currency)}
                      </span>
                    </div>
                    <a
                      href={`#/demo/${service.demoSlug}`}
                      className="text-[12px] font-bold text-[#0A66C2] hover:underline"
                    >
                      {isAr ? "تجربة النموذج الحي ↗" : "Live Demo ↗"}
                    </a>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => onSelectServiceForContact(title)}
                      className="py-2.5 px-3 rounded-full bg-[#0A66C2] hover:bg-[#004182] text-white text-[12.5px] font-bold cursor-pointer transition-colors"
                    >
                      {isAr ? "طلب عبر النموذج" : "Request Scope"}
                    </button>
                    <a
                      href={waHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="py-2.5 px-3 rounded-full bg-[#16A34A] hover:bg-[#15803D] text-white text-[12.5px] font-bold flex items-center justify-center gap-1.5 transition-colors"
                    >
                      <i className="bi bi-whatsapp" />
                      <span>WhatsApp</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
