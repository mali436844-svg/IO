import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Copy, Check, Share2 } from "lucide-react";
import { useLanguage } from "../context/LanguageContext";
import { EASE_CLEAN } from "./MotionPrimitives";

interface ShareModalProps {
  open: boolean;
  onClose: () => void;
  shareUrl: string;
  shareTitle: string;
  shareDescription?: string;
}

function fallbackCopy(text: string): boolean {
  try {
    const el = document.createElement("textarea");
    el.value = text;
    el.style.position = "fixed";
    el.style.opacity = "0";
    document.body.appendChild(el);
    el.focus();
    el.select();
    const ok = document.execCommand("copy");
    document.body.removeChild(el);
    return ok;
  } catch {
    return false;
  }
}

export function ShareModal({
  open,
  onClose,
  shareUrl,
  shareTitle,
  shareDescription,
}: ShareModalProps) {
  const { isAr } = useLanguage();
  const [copied, setCopied] = useState(false);
  const canNativeShare =
    typeof navigator !== "undefined" && typeof navigator.share === "function";

  const handleCopy = async () => {
    let ok = false;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      try {
        await navigator.clipboard.writeText(shareUrl);
        ok = true;
      } catch {
        ok = fallbackCopy(shareUrl);
      }
    } else {
      ok = fallbackCopy(shareUrl);
    }
    if (!ok) fallbackCopy(shareUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2400);
  };

  const handleNative = async () => {
    try {
      await navigator.share({
        title: shareTitle,
        text: shareDescription || shareTitle,
        url: shareUrl,
      });
    } catch {
      // cancelled
    }
  };

  const isLocalhost = shareUrl.includes("localhost") || shareUrl.includes("127.0.0.1");
  const waHref = `https://wa.me/?text=${encodeURIComponent(
    `${shareDescription ? shareDescription + "\n\n" : ""}${shareTitle}\n${shareUrl}`
  )}`;

  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-[75] flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-slate-900/50 backdrop-blur-sm"
          />

          <motion.div
            role="dialog"
            aria-modal="true"
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.22, ease: EASE_CLEAN }}
            className="relative z-10 w-full max-w-md rounded-2xl bg-white border border-[#DFDCD6] p-6 shadow-2xl"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close"
              className="absolute top-4 end-4 w-8 h-8 rounded-full bg-[#F1F5F9] hover:bg-[#E2E8F0] text-[#0F172A] flex items-center justify-center cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="pe-8 mb-4">
              <span className="text-[11px] font-mono font-bold text-[#0A66C2] uppercase">
                {isAr ? "مشاركة رابط حقيقي" : "Real Shareable Link"}
              </span>
              <h3 className="text-[19px] font-extrabold text-[#0F172A] mt-0.5">
                {shareTitle}
              </h3>
            </div>

            <div className="p-3 rounded-xl bg-[#F8FAFC] border border-[#CBD5E1] mb-3.5">
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  readOnly
                  value={shareUrl}
                  dir="ltr"
                  onFocus={(e) => e.currentTarget.select()}
                  className="flex-1 min-w-0 bg-transparent text-[12px] font-mono text-[#0F172A] outline-none"
                />
                <button
                  type="button"
                  onClick={handleCopy}
                  className={`shrink-0 inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-[12px] font-bold cursor-pointer ${
                    copied ? "bg-[#16A34A] text-white" : "bg-[#0A66C2] text-white hover:bg-[#004182]"
                  }`}
                >
                  {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copied ? (isAr ? "تم" : "Copied") : (isAr ? "نسخ" : "Copy")}</span>
                </button>
              </div>
            </div>

            {isLocalhost && (
              <p className="mb-3.5 text-[11.5px] text-amber-800 bg-amber-50 border border-amber-200 rounded-xl px-3 py-2 leading-snug">
                {isAr
                  ? "ملاحظة: أنت تتصفح محلياً الآن. بعد النشر سيعرض هذا الزر رابط دومينك الحقيقي تلقائياً."
                  : "Preview mode: Once published to your domain, this button automatically copies your public live URL."}
              </p>
            )}

            <div className="space-y-2">
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-2.5 px-4 rounded-full bg-[#16A34A] hover:bg-[#15803D] text-white text-[13.5px] font-bold flex items-center justify-center gap-2"
              >
                <i className="bi bi-whatsapp text-[16px]" />
                <span>{isAr ? "إرسال عبر واتساب" : "Send on WhatsApp"}</span>
              </a>

              {canNativeShare && (
                <button
                  type="button"
                  onClick={handleNative}
                  className="w-full py-2.5 px-4 rounded-full border border-[#CBD5E1] hover:bg-[#F8FAFC] text-[#0F172A] text-[13px] font-semibold flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Share2 className="w-4 h-4 text-[#0A66C2]" />
                  <span>{isAr ? "مشاركة عبر الهاتف" : "Share via Apps"}</span>
                </button>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
