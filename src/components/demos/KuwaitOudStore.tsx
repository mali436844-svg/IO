import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import perfume1 from "../../assets/demo/perfume-1.jpg";
import perfume2 from "../../assets/demo/perfume-2.jpg";
import perfume3 from "../../assets/demo/perfume-3.jpg";
import perfume4 from "../../assets/demo/perfume-4.jpg";
import { ALIRAZA_WHATSAPP_INTL } from "../../utils/whatsapp";

interface Product {
  id: string;
  nameEn: string;
  nameAr: string;
  notesEn: string;
  notesAr: string;
  priceKWD: number;
  image: string;
  badgeEn: string;
  badgeAr: string;
}

const PRODUCTS: Product[] = [
  {
    id: "oud-royal",
    nameEn: "Oud Al-Salam Royal",
    nameAr: "عود السلام الملكي",
    notesEn: "Cambodian Oud · Saffron · Amber",
    notesAr: "عود كمبودي · زعفران · عنبر",
    priceKWD: 28.5,
    image: perfume1,
    badgeEn: "Bestseller",
    badgeAr: "الأكثر مبيعاً",
  },
  {
    id: "sabah-extrait",
    nameEn: "Sabah Al-Kuwait Extrait",
    nameAr: "صباح الكويت إكستريه",
    notesEn: "Rose Taif · Vanilla · Musk",
    notesAr: "ورد طائفي · فانيليا · مسك",
    priceKWD: 34.0,
    image: perfume2,
    badgeEn: "Limited Edition",
    badgeAr: "إصدار محدود",
  },
  {
    id: "amber-elixir",
    nameEn: "Obsidian Amber Elixir",
    nameAr: "أمبر إكسير الأسود",
    notesEn: "Black Oud · Leather · Frankincense",
    notesAr: "عود أسود · جلود · لبان",
    priceKWD: 42.0,
    image: perfume3,
    badgeEn: "New Arrival",
    badgeAr: "وصل حديثاً",
  },
  {
    id: "safa-blend",
    nameEn: "Safa Private Blend",
    nameAr: "صفا الخلطة الخاصة",
    notesEn: "Pure Hindi Oud · Cardamom · Oud Wood",
    notesAr: "عود هندي نقي · هيل · خشب العود",
    priceKWD: 49.5,
    image: perfume4,
    badgeEn: "VIP Gift Box",
    badgeAr: "هدية فاخرة",
  },
];

