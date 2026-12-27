import { useEffect, useState } from "react";
import { Share2, Copy, Check } from "lucide-react";
import aliPortrait from "../../assets/ali-raza-portrait.jpg";
import { useLanguage } from "../../context/LanguageContext";
import { SERVICE_CHECKLIST_OPTIONS } from "../../data/content";
import {
  ALIRAZA_EMAIL,
  ALIRAZA_WHATSAPP_DISPLAY,
  ALIRAZA_WHATSAPP_INTL,
  buildWhatsAppMessage,
  buildWhatsAppUrl,
  generateRefCode,
  getInquiries,
  saveInquiry,
  StoredInquiry,
} from "../../utils/whatsapp";

interface ContactPageProps {
  presetService?: string;
  onSharePortfolio: () => void;
}

export function ContactPage({ presetService, onSharePortfolio }: ContactPageProps) {
  const { isAr, lang, currency } = useLanguage();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [phone, setPhone] = useState("");
  const [selected, setSelected] = useState<string[]>(["wa"]);
  const [notes, setNotes] = useState("");
  const [copied, setCopied] = useState(false);

  const [confirmation, setConfirmation] = useState<{
    refCode: string;
    message: string;
    url: string;
  } | null>(null);

  const [history, setHistory] = useState<StoredInquiry[]>([]);

  useEffect(() => {
    setHistory(getInquiries());
  }, []);

  useEffect(() => {
    if (!presetService) return;
    const low = presetService.toLowerCase();
    const match = SERVICE_CHECKLIST_OPTIONS.find(
      (o) => low.includes(o.id) || low.includes(o.en.toLowerCase().slice(0, 7)) || presetService.includes(o.ar.slice(0, 6))
    );
    if (match) {
      setSelected((prev) => (prev.includes(match.id) ? prev : [...prev, match.id]));
    }
  }, [presetService]);

  const toggle = (id: string) => {
    setSelected((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim()) return;

    const refCode = generateRefCode();
    const services = SERVICE_CHECKLIST_OPTIONS.filter((o) => selected.includes(o.id)).map((o) =>
      isAr ? o.ar : o.en
    );

    const message = buildWhatsAppMessage({
      refCode,
      name: name.trim(),
      email: email.trim(),
      company: company.trim() || undefined,
      clientPhone: phone.trim() || undefined,
      services,
      currency,
      notes: notes.trim() || undefined,
      lang,
    });

    const url = buildWhatsAppUrl(message);
    saveInquiry({
      refCode,
      name: name.trim(),
      services,
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      whatsappUrl: url,
    });
    setHistory(getInquiries());
    setConfirmation({ refCode, message, url });
  };

  const copyText = async () => {
    if (!confirmation) return;
    try {
      await navigator.clipboard.writeText(confirmation.message);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // ignore
    }
  };

  return (
    <div className="row g-4 align-items-start">
      {/* Left Executive Contact Card */}
      <div className="col-12 col-lg-5 space-y-4">
        <div className="li-card rounded-2xl p-5 sm:p-6">
          <div className="flex items-center gap-3.5 pb-4 mb-4 border-b border-[#E2E8F0]">
            <img
              src={aliPortrait}
              alt="Ali Raza"
              className="w-16 h-16 rounded-full object-cover object-top border border-[#CBD5E1] shrink-0"
            />
            <div>
              <div className="flex items-center gap-1.5">
                <h1 className="text-[19px] font-extrabold text-[#0F172A]">
                  {isAr ? "علي رضا" : "Ali Raza"}
                </h1>
                <i className="bi bi-patch-check-fill text-[#0A66C2]" />
              </div>
              <div className="text-[12.5px] text-[#475569]">
                {isAr ? "رد مباشر خلال ٤ ساعات" : "Direct reply within 4 business hours"}
              </div>
            </div>
          </div>

          <div className="space-y-3 text-[13.5px]">
            <a
              href={`https://wa.me/${ALIRAZA_WHATSAPP_INTL}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between p-3 rounded-xl bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 transition-colors"
            >
              <div className="flex items-center gap-2.5">
                <i className="bi bi-whatsapp text-[#16A34A] text-[18px]" />
                <div>
                  <div className="text-[11px] font-semibold text-emerald-800">
                    {isAr ? "واتساب مباشر" : "Direct WhatsApp"}
                  </div>
                  <div dir="ltr" className="font-mono font-bold text-[#0F172A]">
                    {ALIRAZA_WHATSAPP_DISPLAY}
                  </div>
                </div>
              </div>
              <i className="bi bi-arrow-up-right text-[#16A34A]" />
            </a>

            <a
              href={`mailto:${ALIRAZA_EMAIL}`}
              className="flex items-center justify-between p-3 rounded-xl bg-[#F8FAFC] hover:bg-[#F1F5F9] border border-[#E2E8F0] transition-colors"
            >
              <div className="flex items-center gap-2.5">
                <i className="bi bi-envelope text-[#0A66C2] text-[17px]" />
                <div>
                  <div className="text-[11px] font-semibold text-[#64748B]">Email</div>
                  <div className="font-mono font-semibold text-[#0F172A]">{ALIRAZA_EMAIL}</div>
                </div>
              </div>
              <i className="bi bi-arrow-up-right text-[#64748B]" />
            </a>

            <button
              type="button"
              onClick={onSharePortfolio}
              className="w-full py-2.5 px-4 rounded-xl border border-[#CBD5E1] hover:bg-[#F8FAFC] text-[#0F172A] text-[13px] font-semibold flex items-center justify-center gap-2 cursor-pointer"
            >
              <Share2 className="w-4 h-4 text-[#0A66C2]" />
              <span>{isAr ? "مشاركة رابط هذا الموقع" : "Share Portfolio Link"}</span>
            </button>
          </div>
        </div>

        {history.length > 0 && (
          <div className="li-card rounded-2xl p-4">
            <div className="text-[11px] font-mono uppercase text-[#64748B] font-bold mb-2">
              {isAr ? "طلباتك الأخيرة" : "Recent Sent Inquiries"}
            </div>
            <div className="space-y-2">
              {history.slice(0, 2).map((h) => (
                <div key={h.refCode} className="flex items-center justify-between gap-2 text-[12px]">
                  <span className="text-[#334155] truncate">
                    <strong className="font-mono text-[#0A66C2]">#{h.refCode}</strong> · {h.name}
                  </span>
                  <a
                    href={h.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#16A34A] font-semibold shrink-0 hover:underline"
                  >
                    {isAr ? "فتح واتساب" : "Open WA"}
                  </a>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Right Project Inquiry Form */}
      <div className="col-12 col-lg-7">
        <div className="li-card rounded-2xl p-5 sm:p-7">
          {confirmation ? (
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-full bg-emerald-100 text-[#16A34A] flex items-center justify-center text-[22px] shrink-0">
                  <i className="bi bi-check2-circle" />
                </div>
                <div>
                  <div className="font-mono text-[11px] text-[#0A66C2] font-bold">
                    REF #{confirmation.refCode}
                  </div>
                  <h2 className="text-[20px] font-extrabold text-[#0F172A]">
                    {isAr ? "رسالتك جاهزة للإرسال على واتساب!" : "Ready — Tap Send on WhatsApp"}
                  </h2>
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0]">
                <div className="flex items-center justify-between text-[11px] font-mono text-[#64748B] mb-2">
                  <span>{ALIRAZA_WHATSAPP_DISPLAY}</span>
                  <button type="button" onClick={copyText} className="text-[#0A66C2] font-bold flex items-center gap-1 cursor-pointer">
                    {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                    {copied ? (isAr ? "تم النسخ" : "Copied") : (isAr ? "نسخ" : "Copy")}
                  </button>
                </div>
                <pre className="whitespace-pre-wrap text-[12.5px] leading-relaxed text-[#1E293B] font-sans">
                  {confirmation.message}
                </pre>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <a
                  href={confirmation.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-3 px-4 rounded-full bg-[#16A34A] hover:bg-[#15803D] text-white text-[13.5px] font-bold flex items-center justify-center gap-2"
                >
                  <i className="bi bi-whatsapp text-[16px]" />
                  <span>{isAr ? "فتح واتساب والإرسال" : "Open WhatsApp & Send"}</span>
                </a>
                <button
                  type="button"
                  onClick={() => setConfirmation(null)}
                  className="py-3 px-4 rounded-full border border-[#CBD5E1] text-[#0F172A] text-[13.5px] font-semibold cursor-pointer"
                >
                  {isAr ? "تعديل البيانات" : "Edit Inquiry"}
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="pb-3 border-b border-[#E2E8F0]">
                <h2 className="text-[20px] font-extrabold text-[#0F172A]">
                  {isAr ? "ابدأ مشروعك الآن" : "Start a Project"}
                </h2>
                <p className="text-[13px] text-[#64748B] mt-0.5">
                  {isAr
                    ? "اختر الخدمة وسيفتح واتساب تلقائياً برسالة ملخصة إلى علي رضا."
                    : "Select what you need — submits cleanly to WhatsApp (+92 349 1697043)."}
                </p>
              </div>

              <div>
                <label className="block text-[12px] font-bold text-[#334155] mb-2">
                  {isAr ? "الخدمات المطلوبة *" : "Select Service(s) *"}
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {SERVICE_CHECKLIST_OPTIONS.map((opt) => {
                    const active = selected.includes(opt.id);
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => toggle(opt.id)}
                        className={`px-3 py-2.5 rounded-xl border text-[13px] font-semibold flex items-center gap-2 text-start cursor-pointer transition-colors ${
                          active
                            ? "bg-[#EFF6FF] border-[#0A66C2] text-[#0A66C2]"
                            : "bg-white border-[#CBD5E1] text-[#334155] hover:bg-[#F8FAFC]"
                        }`}
                      >
                        <i className={`bi ${active ? "bi-check-square-fill text-[#0A66C2]" : "bi-square text-[#94A3B8]"}`} />
                        <span>{isAr ? opt.ar : opt.en}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="row g-3">
                <div className="col-12 col-sm-6">
                  <label className="block text-[12px] font-semibold text-[#334155] mb-1">
                    {isAr ? "الاسم الكامل *" : "Full Name *"}
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={isAr ? "مثال: أحمد" : "Your name"}
                    className="li-input w-full px-3 py-2 rounded-xl text-[13.5px]"
                  />
                </div>
                <div className="col-12 col-sm-6">
                  <label className="block text-[12px] font-semibold text-[#334155] mb-1">
                    {isAr ? "البريد الإلكتروني *" : "Email *"}
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@company.com"
                    className="li-input w-full px-3 py-2 rounded-xl text-[13.5px]"
                  />
                </div>
                <div className="col-12 col-sm-6">
                  <label className="block text-[12px] font-semibold text-[#334155] mb-1">
                    {isAr ? "الشركة (اختياري)" : "Company (Optional)"}
                  </label>
                  <input
                    type="text"
                    value={company}
                    onChange={(e) => setCompany(e.target.value)}
                    placeholder={isAr ? "اسم الشركة" : "Company name"}
                    className="li-input w-full px-3 py-2 rounded-xl text-[13.5px]"
                  />
                </div>
                <div className="col-12 col-sm-6">
                  <label className="block text-[12px] font-semibold text-[#334155] mb-1">
                    {isAr ? "رقم واتساب (اختياري)" : "WhatsApp (Optional)"}
                  </label>
                  <input
                    type="tel"
                    dir="ltr"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+965 / +971 / +1..."
                    className="li-input w-full px-3 py-2 rounded-xl text-[13.5px] font-mono"
                  />
                </div>
                <div className="col-12">
                  <label className="block text-[12px] font-semibold text-[#334155] mb-1">
                    {isAr ? "وصف مختصر للمشروع" : "Short Project Note"}
                  </label>
                  <textarea
                    rows={2}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder={isAr ? "مثال: أحتاج أتمتة واتساب وموقع لشركتي..." : "Example: Need YouTube automation or a web app dashboard..."}
                    className="li-input w-full px-3 py-2 rounded-xl text-[13.5px] resize-none"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-full bg-[#16A34A] hover:bg-[#15803D] text-white text-[14px] font-bold flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <i className="bi bi-whatsapp text-[16px]" />
                <span>{isAr ? "تجهيز وإرسال التنبيه عبر واتساب" : "Prepare & Send WhatsApp Alert"}</span>
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
