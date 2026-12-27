import { useState, useEffect, useCallback } from "react";
import { MotionConfig, AnimatePresence, motion } from "framer-motion";
import { LanguageProvider, useLanguage } from "./context/LanguageContext";
import { Navbar, PageKey } from "./components/Navbar";
import { Footer } from "./components/Footer";
import { ShareModal } from "./components/ShareModal";
import { AiChatWidget } from "./components/AiChatWidget";
import { ProfileHomePage } from "./components/pages/ProfileHomePage";
import { ServicesPage } from "./components/pages/ServicesPage";
import { StoriesPage } from "./components/pages/StoriesPage";
import { PricingPage } from "./components/pages/PricingPage";
import { ContactPage } from "./components/pages/ContactPage";
import {
  LiveDemoRouter,
  parseDemoFromLocation,
  DemoSlug,
} from "./components/demos/LiveDemoRouter";
import { getRealPortfolioUrl } from "./data/caseStudies";
import { EASE_CLEAN } from "./components/MotionPrimitives";

function parsePageFromHash(): PageKey {
  if (typeof window === "undefined") return "home";
  const h = (window.location.hash || "").toLowerCase();
  if (h.startsWith("#/services")) return "services";
  if (h.startsWith("#/stories")) return "stories";
  if (h.startsWith("#/pricing")) return "pricing";
  if (h.startsWith("#/contact")) return "contact";
  return "home";
}

const MOBILE_TABS: { key: PageKey; icon: string; en: string; ar: string }[] = [
  { key: "home", icon: "bi-house-door", en: "Profile", ar: "الرئيسية" },
  { key: "services", icon: "bi-grid", en: "Services", ar: "الخدمات" },
  { key: "stories", icon: "bi-collection-play", en: "Proof", ar: "الأعمال" },
  { key: "pricing", icon: "bi-tag", en: "Pricing", ar: "الأسعار" },
  { key: "contact", icon: "bi-chat-dots", en: "Contact", ar: "تواصل" },
];

