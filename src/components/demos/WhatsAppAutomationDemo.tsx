import { useState } from "react";
import { ALIRAZA_WHATSAPP_DISPLAY, ALIRAZA_WHATSAPP_INTL } from "../../utils/whatsapp";

interface Rule {
  id: string;
  trigger: string;
  response: string;
  hits: number;
  enabled: boolean;
}

const INITIAL_RULES: Rule[] = [
  { id: "r1", trigger: "Greeting / Price Inquiry", response: "Instant bilingual menu + pricing sheet + booking link", hits: 842, enabled: true },
  { id: "r2", trigger: "Form Submission Alert", response: "Pushes client Name, Service & Ref ID straight to owner WhatsApp", hits: 319, enabled: true },
  { id: "r3", trigger: "Booking Reminder (2h prior)", response: "Sends calendar confirmation & reschedule buttons automatically", hits: 204, enabled: true },
  { id: "r4", trigger: "After-Hours Lead Capture", response: "Collects budget & email at night, flags priority for 9 AM call", hits: 158, enabled: true },
];

export function WhatsAppAutomationDemo() {
  const [rules, setRules] = useState<Rule[]>(INITIAL_RULES);
  const [lang, setLang] = useState<"en" | "ar">("en");
  const [simInput, setSimInput] = useState("");
  const [chat, setChat] = useState<{ from: "user" | "bot"; text: string; time: string }[]>([
    { from: "user", text: "Hi, I need pricing for a website & WhatsApp bot.", time: "10:12 AM" },
    { from: "bot", text: "Hello! Welcome 👋 Business Websites start at $1,250 (AED 3,600) & WhatsApp Automation at $950 (AED 2,700). Would you like to book a quick call or review our scope right here?", time: "10:12 AM · 0.9s" },
    { from: "user", text: "Book a quick call tomorrow.", time: "10:13 AM" },
    { from: "bot", text: "✅ Confirmed for tomorrow 2:00 PM! Owner alert sent to Ali Raza with your lead summary (#AR-4821).", time: "10:13 AM · 1.1s" },
  ]);

  const toggleRule = (id: string) => {
    setRules((prev) => prev.map((r) => (r.id === id ? { ...r, enabled: !r.enabled } : r)));
  };

  const handleSimulate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!simInput.trim()) return;
    const text = simInput.trim();
    setSimInput("");
    setChat((prev) => [
      ...prev,
      { from: "user", text, time: "Just now" },
      {
        from: "bot",
        text:
          lang === "ar"
            ? "✅ تم استلام رسالتك تلقائياً! سيقوم الفريق بتأكيد التفاصيل على واتساب خلال دقائق."
            : "✅ Auto-reply triggered in 0.8s! Lead tagged in CRM & instant WhatsApp alert queued for owner review.",
        time: "Auto · 0.8s",
      },
    ]);
  };

  return (
    <div className="min-h-screen bg-[#F3F2EF] text-[#0F172A] antialiased font-sans">
      <header className="bg-white border-b border-[#DFDCD6] sticky top-0 z-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3.5 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-[#16A34A] text-white flex items-center justify-center text-[18px]">
              <i className="bi bi-whatsapp" />
            </div>
            <div>
              <div className="font-extrabold text-[15px] leading-none">
                WhatsApp Automation Hub
              </div>
              <div className="text-[11px] text-[#64748B] mt-0.5">
                Official API Flows · Instant Lead Alerts · 24/7 Replies
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setLang((v) => (v === "en" ? "ar" : "en"))}
              className="px-3 py-1.5 rounded-full bg-[#F1F5F9] text-[12px] font-semibold text-[#0F172A] cursor-pointer"
            >
              {lang === "en" ? "العربية" : "English"}
            </button>
            <a
              href={`https://wa.me/${ALIRAZA_WHATSAPP_INTL}?text=${encodeURIComponent(
                "Hi Ali Raza, I want WhatsApp Automation built for my business."
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="px-3.5 py-1.5 rounded-full bg-[#16A34A] text-white text-[12px] font-semibold flex items-center gap-1.5"
            >
              <i className="bi bi-whatsapp" />
              <span className="hidden sm:inline">{ALIRAZA_WHATSAPP_DISPLAY}</span>
            </a>
          </div>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
        {/* Metrics */}
        <div className="row g-3 mb-5">
          {[
            { label: "Median Reply Speed", value: "1.1s", sub: "24/7 Zero downtime", icon: "bi-lightning-charge-fill", color: "text-emerald-600" },
            { label: "Leads Auto-Qualified", value: "1,523", sub: "This month", icon: "bi-people-fill", color: "text-[#0A66C2]" },
            { label: "Owner Alerts Delivered", value: "100%", sub: "Instant push to phone", icon: "bi-bell-fill", color: "text-amber-600" },
            { label: "Booking Conversion", value: "3.4×", sub: "vs manual inbox replies", icon: "bi-calendar-check-fill", color: "text-indigo-600" },
          ].map((m) => (
            <div key={m.label} className="col-6 col-lg-3 flex">
              <div className="bg-white rounded-2xl border border-[#DFDCD6] p-4 flex-1 shadow-sm">
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-[11.5px] font-medium text-[#64748B]">{m.label}</span>
                  <i className={`bi ${m.icon} ${m.color}`} />
                </div>
                <div className="text-[22px] sm:text-[26px] font-extrabold font-mono text-[#0F172A]">{m.value}</div>
                <div className="text-[11px] text-emerald-700 font-medium mt-1">{m.sub}</div>
              </div>
            </div>
          ))}
        </div>

        <div className="row g-4">
          {/* Left: Automation Rules Engine */}
          <div className="col-12 col-lg-7">
            <div className="bg-white rounded-2xl border border-[#DFDCD6] p-5 shadow-sm h-full">
              <div className="flex items-center justify-between pb-3.5 mb-3.5 border-b border-[#E2E8F0]">
                <h2 className="text-[15.5px] font-bold">Active Automation Triggers</h2>
                <span className="px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-[11px] font-mono font-semibold border border-emerald-200">
                  {rules.filter((r) => r.enabled).length} / {rules.length} Active
                </span>
              </div>

              <div className="space-y-3">
                {rules.map((rule) => (
                  <div
                    key={rule.id}
                    className={`rounded-xl border p-3.5 flex items-start justify-between gap-3 transition-colors ${
                      rule.enabled ? "bg-[#F8FAFC] border-[#CBD5E1]" : "bg-white border-[#E2E8F0] opacity-65"
                    }`}
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-[13.5px] text-[#0F172A]">{rule.trigger}</span>
                        <span className="text-[10.5px] font-mono text-[#0A66C2] bg-blue-50 px-2 py-0.5 rounded-full">
                          {rule.hits} runs
                        </span>
                      </div>
                      <p className="text-[12px] text-[#475569] mt-1 leading-snug">{rule.response}</p>
                    </div>

                    <button
                      type="button"
                      onClick={() => toggleRule(rule.id)}
                      className={`px-3 py-1 rounded-full text-[11px] font-bold shrink-0 cursor-pointer ${
                        rule.enabled ? "bg-[#16A34A] text-white" : "bg-slate-200 text-slate-600"
                      }`}
                    >
                      {rule.enabled ? "ON" : "OFF"}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Live WhatsApp Simulator */}
          <div className="col-12 col-lg-5">
            <div className="bg-white rounded-2xl border border-[#DFDCD6] shadow-sm overflow-hidden flex flex-col h-full">
              <div className="bg-[#075E54] text-white px-4 py-3 flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center font-bold text-[13px]">
                    AI
                  </div>
                  <div>
                    <div className="text-[13px] font-bold leading-none">Business Auto-Agent</div>
                    <div className="text-[10.5px] text-emerald-200 mt-0.5">Live flow simulator</div>
                  </div>
                </div>
                <span className="text-[10px] font-mono bg-white/15 px-2 py-0.5 rounded">API v21</span>
              </div>

              <div className="flex-1 bg-[#EFEAE2] p-3.5 space-y-2.5 max-h-[300px] overflow-y-auto">
                {chat.map((m, i) => (
                  <div key={i} className={`flex ${m.from === "user" ? "justify-end" : "justify-start"}`}>
                    <div
                      className={`max-w-[85%] rounded-xl px-3 py-2 text-[12px] leading-relaxed shadow-sm ${
                        m.from === "user" ? "bg-[#D9FDD3] text-[#111B21]" : "bg-white text-[#111B21]"
                      }`}
                    >
                      <p>{m.text}</p>
                      <span className="block text-[9.5px] text-[#667781] text-right mt-1 font-mono">{m.time}</span>
                    </div>
                  </div>
                ))}
              </div>

              <form onSubmit={handleSimulate} className="p-2.5 bg-[#F0F2F5] flex items-center gap-2 border-t border-slate-200">
                <input
                  type="text"
                  value={simInput}
                  onChange={(e) => setSimInput(e.target.value)}
                  placeholder="Test an incoming message..."
                  className="flex-1 min-w-0 px-3 py-2 rounded-full bg-white border border-slate-200 text-[12px] focus:outline-none focus:border-[#16A34A]"
                />
                <button
                  type="submit"
                  className="px-3.5 py-2 rounded-full bg-[#16A34A] text-white text-[12px] font-bold shrink-0 cursor-pointer"
                >
                  Test
                </button>
              </form>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