export function KuwaitOudStore() {
  const [ar, setAr] = useState(true);
  const [cart, setCart] = useState<Record<string, number>>({});
  const [cartOpen, setCartOpen] = useState(false);
  const [category, setCategory] = useState<"all" | "classic" | "exotic">("all");

  const cartCount = Object.values(cart).reduce((a, b) => a + b, 0);
  const cartTotal = Object.entries(cart).reduce((sum, [id, qty]) => {
    const p = PRODUCTS.find((x) => x.id === id);
    return sum + (p ? p.priceKWD * qty : 0);
  }, 0);

  const addToCart = (id: string) => {
    setCart((prev) => ({ ...prev, [id]: (prev[id] || 0) + 1 }));
    setCartOpen(true);
  };

  const updateQty = (id: string, delta: number) => {
    setCart((prev) => {
      const next = { ...prev, [id]: Math.max(0, (prev[id] || 0) + delta) };
      if (next[id] === 0) delete next[id];
      return next;
    });
  };

  const waOrderUrl = `https://wa.me/${ALIRAZA_WHATSAPP_INTL}?text=${encodeURIComponent(
    ar
      ? `مرحباً دار العود، أود تأكيد طلبي بقيمة ${cartTotal.toFixed(3)} د.ك (${cartCount} عطور)`
      : `Hello Dar Oud, I would like to confirm my order of ${cartCount} items totaling KWD ${cartTotal.toFixed(3)}`
  )}`;

  return (
    <div
      dir={ar ? "rtl" : "ltr"}
      className="min-h-screen bg-[#FAF7F1] text-[#1C1917] antialiased"
      style={{
        fontFamily: ar
          ? "'IBM Plex Sans Arabic', sans-serif"
          : "'Plus Jakarta Sans', sans-serif",
      }}
    >
      <div className="bg-[#1C1917] text-[#F5EDE2] text-center py-2 px-3 text-[12px] font-medium">
        {ar
          ? "🇰🇼 توصيل مجاني للطلبات فوق ٢٥ د.ك · الدفع عبر كي نت، تابي أو عند الاستلام"
          : "🇰🇼 Free delivery across Kuwait over KWD 25 · KNET, Tabby & Cash on Delivery"}
      </div>

      <header className="bg-[#FAF7F1]/95 backdrop-blur-md border-b border-[#E8E0D2] sticky top-0 z-30">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3.5 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-full bg-[#1C1917] text-[#D6B370] flex items-center justify-center font-serif italic text-[18px]">
              د
            </div>
            <div>
              <div className="font-extrabold tracking-[0.12em] text-[16px] leading-none">
                {ar ? "دار العود الكويت" : "DAR OUD"}
              </div>
              <div className="text-[10px] text-[#8A7B68] tracking-wider mt-0.5">
                {ar ? "KUWAIT · عطور فاخرة" : "دار العود · SINCE 2016"}
              </div>
            </div>
          </div>

          <nav className="hidden md:flex items-center gap-6 text-[13.5px] font-medium text-[#4A4238]">
            <a href="#store-collection" className="hover:text-[#9C6D24]">
              {ar ? "المجموعة" : "Collection"}
            </a>
            <a href="#store-bestsellers" className="hover:text-[#9C6D24]">
              {ar ? "الأكثر مبيعاً" : "Bestsellers"}
            </a>
            <a href="#store-delivery" className="hover:text-[#9C6D24]">
              {ar ? "التوصيل والدفع" : "Delivery & Payment"}
            </a>
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setAr((v) => !v)}
              className="px-3 py-1.5 rounded-full border border-[#D8CCB8] bg-white text-[11.5px] font-semibold text-[#1C1917] cursor-pointer"
            >
              {ar ? "English" : "العربية"}
            </button>
            <button
              type="button"
              onClick={() => setCartOpen(true)}
              className="flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#1C1917] text-white text-[12px] font-semibold cursor-pointer"
            >
              <i className="bi bi-bag" />
              <span>{ar ? `السلة (${cartCount})` : `Bag (${cartCount})`}</span>
            </button>
          </div>
        </div>
      </header>

      <section id="store-bestsellers" className="max-w-6xl mx-auto px-4 sm:px-6 pt-8 pb-12 lg:py-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-6 order-2 lg:order-1">
            <div className="inline-block px-3 py-1 rounded-full bg-[#F0E6D6] text-[#8A5E1C] text-[11px] font-semibold tracking-wide mb-4">
              {ar ? "أصالة الكويت · من قلب الكويت الحبيب" : "PROUDLY KUWAITI · SINCE 2016"}
            </div>
            <h1 className="text-[32px] sm:text-[46px] font-extrabold tracking-[-0.02em] leading-[1.15] text-[#1C1917] mb-4">
              {ar ? "عطرك يحكي عن حضورك في المجلس" : "Signature Oud Crafted for Kuwait Majlis"}
            </h1>
            <p className="text-[15px] leading-[1.75] text-[#6B5F52] mb-6 max-w-lg">
              {ar
                ? "عود طبيعي معتّق ومخلطات شرقية فاخرة معبأة بعناية في السالمية. توصيل سريع في نفس اليوم لجميع مناطق الكويت مع ضمان الاسترجاع خلال ٧ أيام."
                : "Aged natural oud and rich oriental blends crafted with care in Salmiya. Same-day express delivery across Kuwait governorates with 7-day freshness guarantee."}
            </p>
            <div className="flex flex-wrap items-center gap-3 mb-6">
              <a
                href="#store-collection"
                className="px-6 py-3 rounded-full bg-[#1C1917] text-white text-[14px] font-semibold"
              >
                {ar ? "تسوّق العطور الآن" : "Shop Bestsellers"}
              </a>
              <a
                href={`https://wa.me/${ALIRAZA_WHATSAPP_INTL}?text=${encodeURIComponent("مرحباً دار العود، أرغب بالاستفسار عن عطوركم المتوفرة اليوم في الكويت")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-3 rounded-full bg-[#25D366] text-white text-[14px] font-semibold inline-flex items-center gap-2"
              >
                <i className="bi bi-whatsapp" />
                <span>{ar ? "اطلب عبر واتساب" : "Order on WhatsApp"}</span>
              </a>
            </div>
            <div className="flex flex-wrap items-center gap-3 text-[12px] font-semibold text-[#4E4439]">
              <span className="px-2.5 py-1 rounded bg-white border border-[#E4DAC8]">KNET</span>
              <span className="px-2.5 py-1 rounded bg-white border border-[#E4DAC8]">Apple Pay</span>
              <span className="px-2.5 py-1 rounded bg-white border border-[#E4DAC8]">Tabby</span>
              <span className="text-[#8A5E1C]">{ar ? "✓ الدفع عند الاستلام" : "✓ COD Accepted"}</span>
            </div>
          </div>

          <div className="lg:col-span-6 order-1 lg:order-2">
            <div className="relative rounded-[28px] overflow-hidden bg-[#EDE4D4] aspect-[16/10] border border-[#E2D7C5] shadow-lg">
              <img src={perfume1} alt="Luxury Oud Perfume Bottle" className="w-full h-full object-cover" />
              <div className="absolute bottom-3 inset-x-3 bg-white/90 backdrop-blur-md rounded-2xl px-4 py-2.5 flex items-center justify-between border border-white/60">
                <div>
                  <div className="text-[12px] font-bold text-[#1C1917]">
                    {ar ? "أيقونة الدار · عود السلام" : "Signature · Oud Al-Salam Royal"}
                  </div>
                  <div className="text-[10.5px] text-[#7C6F5E]">100ml Eau de Parfum</div>
                </div>
                <div className="text-[15px] font-extrabold text-[#1C1917] font-mono">KWD 28.500</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="store-collection" className="max-w-6xl mx-auto px-4 sm:px-6 pb-16">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
          <h2 className="text-[24px] font-extrabold text-[#1C1917]">
            {ar ? "تشكيلة الموسم المختارة" : "Curated Bestsellers"}
          </h2>
          <div className="flex items-center gap-2">
            {(
              [
                { id: "all", labelEn: "All", labelAr: "الكل" },
                { id: "classic", labelEn: "Pure Oud", labelAr: "العود النقي" },
                { id: "exotic", labelEn: "Signature", labelAr: "خلطات الدار" },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setCategory(tab.id)}
                className={`px-3.5 py-1.5 rounded-full text-[12px] font-semibold cursor-pointer transition-colors ${
                  category === tab.id
                    ? "bg-[#1C1917] text-white"
                    : "bg-white text-[#6B5F52] border border-[#E4DAC8]"
                }`}
              >
                {ar ? tab.labelAr : tab.labelEn}
              </button>
            ))}
          </div>
        </div>

        <div className="row g-4">
          {(category === "all"
            ? PRODUCTS
            : PRODUCTS.filter((_, i) => (category === "classic" ? i % 2 === 0 : i % 2 === 1))
          ).map((p) => (
            <div key={p.id} className="col-6 col-lg-3 flex">
              <div className="bg-white rounded-2xl overflow-hidden border border-[#EAE2D5] flex-1 flex flex-col shadow-sm">
                <div className="relative aspect-square bg-[#F3EEE6] overflow-hidden">
                  <img
                    src={p.image}
                    alt={ar ? p.nameAr : p.nameEn}
                    className="w-full h-full object-cover"
                  />
                  <span className="absolute top-2 start-2 px-2 py-0.5 rounded-full bg-white/95 text-[10px] font-bold text-[#8A5E1C] shadow-sm">
                    {ar ? p.badgeAr : p.badgeEn}
                  </span>
                </div>
                <div className="p-3.5 flex flex-col flex-grow justify-between">
                  <div>
                    <h3 className="text-[13.5px] sm:text-[14.5px] font-bold text-[#1C1917] leading-snug mb-1">
                      {ar ? p.nameAr : p.nameEn}
                    </h3>
                    <p className="text-[11px] text-[#7A6E60] leading-snug mb-3">
                      {ar ? p.notesAr : p.notesEn}
                    </p>
                  </div>
                  <div>
                    <div className="text-[15px] font-extrabold font-mono text-[#1C1917] mb-2.5" dir="ltr">
                      KWD {p.priceKWD.toFixed(3)}
                    </div>
                    <button
                      type="button"
                      onClick={() => addToCart(p.id)}
                      className="w-full py-2 rounded-xl bg-[#1C1917] hover:bg-[#9C6D24] text-white text-[12px] font-semibold transition-colors cursor-pointer"
                    >
                      {ar ? "أضف للسلة" : "Add to Bag"}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section id="store-delivery" className="bg-[#1C1917] text-white py-12 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-3 gap-6 text-center">
          <div>
            <i className="bi bi-truck text-[24px] text-[#D6B370]" />
            <h4 className="font-bold text-[15px] mt-2">
              {ar ? "توصيل لجميع مناطق الكويت" : "All Kuwait Governorates"}
            </h4>
            <p className="text-[12px] text-[#C8BFB2] mt-1">
              {ar
                ? "الكويت، الأحمدي، حولي، الفروانية، الجهراء، مبارك الكبير"
                : "Kuwait City, Hawalli, Ahmadi, Farwaniya, Jahra & Mubarak Al-Kabeer"}
            </p>
          </div>
          <div>
            <i className="bi bi-shield-check text-[24px] text-[#D6B370]" />
            <h4 className="font-bold text-[15px] mt-2">
              {ar ? "أصلي ١٠٠٪ مضمون" : "100% Authentic Guarantee"}
            </h4>
            <p className="text-[12px] text-[#C8BFB2] mt-1">
              {ar
                ? "مستورد مباشرة من أفضل معاصر العود في العالم"
                : "Directly sourced from authentic oud distilleries worldwide"}
            </p>
          </div>
          <div>
            <i className="bi bi-credit-card-2-front text-[24px] text-[#D6B370]" />
            <h4 className="font-bold text-[15px] mt-2">
              {ar ? "دفع مرن وسهل" : "Flexible Payments"}
            </h4>
            <p className="text-[12px] text-[#C8BFB2] mt-1">
              {ar
                ? "KNET · Apple Pay · تابي ٤ دفعات · الدفع عند الاستلام"
                : "KNET · Apple Pay · Tabby 4x installments · COD"}
            </p>
          </div>
        </div>
      </section>

      <footer className="bg-[#12100E] text-[#A89C8D] py-6 text-center text-[12px]">
        <div className="max-w-6xl mx-auto px-4">
          © 2026 Dar Oud Kuwait · Al-Salmiya, Salem Al-Mubarak St · Commercial License KWT-CR-48210
        </div>
      </footer>

      <AnimatePresence>
        {cartOpen && (
          <div className="fixed inset-0 z-50 flex justify-end">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setCartOpen(false)}
              className="absolute inset-0 bg-black/50"
            />
            <motion.div
              initial={{ x: ar ? -380 : 380 }}
              animate={{ x: 0 }}
              exit={{ x: ar ? -380 : 380 }}
              transition={{ type: "spring", stiffness: 320, damping: 32 }}
              className="relative z-10 w-full max-w-sm h-full bg-[#FAF7F1] p-5 flex flex-col shadow-2xl"
            >
              <div className="flex items-center justify-between pb-4 border-b border-[#E8E0D2]">
                <h3 className="font-bold text-[17px]">
                  {ar ? "سلة المشتريات" : "Your Shopping Bag"} ({cartCount})
                </h3>
                <button
                  type="button"
                  onClick={() => setCartOpen(false)}
                  aria-label="Close bag"
                  className="p-2 rounded-full bg-[#EFE8DC] cursor-pointer"
                >
                  <i className="bi bi-x-lg text-[13px]" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto py-4 space-y-3">
                {cartCount === 0 ? (
                  <p className="text-[14px] text-[#7A6E60] text-center py-8">
                    {ar
                      ? "السلة فارغة حالياً — أضف عطراً من مجموعتنا"
                      : "Your bag is empty — add a scent to begin."}
                  </p>
                ) : (
                  PRODUCTS.filter((p) => cart[p.id]).map((p) => (
                    <div
                      key={p.id}
                      className="flex items-center gap-3 bg-white p-2.5 rounded-xl border border-[#EAE2D5]"
                    >
                      <img src={p.image} alt="" className="w-14 h-14 rounded-lg object-cover" />
                      <div className="flex-1 min-w-0">
                        <div className="text-[12.5px] font-bold truncate">
                          {ar ? p.nameAr : p.nameEn}
                        </div>
                        <div className="text-[12px] font-mono text-[#8A5E1C]">
                          KWD {(p.priceKWD * cart[p.id]).toFixed(3)}
                        </div>
                        <div className="flex items-center gap-2 mt-1.5">
                          <button
                            type="button"
                            onClick={() => updateQty(p.id, -1)}
                            className="w-6 h-6 rounded bg-[#EFE8DC] text-[12px] font-bold cursor-pointer"
                          >
                            -
                          </button>
                          <span className="text-[12px] font-mono">{cart[p.id]}</span>
                          <button
                            type="button"
                            onClick={() => updateQty(p.id, 1)}
                            className="w-6 h-6 rounded bg-[#EFE8DC] text-[12px] font-bold cursor-pointer"
                          >
                            +
                          </button>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>

              <div className="pt-4 border-t border-[#E8E0D2]">
                <div className="flex justify-between font-bold text-[15px] mb-3">
                  <span>{ar ? "المجموع الكلي" : "Total"}</span>
                  <span dir="ltr" className="font-mono">
                    KWD {cartTotal.toFixed(3)}
                  </span>
                </div>
                <a
                  href={waOrderUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3 rounded-xl bg-[#25D366] text-white text-[14px] font-bold flex items-center justify-center gap-2"
                >
                  <i className="bi bi-whatsapp" />
                  <span>{ar ? "تأكيد الطلب عبر واتساب" : "Confirm Order on WhatsApp"}</span>
                </a>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
