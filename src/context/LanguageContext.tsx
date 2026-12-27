import React, { createContext, useContext, useEffect, useState } from "react";

export type AppLang = "en" | "ar";
export type CurrencyCode = "USD" | "KWD" | "AED" | "SAR";
export type MarketRegion = "us" | "mena";

interface DetectedRegion {
  market: MarketRegion;
  currency: CurrencyCode;
  countryHint: string;
}

function detectVisitorRegion(): DetectedRegion {
  if (typeof window === "undefined") {
    return { market: "us", currency: "USD", countryHint: "USA / Global" };
  }

  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || "";
    const langStr = (navigator.language || "").toLowerCase();

    if (tz.includes("Kuwait")) {
      return { market: "mena", currency: "KWD", countryHint: "Kuwait" };
    }
    if (tz.includes("Riyadh")) {
      return { market: "mena", currency: "SAR", countryHint: "Saudi Arabia" };
    }
    if (tz.includes("Dubai") || tz.includes("Muscat")) {
      return { market: "mena", currency: "AED", countryHint: "UAE" };
    }
    if (
      tz.includes("Qatar") ||
      tz.includes("Bahrain") ||
      tz.includes("Amman") ||
      tz.includes("Beirut") ||
      tz.includes("Baghdad") ||
      tz.includes("Cairo") ||
      langStr.startsWith("ar")
    ) {
      return { market: "mena", currency: "AED", countryHint: "Middle East" };
    }
  } catch {
    // fallback to USD global
  }

  return { market: "us", currency: "USD", countryHint: "USA / Global" };
}

interface LanguageContextValue {
  lang: AppLang;
  setLang: (l: AppLang) => void;
  toggleLang: () => void;
  dir: "ltr" | "rtl";
  isAr: boolean;
  currency: CurrencyCode;
  setCurrency: (c: CurrencyCode) => void;
  market: MarketRegion;
  setMarket: (m: MarketRegion) => void;
  detectedHint: string;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [detected] = useState<DetectedRegion>(() => detectVisitorRegion());
  const [lang, setLang] = useState<AppLang>("en");
  const [currency, setCurrencyState] = useState<CurrencyCode>(detected.currency);
  const [market, setMarketState] = useState<MarketRegion>(detected.market);

  const dir = lang === "ar" ? "rtl" : "ltr";

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = dir;
  }, [lang, dir]);

  const setCurrency = (c: CurrencyCode) => {
    setCurrencyState(c);
    setMarketState(c === "USD" ? "us" : "mena");
  };

  const setMarket = (m: MarketRegion) => {
    setMarketState(m);
    if (m === "us") {
      setCurrencyState("USD");
    } else if (currency === "USD") {
      setCurrencyState(detected.currency !== "USD" ? detected.currency : "KWD");
    }
  };

  const toggleLang = () => setLang((prev) => (prev === "en" ? "ar" : "en"));

  return (
    <LanguageContext.Provider
      value={{
        lang,
        setLang,
        toggleLang,
        dir,
        isAr: lang === "ar",
        currency,
        setCurrency,
        market,
        setMarket,
        detectedHint: detected.countryHint,
      }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLanguage must be used within LanguageProvider");
  return ctx;
}