function AppShell() {
  const { isAr } = useLanguage();
  const [activeDemo, setActiveDemo] = useState<DemoSlug | null>(() => parseDemoFromLocation());
  const [activePage, setActivePage] = useState<PageKey>(() => parsePageFromHash());
  const [contactPreset, setContactPreset] = useState<string>("");
  const [chatOpen, setChatOpen] = useState(false);
  const [shareData, setShareData] = useState<{
    url: string;
    title: string;
    description?: string;
  } | null>(null);

  useEffect(() => {
    const sync = () => {
      const demo = parseDemoFromLocation();
      setActiveDemo(demo);
      if (!demo) {
        setActivePage(parsePageFromHash());
      }
      window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
    };
    window.addEventListener("hashchange", sync);
    window.addEventListener("popstate", sync);
    return () => {
      window.removeEventListener("hashchange", sync);
      window.removeEventListener("popstate", sync);
    };
  }, []);

  const navigate = useCallback((page: PageKey) => {
    setActiveDemo(null);
    setActivePage(page);
    try {
      window.location.hash = page === "home" ? "" : `#/${page}`;
    } catch {
      // ignore
    }
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  }, []);

  const handleExitDemo = useCallback(() => {
    try {
      window.history.pushState({}, "", `${window.location.pathname}#/stories`);
    } catch {
      window.location.hash = "#/stories";
    }
    setActiveDemo(null);
    setActivePage("stories");
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  }, []);

  const handleSelectServiceForContact = (serviceTitle: string) => {
    setContactPreset(serviceTitle);
    navigate("contact");
  };

  const handleSharePortfolio = () => {
    const pageHash = activePage === "home" ? "" : `#/${activePage}`;
    setShareData({
      url: `${getRealPortfolioUrl()}${pageHash}`,
      title: isAr
        ? "علي رضا — أتمتة يوتيوب وواتساب، تطوير المواقع وتطبيقات الويب"
        : "Ali Raza — YouTube & WhatsApp Automation, Web & Web Apps",
      description: isAr
        ? "شاهد الأعمال الحقيقية والأسعار المناسبة وتواصل مباشرة عبر واتساب."
        : "Clean LinkedIn portfolio with real screenshots, transparent pricing & direct WhatsApp.",
    });
  };

  if (activeDemo) {
    return <LiveDemoRouter slug={activeDemo} onExit={handleExitDemo} />;
  }

  return (
    <div className="min-h-screen bg-[#F3F2EF] text-[#0F172A] font-localized antialiased flex flex-col">
      <Navbar
        activePage={activePage}
        onNavigate={navigate}
        onShare={handleSharePortfolio}
      />

      <main className="flex-1 w-full max-w-6xl mx-auto px-3.5 sm:px-6 pt-4 sm:pt-6">
        <AnimatePresence mode="wait">
          <motion.div
            key={activePage}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2, ease: EASE_CLEAN }}
          >
            {activePage === "home" && (
              <ProfileHomePage
                onNavigate={navigate}
                onSharePortfolio={handleSharePortfolio}
              />
            )}
            {activePage === "services" && (
              <ServicesPage
                onNavigate={navigate}
                onSelectServiceForContact={handleSelectServiceForContact}
              />
            )}
            {activePage === "stories" && (
              <StoriesPage
                onNavigate={navigate}
                onShare={(url, title, description) => setShareData({ url, title, description })}
              />
            )}
            {activePage === "pricing" && <PricingPage />}
            {activePage === "contact" && (
              <ContactPage
                presetService={contactPreset}
                onSharePortfolio={handleSharePortfolio}
              />
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      <Footer onNavigate={navigate} />

      {/* Desktop Floating Instant Reply Trigger */}
      {!chatOpen && (
        <button
          type="button"
          onClick={() => setChatOpen(true)}
          className="hidden md:inline-flex fixed bottom-5 end-5 z-40 items-center gap-2 px-4 py-2.5 rounded-full bg-white hover:bg-[#F8FAFC] border border-[#CBD5E1] text-[#0F172A] text-[13px] font-bold shadow-lg cursor-pointer transition-transform hover:scale-105"
        >
          <span className="w-2 h-2 rounded-full bg-[#16A34A]" />
          <i className="bi bi-whatsapp text-[#16A34A] text-[15px]" />
          <span>{isAr ? "رد فوري" : "Quick Ask"}</span>
        </button>
      )}

      {/* Mobile LinkedIn-Style Fixed Bottom Tab Bar */}
      <nav
        aria-label="Page navigation"
        className="md:hidden fixed inset-x-0 bottom-0 z-40 bg-white border-t border-[#DFDCD6] px-1 pt-1.5 pb-[max(6px,env(safe-area-inset-bottom))]"
      >
        <div className="grid grid-cols-5">
          {MOBILE_TABS.map((tab) => {
            const active = activePage === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                onClick={() => navigate(tab.key)}
                className={`flex flex-col items-center justify-center py-1 rounded-lg cursor-pointer ${
                  active ? "text-[#0A66C2]" : "text-[#64748B]"
                }`}
              >
                <i className={`bi ${tab.icon}${active ? "-fill" : ""} text-[17px] leading-none`} />
                <span className="text-[10px] font-semibold mt-1">
                  {isAr ? tab.ar : tab.en}
                </span>
              </button>
            );
          })}
        </div>
      </nav>

      <AiChatWidget open={chatOpen} onOpenChange={setChatOpen} />

      <ShareModal
        open={Boolean(shareData)}
        shareUrl={shareData?.url ?? getRealPortfolioUrl()}
        shareTitle={shareData?.title ?? "AliRaza.io"}
        shareDescription={shareData?.description}
        onClose={() => setShareData(null)}
      />
    </div>
  );
}

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <LanguageProvider>
        <AppShell />
      </LanguageProvider>
    </MotionConfig>
  );
}

export default App;
