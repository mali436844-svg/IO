import { useState } from "react";
import { ALIRAZA_WHATSAPP_INTL } from "../../utils/whatsapp";

interface VideoItem {
  id: string;
  title: string;
  niche: string;
  stage: "Scheduled" | "Editing" | "Voiceover" | "Script AI";
  publishDate: string;
  estViews: string;
  estRPM: string;
}

const INITIAL_VIDEOS: VideoItem[] = [
  { id: "YT-204", title: "7 AI Workflows Saving CEOs 20 Hours a Week", niche: "Tech & Business", stage: "Scheduled", publishDate: "Tomorrow · 6:00 PM", estViews: "48K", estRPM: "$9.40" },
  { id: "YT-203", title: "How Automated Channels Scale Past $5,000/mo", niche: "Finance & SaaS", stage: "Editing", publishDate: "Thu · 6:00 PM", estViews: "62K", estRPM: "$11.20" },
  { id: "YT-202", title: "WhatsApp Business Automation Explained Simply", niche: "Productivity", stage: "Voiceover", publishDate: "Sat · 4:00 PM", estViews: "35K", estRPM: "$8.10" },
  { id: "YT-201", title: "Top 5 No-Code Dashboards for Small Teams", niche: "Software", stage: "Script AI", publishDate: "Mon · 6:00 PM", estViews: "29K", estRPM: "$7.80" },
];

