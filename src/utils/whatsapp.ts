export const ALIRAZA_WHATSAPP_RAW = "03491697043";
export const ALIRAZA_WHATSAPP_INTL = "923491697043";
export const ALIRAZA_WHATSAPP_DISPLAY = "+92 349 1697043";
export const ALIRAZA_EMAIL = "alymr783@gmail.com";

export interface WhatsAppInquiryPayload {
  refCode: string;
  name: string;
  email: string;
  company?: string;
  clientPhone?: string;
  services: string[];
  budget?: string;
  currency: string;
  notes?: string;
  lang: "en" | "ar";
}

export function buildWhatsAppMessage(payload: WhatsAppInquiryPayload): string {
  const {
    refCode,
    name,
    email,
    company,
    clientPhone,
    services,
    budget,
    currency,
    notes,
    lang,
  } = payload;

  const list = services.length
    ? services.map((s) => `• ${s}`).join("\n")
    : "• General Project Discussion";

  if (lang === "ar") {
    return [
      `مرحباً علي رضا — طلب مشروع جديد عبر AliRaza.io`,
      `رقم المرجع: #${refCode}`,
      ``,
      `الاسم: ${name}`,
      company ? `الشركة / النشاط: ${company}` : "",
      `البريد الإلكتروني: ${email}`,
      clientPhone ? `واتساب: ${clientPhone}` : "",
      ``,
      `الخدمات المطلوبة:`,
      list,
      budget ? `\nالميزانية / الباقة (${currency}): ${budget}` : "",
      notes ? `\nملاحظات:\n${notes}` : "",
      ``,
      `أرجو تأكيد الموعد وإرسال التفاصيل عبر واتساب.`,
    ]
      .filter((l) => l !== "")
      .join("\n");
  }

  return [
    `Hello Ali Raza — New Inquiry via AliRaza.io`,
    `Ref ID: #${refCode}`,
    ``,
    `Name: ${name}`,
    company ? `Company: ${company}` : "",
    `Email: ${email}`,
    clientPhone ? `WhatsApp: ${clientPhone}` : "",
    ``,
    `Selected Services:`,
    list,
    budget ? `\nPackage / Budget (${currency}): ${budget}` : "",
    notes ? `\nBrief Notes:\n${notes}` : "",
    ``,
    `Please confirm availability and next steps on WhatsApp.`,
  ]
    .filter((l) => l !== "")
    .join("\n");
}

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${ALIRAZA_WHATSAPP_INTL}?text=${encodeURIComponent(message)}`;
}

export function generateRefCode(): string {
  return `AR-${Math.floor(1000 + Math.random() * 8999)}`;
}

export interface StoredInquiry {
  refCode: string;
  name: string;
  services: string[];
  timestamp: string;
  whatsappUrl: string;
}

const STORAGE_KEY = "aliraza_inquiries_v2";

export function saveInquiry(item: StoredInquiry): void {
  try {
    const prev = getInquiries();
    localStorage.setItem(STORAGE_KEY, JSON.stringify([item, ...prev].slice(0, 5)));
  } catch {
    // ignore
  }
}

export function getInquiries(): StoredInquiry[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as StoredInquiry[]) : [];
  } catch {
    return [];
  }
}
