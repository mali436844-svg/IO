import { useLanguage } from "../../context/LanguageContext";
import { YouTubeAutomationDemo } from "./YouTubeAutomationDemo";
import { WhatsAppAutomationDemo } from "./WhatsAppAutomationDemo";
import { KuwaitOudStore } from "./KuwaitOudStore";
import { ClientPortalDemo } from "./ClientPortalDemo";

export type DemoSlug = "yt-automation" | "wa-automation" | "web-oud" | "webapp-crm";

export function parseDemoFromLocation(): DemoSlug | null {
  if (typeof window === "undefined") return null;
  try {
    const q = new URLSearchParams(window.location.search).get("demo");
    const h = window.location.hash || "";
    if (q === "yt-automation" || h.includes("/demo/yt-automation")) return "yt-automation";
    if (q === "wa-automation" || h.includes("/demo/wa-automation")) return "wa-automation";
    if (q === "web-oud" || h.includes("/demo/web-oud")) return "web-oud";
    if (q === "webapp-crm" || h.includes("/demo/webapp-crm")) return "webapp-crm";
  } catch {
    return null;
  }
  return null;
}

export function LiveDemoRouter({
  slug,
  onExit,
}: {
  slug: DemoSlug;
  onExit: () => void;
}) {
  const { isAr } = useLanguage();

  return (
    <div className="relative">
      <div className="demo-back-pill fixed bottom-4 left-1/2 -translate-x-1/2 z-[85] flex items-center gap-2.5 px-4 py-2.5 rounded-full bg-[#0F172A]/95 backdrop-blur-xl border border-white/15 shadow-2xl text-white text-[12.5px] font-semibold whitespace-nowrap">
        <button
          type="button"
          onClick={onExit}
          className="hover:text-[#60A5FA] transition-colors flex items-center gap-2 cursor-pointer"
        >
          <i className={`bi ${isAr ? "bi-arrow-right" : "bi-arrow-left"}`} />
          <span>{isAr ? "العودة لملف علي رضا" : "Back to AliRaza.io"}</span>
        </button>
        <span className="w-[1px] h-4 bg-white/20" />
        <span className="font-mono text-[10.5px] text-emerald-400">LIVE DEMO</span>
      </div>

      {slug === "yt-automation" && <YouTubeAutomationDemo />}
      {slug === "wa-automation" && <WhatsAppAutomationDemo />}
      {slug === "web-oud" && <KuwaitOudStore />}
      {slug === "webapp-crm" && <ClientPortalDemo />}
    </div>
  );
}