export function YouTubeAutomationDemo() {
  const [videos, setVideos] = useState<VideoItem[]>(INITIAL_VIDEOS);
  const [filter, setFilter] = useState<string>("All");
  const [autoPublish, setAutoPublish] = useState(true);
  const [newTitle, setNewTitle] = useState("");

  const stageStyle = (stage: VideoItem["stage"]) => {
    switch (stage) {
      case "Scheduled":
        return "bg-emerald-50 text-emerald-700 border-emerald-200";
      case "Editing":
        return "bg-blue-50 text-blue-700 border-blue-200";
      case "Voiceover":
        return "bg-amber-50 text-amber-700 border-amber-200";
      default:
        return "bg-purple-50 text-purple-700 border-purple-200";
    }
  };

  const advanceStage = (id: string) => {
    const order: VideoItem["stage"][] = ["Script AI", "Voiceover", "Editing", "Scheduled"];
    setVideos((prev) =>
      prev.map((v) =>
        v.id === id ? { ...v, stage: order[(order.indexOf(v.stage) + 1) % order.length] } : v
      )
    );
  };

  const addVideo = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;
    setVideos((prev) => [
      {
        id: `YT-${205 + prev.length}`,
        title: newTitle.trim(),
        niche: "Automation",
        stage: "Script AI",
        publishDate: "Next Week",
        estViews: "30K+",
        estRPM: "$8.90",
      },
      ...prev,
    ]);
    setNewTitle("");
  };

  const filtered = filter === "All" ? videos : videos.filter((v) => v.stage === filter);

  return (
    <div className="min-h-screen bg-[#F3F2EF] text-[#0F172A] antialiased font-sans">
      {/* Top Bar */}
      <header className="bg-white border-b border-[#DFDCD6] sticky top-0 z-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3.5 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-red-600 text-white flex items-center justify-center text-[18px]">
              <i className="bi bi-youtube" />
            </div>
            <div>
              <div className="font-extrabold text-[15px] leading-none text-[#0F172A]">
                YT Automation Studio
              </div>
              <div className="text-[11px] text-[#64748B] mt-0.5">
                Faceless Channel Production &amp; Publishing Pipeline
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => setAutoPublish((v) => !v)}
              className={`px-3 py-1.5 rounded-full text-[12px] font-semibold border cursor-pointer flex items-center gap-1.5 ${
                autoPublish
                  ? "bg-emerald-50 text-emerald-700 border-emerald-200"
                  : "bg-slate-100 text-slate-600 border-slate-200"
              }`}
            >
              <span className={`w-2 h-2 rounded-full ${autoPublish ? "bg-emerald-500" : "bg-slate-400"}`} />
              Auto-Publish: {autoPublish ? "ON" : "PAUSED"}
            </button>

            <a
              href={`https://wa.me/${ALIRAZA_WHATSAPP_INTL}?text=${encodeURIComponent(
                "Hi Ali Raza, I just viewed your YouTube Automation Studio demo and want this built for my channel."
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="px-3.5 py-1.5 rounded-full bg-[#16A34A] text-white text-[12px] font-semibold flex items-center gap-1.5"
            >
              <i className="bi bi-whatsapp" />
              <span className="hidden sm:inline">Build This System</span>
            </a>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-8 space-y-5">
        {/* KPI Row */}
        <div className="row g-3">
          {[
            { label: "Monthly Channel Views", value: "418,200", sub: "+34% vs last 30d", icon: "bi-play-btn-fill", color: "text-red-600" },
            { label: "Estimated AdSense Rev.", value: "$3,840", sub: "Avg RPM: $9.18", icon: "bi-cash-stack", color: "text-emerald-600" },
            { label: "Videos Auto-Published", value: "24 / mo", sub: "Zero manual uploads", icon: "bi-calendar2-check", color: "text-[#0A66C2]" },
            { label: "Avg. Click-Through (CTR)", value: "8.4%", sub: "AI A/B Thumbnails", icon: "bi-graph-up-arrow", color: "text-indigo-600" },
          ].map((k) => (
            <div key={k.label} className="col-6 col-lg-3 flex">
              <div className="bg-white rounded-2xl border border-[#DFDCD6] p-4 flex-1 shadow-sm">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[11.5px] font-medium text-[#64748B]">{k.label}</span>
                  <i className={`bi ${k.icon} ${k.color} text-[16px]`} />
                </div>
                <div className="text-[22px] sm:text-[26px] font-extrabold font-mono text-[#0F172A] leading-tight">
                  {k.value}
                </div>
                <div className="text-[11px] font-medium text-emerald-700 mt-1.5">{k.sub}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Automation Pipeline Flow Bar */}
        <div className="bg-white rounded-2xl border border-[#DFDCD6] p-5 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
            <h2 className="text-[15px] font-bold text-[#0F172A]">Automated Content Pipeline</h2>
            <span className="text-[11px] font-mono text-[#0A66C2]">4-Stage Zero-Touch Workflow</span>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
            {[
              { step: "01", title: "Topic & Script AI", desc: "High-RPM trend research + structured hook scripts", icon: "bi-file-text", count: "4 drafts" },
              { step: "02", title: "Voiceover Sync", desc: "Studio-grade neural narration with pauses", icon: "bi-mic", count: "2 ready" },
              { step: "03", title: "Edit & Thumbnails", desc: "Dynamic captions, b-roll & A/B cover tests", icon: "bi-film", count: "3 queued" },
              { step: "04", title: "SEO & Auto-Upload", desc: "Titles, tags, chapters & peak-hour schedule", icon: "bi-cloud-arrow-up", count: "6 live" },
            ].map((s) => (
              <div key={s.step} className="rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] p-3.5">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[10.5px] font-mono font-bold text-[#0A66C2]">STEP {s.step}</span>
                  <span className="text-[10.5px] font-mono text-[#475569] bg-white px-2 py-0.5 rounded-full border border-[#E2E8F0]">
                    {s.count}
                  </span>
                </div>
                <div className="flex items-center gap-2 font-bold text-[13.5px] text-[#0F172A]">
                  <i className={`bi ${s.icon} text-red-600`} />
                  <span>{s.title}</span>
                </div>
                <p className="text-[11.5px] text-[#64748B] mt-1 leading-snug">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Queue Table + Quick Add */}
        <div className="bg-white rounded-2xl border border-[#DFDCD6] shadow-sm overflow-hidden">
          <div className="p-4 sm:p-5 border-b border-[#E2E8F0] flex flex-col md:flex-row md:items-center justify-between gap-3">
            <div className="flex items-center gap-1.5 flex-wrap">
              {["All", "Scheduled", "Editing", "Voiceover", "Script AI"].map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setFilter(tab)}
                  className={`px-3 py-1.5 rounded-full text-[11.5px] font-semibold cursor-pointer ${
                    filter === tab
                      ? "bg-[#0F172A] text-white"
                      : "bg-[#F1F5F9] text-[#475569] hover:bg-[#E2E8F0]"
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>

            <form onSubmit={addVideo} className="flex items-center gap-2">
              <input
                type="text"
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                placeholder="New video title..."
                className="li-input px-3 py-1.5 rounded-lg text-[12.5px] flex-1 min-w-0 sm:w-56"
              />
              <button
                type="submit"
                className="px-3.5 py-1.5 rounded-lg bg-[#0A66C2] text-white text-[12px] font-bold shrink-0 cursor-pointer"
              >
                + Queue
              </button>
            </form>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-[12.5px]">
              <thead>
                <tr className="bg-[#F8FAFC] text-[#64748B] font-mono text-[10.5px] uppercase border-b border-[#E2E8F0]">
                  <th className="py-2.5 px-4">ID</th>
                  <th className="py-2.5 px-3">Video Title</th>
                  <th className="py-2.5 px-3">Publish Slot</th>
                  <th className="py-2.5 px-3">Est. RPM</th>
                  <th className="py-2.5 px-4">Stage (Click to Advance)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F1F5F9]">
                {filtered.map((v) => (
                  <tr key={v.id} className="hover:bg-[#F8FAFC]">
                    <td className="py-3 px-4 font-mono text-[#64748B] font-semibold">{v.id}</td>
                    <td className="py-3 px-3 font-semibold text-[#0F172A]">
                      {v.title}
                      <span className="block text-[11px] font-normal text-[#64748B]">{v.niche}</span>
                    </td>
                    <td className="py-3 px-3 text-[#475569]">{v.publishDate}</td>
                    <td className="py-3 px-3 font-mono font-semibold text-emerald-700">
                      {v.estRPM} <span className="text-[10.5px] text-[#64748B]">({v.estViews})</span>
                    </td>
                    <td className="py-3 px-4">
                      <button
                        type="button"
                        onClick={() => advanceStage(v.id)}
                        className={`px-2.5 py-1 rounded-full text-[11px] font-bold border cursor-pointer ${stageStyle(v.stage)}`}
                      >
                        {v.stage} →
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  );
}
