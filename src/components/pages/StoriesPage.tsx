import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Share2, Play, ExternalLink, X, Maximize2 } from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";
import { CLIENT_PROOF_STORIES, ClientProofStory } from "../../data/clientProofs";
import { SUCCESS_STORIES, SuccessStory, getRealDemoUrl } from "../../data/caseStudies";
import { ChatProofCard } from "../ChatProofCard";
import { ALIRAZA_WHATSAPP_INTL } from "../../utils/whatsapp";
import { EASE_CLEAN } from "../MotionPrimitives";
import { PageKey } from "../Navbar";

interface StoriesPageProps {
  onShare: (url: string, title: string, desc?: string) => void;
  onNavigate: (page: PageKey) => void;
}

type ProofFilter = "All" | "whatsapp" | "instagram" | "Arabic" | "US";

export function StoriesPage({ onShare, onNavigate }: StoriesPageProps) {
  const { isAr } = useLanguage();
  const [sectionTab, setSectionTab] = useState<"proofs" | "builds">("proofs");
  const [proofFilter, setProofFilter] = useState<ProofFilter>("All");
  const [activeProof, setActiveProof] = useState<ClientProofStory | null>(null);
  const [activeBuild, setActiveBuild] = useState<SuccessStory | null>(null);
  const [buildMode, setBuildMode] = useState<"desktop" | "mobile">("desktop");

  const filteredProofs =
    proofFilter === "All"
      ? CLIENT_PROOF_STORIES
      : proofFilter === "whatsapp" || proofFilter === "instagram"
      ? CLIENT_PROOF_STORIES.filter((p) => p.platform === proofFilter)
      : CLIENT_PROOF_STORIES.filter((p) => p.region === proofFilter);

  return (
    <div className="space-y-4">
      {/* Clean Page Header */}
      <div className="li-card rounded-2xl p-5 sm:p-6 space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div>
            <span className="text-[11px] font-mono uppercase tracking-wider text-[#0A66C2] font-bold">
              {isAr ? "قصص نجاح حقيقية · عملاء الخليج وأمريكا" : "Real Client Feedback · Arabic & US Clients"}
            </span>
            <h1 className="text-[22px] sm:text-[26px] font-extrabold text-[#0F172A] mt-0.5">
              {isAr
                ? "إثباتات محادثات واتساب وإنستغرام من عملاء فعليين."
                : "WhatsApp & Instagram Proof From Happy Clients."}
            </h1>
            <p className="text-[13px] text-[#64748B] mt-1">
              {isAr
                ? "6 قصص نجاح موثقة بالمحادثات من دبي والكويت والرياض وأوستن وميامي وسان دييغو."
                : "6 verified feedback stories across Dubai, Kuwait, Riyadh, Austin, Miami & San Diego."}
            </p>
          </div>

          {/* Primary Switch: Client Chat Proofs (default) vs Live Interactive Builds */}
          <div className="inline-flex p-1 rounded-full bg-[#F3F2EF] shrink-0 w-fit">
            <button
              type="button"
              onClick={() => setSectionTab("proofs")}
              className={`px-3.5 py-1.5 rounded-full text-[12px] font-bold cursor-pointer transition-colors ${
                sectionTab === "proofs" ? "bg-[#0A66C2] text-white" : "text-[#475569]"
              }`}
            >
              {isAr ? "محادثات العملاء (6)" : "Client Chats (6)"}
            </button>
            <button
              type="button"
              onClick={() => setSectionTab("builds")}
              className={`px-3.5 py-1.5 rounded-full text-[12px] font-bold cursor-pointer transition-colors ${
                sectionTab === "builds" ? "bg-[#0A66C2] text-white" : "text-[#475569]"
              }`}
            >
              {isAr ? "أنظمة تفاعلية (4)" : "Live Systems (4)"}
            </button>
          </div>
        </div>

        {/* Sub-filters for Client Proofs */}
        {sectionTab === "proofs" && (
          <div className="pt-3 border-t border-[#E2E8F0] flex items-center gap-1.5 flex-wrap">
            {(
              [
                { id: "All", en: "All Stories (6)", ar: "الكل (6)" },
                { id: "whatsapp", en: "WhatsApp Proof", ar: "واتساب" },
                { id: "instagram", en: "Instagram DM", ar: "إنستغرام" },
                { id: "Arabic", en: "Arabic / GCC", ar: "عملاء الخليج" },
                { id: "US", en: "US Clients", ar: "عملاء أمريكا" },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setProofFilter(tab.id)}
                className={`px-3 py-1.5 rounded-full text-[12px] font-semibold cursor-pointer inline-flex items-center gap-1.5 transition-colors ${
                  proofFilter === tab.id
                    ? "bg-[#0F172A] text-white"
                    : "bg-[#F8FAFC] border border-[#E2E8F0] text-[#334155] hover:bg-[#F1F5F9]"
                }`}
              >
                {tab.id === "whatsapp" && <i className="bi bi-whatsapp text-[#16A34A]" />}
                {tab.id === "instagram" && <i className="bi bi-instagram text-[#DD2A7B]" />}
                <span>{isAr ? tab.ar : tab.en}</span>
              </button>
            ))}
          </div>
        )}
      </div>

      {/* SECTION 1: 6 REAL WHATSAPP & INSTAGRAM CLIENT FEEDBACK PROOF CARDS */}
      {sectionTab === "proofs" ? (
        <div className="row g-4">
          {filteredProofs.map((story) => (
            <div key={story.id} className="col-12 col-md-6 col-xl-4 flex">
              <article className="li-card li-card-hover rounded-2xl p-4 flex-1 flex flex-col justify-between gap-3.5">
                <div className="space-y-3">
                  {/* Top Result & Platform Pill */}
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`px-2.5 py-0.5 rounded-full text-[10.5px] font-bold inline-flex items-center gap-1 border ${
                        story.platform === "whatsapp"
                          ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                          : "bg-pink-50 text-pink-700 border-pink-200"
                      }`}
                    >
                      <i
                        className={`bi ${
                          story.platform === "whatsapp" ? "bi-whatsapp" : "bi-instagram"
                        }`}
                      />
                      <span>{story.platform === "whatsapp" ? "WhatsApp" : "Instagram DM"}</span>
                    </span>

                    <span className="font-mono text-[11px] font-bold text-[#0A66C2]">
                      {story.projectValue}
                    </span>
                  </div>

                  {/* Embedded Real-Look Chat Thread */}
                  <div
                    role="button"
                    tabIndex={0}
                    onClick={() => setActiveProof(story)}
                    onKeyDown={(e) => {
                      if (e.key === "Enter") setActiveProof(story);
                    }}
                    className="relative group cursor-pointer"
                  >
                    <ChatProofCard story={story} />
                    <div className="absolute inset-0 rounded-2xl bg-[#0F172A]/0 group-hover:bg-[#0F172A]/12 transition-colors flex items-center justify-center">
                      <span className="opacity-0 group-hover:opacity-100 transition-opacity px-3 py-1.5 rounded-full bg-white text-[#0F172A] text-[11.5px] font-bold shadow-md inline-flex items-center gap-1.5">
                        <Maximize2 className="w-3 h-3 text-[#0A66C2]" />
                        {isAr ? "فتح المحادثة كاملة" : "Expand Full Chat"}
                      </span>
                    </div>
                  </div>

                  {/* Outcome Highlight */}
                  <div className="pt-1">
                    <div className="text-[12px] font-bold text-emerald-700 mb-1">
                      <i className="bi bi-graph-up-arrow me-1" />
                      {isAr ? story.resultBadge.ar : story.resultBadge.en}
                    </div>
                    <p className="text-[12.5px] text-[#475569] leading-[1.55]">
                      {isAr ? story.summary.ar : story.summary.en}
                    </p>
                  </div>
                </div>

                {/* Footer Client Info */}
                <div className="pt-3 border-t border-[#F1F5F9] flex items-center justify-between gap-2">
                  <div className="min-w-0">
                    <div className="text-[13px] font-bold text-[#0F172A] truncate">
                      {story.clientName}
                    </div>
                    <div className="text-[11px] text-[#64748B] truncate">
                      {isAr ? story.role.ar : story.role.en}
                    </div>
                    <div className="text-[10.5px] font-medium text-[#0A66C2] mt-0.5">
                      {isAr ? story.location.ar : story.location.en} · {story.serviceTag}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setActiveProof(story)}
                    className="shrink-0 px-3 py-1.5 rounded-full bg-[#EFF6FF] hover:bg-[#DBEAFE] text-[#0A66C2] text-[11.5px] font-bold cursor-pointer"
                  >
                    {isAr ? "اقرأ" : "View"}
                  </button>
                </div>
              </article>
            </div>
          ))}
        </div>
      ) : (
        /* SECTION 2: Secondary Interactive Live System Previews */
        <div className="row g-4">
          {SUCCESS_STORIES.map((story) => {
            const demoUrl = getRealDemoUrl(story.slug);
            return (
              <div key={story.id} className="col-12 col-md-6 flex">
                <article className="li-card li-card-hover rounded-2xl overflow-hidden flex-1 flex flex-col justify-between">
                  <div>
                    <div className="bg-[#F8FAFC] border-b border-[#E2E8F0]">
                      <div className="px-3 py-2 flex items-center gap-2 border-b border-[#E2E8F0]">
                        <div className="flex items-center gap-1">
                          <span className="w-2.5 h-2.5 rounded-full bg-rose-400" />
                          <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                          <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                        </div>
                        <div
                          dir="ltr"
                          className="flex-1 min-w-0 bg-white border border-[#E2E8F0] rounded px-2 py-0.5 text-[10px] font-mono text-[#64748B] truncate text-center"
                        >
                          #/demo/{story.slug}
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          setBuildMode("desktop");
                          setActiveBuild(story);
                        }}
                        className="relative block w-full aspect-[16/10] bg-white overflow-hidden cursor-pointer group"
                      >
                        <img
                          src={story.desktopImg}
                          alt={isAr ? story.title.ar : story.title.en}
                          className="w-full h-full object-cover object-top"
                        />
                        <div className="absolute inset-0 bg-[#0F172A]/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                          <span className="px-3.5 py-1.5 rounded-full bg-white text-[#0F172A] text-[12px] font-bold inline-flex items-center gap-1.5">
                            <ExternalLink className="w-3.5 h-3.5 text-[#0A66C2]" />
                            {isAr ? "عرض لقطات الشاشة" : "Inspect Screenshots"}
                          </span>
                        </div>
                      </button>
                    </div>
                    <div className="p-4">
                      <span className={`px-2 py-0.5 rounded-full text-[10.5px] font-bold border ${story.badgeColor}`}>
                        {story.category}
                      </span>
                      <h2 className="text-[17px] font-extrabold text-[#0F172A] mt-2 mb-1">
                        {isAr ? story.title.ar : story.title.en}
                      </h2>
                      <p className="text-[12.5px] text-[#475569]">{isAr ? story.subtitle.ar : story.subtitle.en}</p>
                    </div>
                  </div>
                  <div className="px-4 pb-4 pt-2 flex gap-2">
                    <a
                      href={`#/demo/${story.slug}`}
                      className="flex-1 py-2 px-3 rounded-full bg-[#0A66C2] hover:bg-[#004182] text-white text-[12px] font-bold flex items-center justify-center gap-1.5"
                    >
                      <Play className="w-3 h-3 fill-current" />
                      <span>{isAr ? "افتح العرض الحي" : "Open Live Build"}</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => onShare(demoUrl, isAr ? story.title.ar : story.title.en)}
                      className="px-3.5 py-2 rounded-full border border-[#CBD5E1] text-[#334155] text-[12px] font-semibold flex items-center gap-1 cursor-pointer"
                    >
                      <Share2 className="w-3.5 h-3.5 text-[#0A66C2]" />
                      <span>{isAr ? "رابط" : "Link"}</span>
                    </button>
                  </div>
                </article>
              </div>
            );
          })}
        </div>
      )}

      {/* Compact High-Ticket CTA Strip */}
      <div className="li-card rounded-2xl p-4 sm:p-5 flex flex-wrap items-center justify-between gap-3">
        <div>
          <div className="text-[14px] font-extrabold text-[#0F172A]">
            {isAr
              ? "هل تريد نتائج مماثلة لشركتك؟"
              : "Want results like these for your business?"}
          </div>
          <div className="text-[12px] text-[#64748B]">
            {isAr
              ? "أتمتة واتساب، يوتيوب، مواقع تنفيذية وتطبيقات ويب مخصصة."
              : "YouTube Automation, WhatsApp AI, Executive Web Dev & Custom SaaS."}
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => onNavigate("pricing")}
            className="px-4 py-2 rounded-full border border-[#0A66C2] text-[#0A66C2] hover:bg-[#EFF6FF] text-[12.5px] font-bold cursor-pointer"
          >
            {isAr ? "الأسعار" : "View Pricing"}
          </button>
          <a
            href={`https://wa.me/${ALIRAZA_WHATSAPP_INTL}?text=${encodeURIComponent(
              "Hi Ali Raza, I just reviewed your Arabic & US client success stories and would like to discuss a project."
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 py-2 rounded-full bg-[#16A34A] hover:bg-[#15803D] text-white text-[12.5px] font-bold inline-flex items-center gap-1.5"
          >
            <i className="bi bi-whatsapp" />
            <span>{isAr ? "تواصل الآن" : "Message Ali"}</span>
          </a>
        </div>
      </div>

      {/* Full-Screen Phone Chat Proof Inspector Modal */}
      <AnimatePresence>
        {activeProof && (
          <div className="fixed inset-0 z-[75] flex items-center justify-center p-3 sm:p-6">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveProof(null)}
              className="absolute inset-0 bg-slate-900/65 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.22, ease: EASE_CLEAN }}
              className="relative z-10 w-full max-w-md max-h-[92dvh] overflow-y-auto rounded-3xl bg-white border border-[#DFDCD6] p-4 sm:p-5 shadow-2xl space-y-3.5"
            >
              <div className="flex items-start justify-between gap-2">
                <div>
                  <span className="text-[10.5px] font-mono font-bold text-[#0A66C2] uppercase">
                    {activeProof.region === "Arabic" ? "Arabic / GCC Client Proof" : "US Client Proof"} · {activeProof.projectValue}
                  </span>
                  <h3 className="text-[18px] font-extrabold text-[#0F172A] mt-0.5">
                    {activeProof.clientName} — {isAr ? activeProof.location.ar : activeProof.location.en}
                  </h3>
                  <div className="text-[12px] text-[#64748B]">
                    {isAr ? activeProof.role.ar : activeProof.role.en}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveProof(null)}
                  aria-label="Close"
                  className="w-8 h-8 rounded-full bg-[#F1F5F9] text-[#0F172A] flex items-center justify-center shrink-0 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <ChatProofCard story={activeProof} expanded />

              <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-3 text-[12.5px] text-emerald-900">
                <strong className="block mb-0.5">
                  <i className="bi bi-check-circle-fill text-[#16A34A] me-1" />
                  {isAr ? activeProof.resultBadge.ar : activeProof.resultBadge.en}
                </strong>
                <span className="text-emerald-800">{isAr ? activeProof.summary.ar : activeProof.summary.en}</span>
              </div>

              <a
                href={`https://wa.me/${ALIRAZA_WHATSAPP_INTL}?text=${encodeURIComponent(
                  `Hi Ali Raza, I saw ${activeProof.clientName}'s ${activeProof.serviceTag} result and want something similar for my business.`
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-2.5 px-4 rounded-full bg-[#16A34A] hover:bg-[#15803D] text-white text-[13.5px] font-bold flex items-center justify-center gap-2"
              >
                <i className="bi bi-whatsapp text-[16px]" />
                <span>{isAr ? "اطلب نفس النتيجة لمشروعك" : "Build This For My Business"}</span>
              </a>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Secondary Live Build Screenshot Modal */}
      <AnimatePresence>
        {activeBuild && (
          <div className="fixed inset-0 z-[75] flex items-center justify-center p-3 sm:p-6">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveBuild(null)}
              className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              className="relative z-10 w-full max-w-3xl max-h-[90dvh] overflow-y-auto rounded-2xl bg-white p-5 shadow-2xl space-y-3"
            >
              <div className="flex items-center justify-between gap-2 pb-3 border-b border-[#E2E8F0]">
                <h3 className="text-[18px] font-extrabold text-[#0F172A]">
                  {isAr ? activeBuild.title.ar : activeBuild.title.en}
                </h3>
                <button
                  type="button"
                  onClick={() => setActiveBuild(null)}
                  className="w-8 h-8 rounded-full bg-[#F1F5F9] flex items-center justify-center cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <div className="inline-flex p-1 rounded-full bg-[#F3F2EF]">
                <button
                  type="button"
                  onClick={() => setBuildMode("desktop")}
                  className={`px-3 py-1 rounded-full text-[12px] font-bold cursor-pointer ${buildMode === "desktop" ? "bg-[#0A66C2] text-white" : "text-[#475569]"}`}
                >
                  {isAr ? "كمبيوتر" : "Desktop"}
                </button>
                <button
                  type="button"
                  onClick={() => setBuildMode("mobile")}
                  className={`px-3 py-1 rounded-full text-[12px] font-bold cursor-pointer ${buildMode === "mobile" ? "bg-[#0A66C2] text-white" : "text-[#475569]"}`}
                >
                  {isAr ? "جوال" : "Mobile"}
                </button>
              </div>
              <div className="rounded-xl bg-[#F1F5F9] p-2 flex justify-center">
                <img
                  src={buildMode === "desktop" ? activeBuild.desktopImg : activeBuild.mobileImg}
                  alt={activeBuild.title.en}
                  className={buildMode === "desktop" ? "w-full max-h-[45vh] object-contain rounded-lg" : "max-h-[52vh] w-auto object-contain rounded-xl border border-[#CBD5E1]"}
                />
              </div>
              <a
                href={`#/demo/${activeBuild.slug}`}
                onClick={() => setActiveBuild(null)}
                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#0A66C2] text-white text-[13px] font-bold"
              >
                <Play className="w-3.5 h-3.5 fill-current" />
                <span>{isAr ? "افتح العرض الحي" : "Open Live Demo"}</span>
              </a>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
