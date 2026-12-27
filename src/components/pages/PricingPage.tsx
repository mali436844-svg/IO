import { useState } from "react";
import { useLanguage, CurrencyCode } from "../../context/LanguageContext";
import {
  PRICING_PACKAGES,
  PricingTierKey,
  AUDIT_PRICE,
  CURRENCIES,
  formatRegionalPrice,
} from "../../data/content";
import { ALIRAZA_WHATSAPP_INTL } from "../../utils/whatsapp";

export function PricingPage() {
  const { isAr, currency, setCurrency, market, setMarket, detectedHint } = useLanguage();
  const [tier, setTier] = useState<PricingTierKey>("standard");

  const visiblePackages = PRICING_PACKAGES.filter((p) => p.tier === tier);
  const auditStr = formatRegionalPrice(AUDIT_PRICE, currency);

  return (
    <div className="space-y-4">
      {/* Header with Auto-Detected Market Banner + Region & Tier Switchers */}
      <div className="li-card rounded-2xl p-5 sm:p-6 space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-[#EFF6FF] text-[#0A66C2] text-[11px] font-bold mb-2">
              <i className="bi bi-geo-alt-fill" />
              <span>
                {market === "us"
                  ? isAr
                    ? `عرض أسعار السوق الأمريكي والعالمي (${currency})`
                    : `USA / Global Pricing (${currency})`
                  : isAr
                  ? `عرض أسعار الشرق الأوسط المناسبة (${CURRENCIES[currency].regionLabel})`
                  : `Middle East Pricing (${CURRENCIES[currency].regionLabel} · ${currency})`}
              </span>
              {detectedHint !== "USA / Global" && (
                <span className="text-[10px] font-normal text-[#475569]">· auto</span>
              )}
            </div>

            <h1 className="text-[22px] sm:text-[26px] font-extrabold text-[#0F172A]">
              {isAr
                ? "أسعار عادلة وواضحة لكل من أمريكا والخليج."
                : "Reasonable Pricing Calibrated for USA & Middle East."}
            </h1>
            <p className="text-[13px] text-[#64748B] mt-1">
              {isAr
                ? "ابدأ بالباقة الأساسية بسعر مناسب، أو اختر الباقة المتكاملة للشركات الكبرى."
                : "Start lean with Standard packages to get quick ROI, or choose Full-Service for turnkey execution."}
            </p>
          </div>

          {/* Market Toggle: USA / Global vs Middle East */}
          <div className="flex flex-col items-start md:items-end gap-2 shrink-0">
            <div className="inline-flex p-1 rounded-full bg-[#F3F2EF]">
              <button
                type="button"
                onClick={() => setMarket("us")}
                className={`px-3.5 py-1.5 rounded-full text-[12px] font-bold cursor-pointer transition-colors ${
                  market === "us" ? "bg-[#0F172A] text-white" : "text-[#475569]"
                }`}
              >
                🇺🇸 {isAr ? "أمريكا / عالمي" : "USA / Global"}
              </button>
              <button
                type="button"
                onClick={() => setMarket("mena")}
                className={`px-3.5 py-1.5 rounded-full text-[12px] font-bold cursor-pointer transition-colors ${
                  market === "mena" ? "bg-[#0F172A] text-white" : "text-[#475569]"
                }`}
              >
                🌍 {isAr ? "الشرق الأوسط" : "Middle East"}
              </button>
            </div>

            {/* Currency Pills */}
            <div className="inline-flex items-center gap-1">
              {(["USD", "KWD", "AED", "SAR"] as CurrencyCode[]).map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setCurrency(c)}
                  className={`px-2.5 py-1 rounded-md text-[11px] font-mono font-bold cursor-pointer transition-colors ${
                    currency === c
                      ? "bg-[#0A66C2] text-white"
                      : "bg-[#F1F5F9] text-[#475569] hover:bg-[#E2E8F0]"
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Standard vs Full-Service Toggle */}
        <div className="pt-3.5 border-t border-[#E2E8F0] flex flex-wrap items-center justify-between gap-3">
          <div className="inline-flex p-1 rounded-full bg-[#F3F2EF]">
            <button
              type="button"
              onClick={() => setTier("standard")}
              className={`px-4 py-1.5 rounded-full text-[12.5px] font-bold cursor-pointer transition-colors ${
                tier === "standard" ? "bg-[#0A66C2] text-white" : "text-[#475569]"
              }`}
            >
              {isAr ? "الباقة الأساسية (بداية سريعة)" : "Standard (Best to Start)"}
            </button>
            <button
              type="button"
              onClick={() => setTier("growth")}
              className={`px-4 py-1.5 rounded-full text-[12.5px] font-bold cursor-pointer transition-colors ${
                tier === "growth" ? "bg-[#0A66C2] text-white" : "text-[#475569]"
              }`}
            >
              {isAr ? "الباقة المتكاملة (للشركات)" : "Full-Service (Scale & SLA)"}
            </button>
          </div>

          <span className="text-[12px] text-[#64748B] font-medium">
            <i className="bi bi-check2-circle text-[#16A34A] me-1" />
            {isAr ? "٥٠٪ للبدء · ٥٠٪ عند التسليم والموافقة" : "50% to start · 50% on delivery & approval"}
          </span>
        </div>
      </div>

      {/* Balanced 2×2 Pricing Cards Grid */}
      <div className="row g-3">
        {visiblePackages.map((pkg) => {
          const priceStr = formatRegionalPrice(pkg.prices, currency);
          const marketLabel = market === "us" ? "USA/Global" : `Middle East (${currency})`;
          const waHref = `https://wa.me/${ALIRAZA_WHATSAPP_INTL}?text=${encodeURIComponent(
            `Hi Ali Raza, I want the "${pkg.title.en}" (${pkg.tier === "standard" ? "Standard" : "Full-Service"}) package at ${priceStr} [${marketLabel}]. Please confirm timeline.`
          )}`;

          return (
            <div key={pkg.id} className="col-12 col-md-6 flex">
              <div
                className={`rounded-2xl p-5 flex-1 flex flex-col justify-between transition-all ${
                  pkg.featured
                    ? "bg-white border-2 border-[#0A66C2] shadow-[0_12px_32px_-14px_rgba(10,102,194,0.24)]"
                    : "li-card li-card-hover"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2.5">
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold whitespace-nowrap ${
                        pkg.featured ? "bg-[#0A66C2] text-white" : "bg-[#F1F5F9] text-[#475569]"
                      }`}
                    >
                      {isAr ? pkg.tag.ar : pkg.tag.en}
                    </span>
                    <span className="text-[11px] font-mono text-[#64748B] whitespace-nowrap">
                      {isAr ? pkg.turnaround.ar : pkg.turnaround.en}
                    </span>
                  </div>

                  <h2 className="text-[18px] font-extrabold text-[#0F172A] leading-snug">
                    {isAr ? pkg.title.ar : pkg.title.en}
                  </h2>
                  <p className="text-[12.5px] text-[#64748B] mt-1 mb-4 leading-snug">
                    {isAr ? pkg.desc.ar : pkg.desc.en}
                  </p>

                  <div className="pb-4 mb-4 border-b border-[#E2E8F0]">
                    <div className="flex items-baseline gap-2 flex-wrap">
                      <span className="text-[30px] font-extrabold font-mono text-[#0F172A] tracking-tight">
                        {priceStr}
                      </span>
                      <span className="text-[11.5px] font-medium text-[#64748B]">
                        {isAr ? pkg.billing.ar : pkg.billing.en}
                      </span>
                    </div>
                    {pkg.retainerNote && (
                      <div className="text-[11px] text-[#0A66C2] font-semibold mt-1">
                        {isAr ? pkg.retainerNote.ar : pkg.retainerNote.en}
                      </div>
                    )}
                  </div>

                  <ul className="space-y-2.5 mb-5">
                    {pkg.features.map((f) => (
                      <li key={f.en} className="flex items-start gap-2 text-[12.5px] text-[#1E293B]">
                        <i className="bi bi-check2 text-[#16A34A] text-[15px] leading-none mt-0.5 shrink-0" />
                        <span>{isAr ? f.ar : f.en}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <a
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`w-full py-2.5 px-3 rounded-full text-[13px] font-bold flex items-center justify-center gap-1.5 transition-colors ${
                    pkg.featured
                      ? "bg-[#16A34A] hover:bg-[#15803D] text-white"
                      : "bg-[#0F172A] hover:bg-[#0A66C2] text-white"
                  }`}
                >
                  <i className="bi bi-whatsapp" />
                  <span>
                    {isAr ? `ابدأ عبر واتساب (${priceStr})` : `Start on WhatsApp (${priceStr})`}
                  </span>
                </a>
              </div>
            </div>
          );
        })}
      </div>

      {/* Low-Friction Paid Entry Audit Strip (Great for cold LinkedIn CEOs!) */}
      <div className="li-card rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-gradient-to-r from-white to-[#F8FAFC]">
        <div>
          <div className="inline-flex items-center gap-1.5 text-[11px] font-mono font-bold text-[#0A66C2] uppercase mb-1">
            <i className="bi bi-stars" />
            <span>{isAr ? "اختبار سريع بدون مخاطرة" : "Low-Risk First Step"}</span>
          </div>
          <h3 className="text-[16px] font-extrabold text-[#0F172A]">
            {isAr
              ? `جلسة تدقيق وخطة عمل كاملة — ${auditStr}`
              : `System Audit & Roadmap Call — ${auditStr}`}
          </h3>
          <p className="text-[12.5px] text-[#475569] mt-0.5">
            {isAr
              ? "نراجع وضعك ونضع لك خطة الأتمتة أو الموقع — ويُخصم المبلغ بالكامل 100% عند بدء أي مشروع."
              : "1-on-1 architecture review with a written action plan. 100% credited toward any project you start."}
          </p>
        </div>

        <a
          href={`https://wa.me/${ALIRAZA_WHATSAPP_INTL}?text=${encodeURIComponent(
            `Hi Ali Raza, I'd like to book the System Audit & Roadmap Call (${auditStr}, 100% credited toward the project).`
          )}`}
          target="_blank"
          rel="noopener noreferrer"
          className="shrink-0 px-5 py-2.5 rounded-full bg-[#0A66C2] hover:bg-[#004182] text-white text-[13px] font-bold inline-flex items-center justify-center gap-1.5 transition-colors"
        >
          <i className="bi bi-whatsapp" />
          <span>{isAr ? "احجز التدقيق" : "Book Audit"}</span>
        </a>
      </div>
    </div>
  );
}
