import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/site/PageHero";
import { useI18n } from "@/i18n/LanguageProvider";
import { getSiteUrl } from "@/lib/site-identity";

type Localized = { en: string; fa: string; ar: string };
type Term = { code: string; name: Localized; mode: Localized; description: Localized };

const terms: Term[] = [
  { code: "EXW", name: { en: "Ex Works", fa: "تحویل در محل کار", ar: "تحویل در محل فروشنده" }, mode: { en: "Any mode", fa: "همه شیوه‌های حمل", ar: "جميع وسائل النقل" }, description: { en: "Seller makes the goods available at its premises. The buyer arranges loading, export clearance and onward transport.", fa: "فروشنده کالا را در محل خود آماده تحویل می‌کند. بارگیری، ترخیص صادراتی و حمل بعدی بر عهده خریدار است.", ar: "يضع البائع البضاعة تحت تصرف المشتري في مقره، ويتولى المشتري التحميل والتخليص للتصدير والنقل اللاحق." } },
  { code: "FCA", name: { en: "Free Carrier", fa: "تحویل به حمل‌کننده", ar: "التسليم للناقل" }, mode: { en: "Any mode", fa: "همه شیوه‌های حمل", ar: "جميع وسائل النقل" }, description: { en: "Seller delivers the export-cleared goods to the buyer's nominated carrier at the agreed place.", fa: "فروشنده کالای ترخیص‌شده برای صادرات را در محل توافق‌شده به حمل‌کننده معرفی‌شده از سوی خریدار تحویل می‌دهد.", ar: "يسلم البائع البضاعة المخلصة للتصدير إلى الناقل الذي يعيّنه المشتري في المكان المتفق عليه." } },
  { code: "CPT", name: { en: "Carriage Paid To", fa: "کرایه حمل پرداخت‌شده تا", ar: "أجرة النقل مدفوعة إلى" }, mode: { en: "Any mode", fa: "همه شیوه‌های حمل", ar: "جميع وسائل النقل" }, description: { en: "Seller pays carriage to the named destination, while risk transfers when goods are handed to the first carrier.", fa: "فروشنده کرایه حمل تا مقصد تعیین‌شده را می‌پردازد، اما ریسک هنگام تحویل کالا به نخستین حمل‌کننده منتقل می‌شود.", ar: "يدفع البائع أجرة النقل إلى الوجهة المحددة، بينما تنتقل المخاطر عند تسليم البضاعة إلى أول ناقل." } },
  { code: "CIP", name: { en: "Carriage and Insurance Paid To", fa: "کرایه حمل و بیمه پرداخت‌شده تا", ar: "أجرة النقل والتأمين مدفوعة إلى" }, mode: { en: "Any mode", fa: "همه شیوه‌های حمل", ar: "جميع وسائل النقل" }, description: { en: "Like CPT, but the seller also arranges the required cargo insurance for the journey to the named destination.", fa: "مانند CPT است، با این تفاوت که فروشنده بیمه باربری موردنیاز تا مقصد تعیین‌شده را نیز تهیه می‌کند.", ar: "مثل CPT، لكن البائع يرتب أيضاً تأمين البضائع المطلوب طوال الرحلة إلى الوجهة المحددة." } },
  { code: "DAP", name: { en: "Delivered at Place", fa: "تحویل در محل مقصد", ar: "التسليم في المكان المحدد" }, mode: { en: "Any mode", fa: "همه شیوه‌های حمل", ar: "جميع وسائل النقل" }, description: { en: "Seller delivers the goods ready for unloading at the named destination. Buyer handles import clearance and duties.", fa: "فروشنده کالا را در مقصد تعیین‌شده و آماده تخلیه تحویل می‌دهد. ترخیص وارداتی و حقوق ورودی بر عهده خریدار است.", ar: "يسلم البائع البضاعة جاهزة للتفريغ في الوجهة المحددة، ويتولى المشتري التخليص للاستيراد والرسوم." } },
  { code: "DPU", name: { en: "Delivered at Place Unloaded", fa: "تحویل و تخلیه در محل مقصد", ar: "التسليم في المكان المحدد بعد التفريغ" }, mode: { en: "Any mode", fa: "همه شیوه‌های حمل", ar: "جميع وسائل النقل" }, description: { en: "Seller delivers and unloads the goods at the named destination. Import clearance remains the buyer's responsibility.", fa: "فروشنده کالا را در مقصد تعیین‌شده تحویل داده و تخلیه می‌کند. ترخیص وارداتی همچنان بر عهده خریدار است.", ar: "يسلم البائع البضاعة ويفرغها في الوجهة المحددة، بينما تبقى إجراءات الاستيراد على عاتق المشتري." } },
  { code: "DDP", name: { en: "Delivered Duty Paid", fa: "تحویل با پرداخت حقوق و عوارض", ar: "التسليم مع دفع الرسوم" }, mode: { en: "Any mode", fa: "همه شیوه‌های حمل", ar: "جميع وسائل النقل" }, description: { en: "Seller bears the costs and risks to the destination and handles import clearance and applicable duties and taxes.", fa: "فروشنده هزینه‌ها و ریسک‌ها تا مقصد را می‌پذیرد و ترخیص وارداتی و حقوق و مالیات مربوط را انجام می‌دهد.", ar: "يتحمل البائع التكاليف والمخاطر حتى الوجهة ويتولى التخليص للاستيراد والرسوم والضرائب المطبقة." } },
  { code: "FAS", name: { en: "Free Alongside Ship", fa: "تحویل در کنار کشتی", ar: "التسليم بجانب السفينة" }, mode: { en: "Sea and inland waterway", fa: "حمل دریایی و آبراه داخلی", ar: "النقل البحري والأنهار الداخلية" }, description: { en: "Seller places the goods alongside the vessel at the named port of shipment; risk transfers at that point.", fa: "فروشنده کالا را در کنار کشتی در بندر بارگیری تعیین‌شده قرار می‌دهد و ریسک در همان نقطه منتقل می‌شود.", ar: "يضع البائع البضاعة بجانب السفينة في ميناء الشحن المحدد، وتنتقل المخاطر عند تلك النقطة." } },
  { code: "FOB", name: { en: "Free on Board", fa: "تحویل روی عرشه کشتی", ar: "التسليم على ظهر السفينة" }, mode: { en: "Sea and inland waterway", fa: "حمل دریایی و آبراه داخلی", ar: "النقل البحري والأنهار الداخلية" }, description: { en: "Seller delivers the goods on board the vessel at the named port of shipment, cleared for export.", fa: "فروشنده کالای ترخیص‌شده برای صادرات را روی عرشه کشتی در بندر بارگیری تعیین‌شده تحویل می‌دهد.", ar: "يسلم البائع البضاعة المخلصة للتصدير على ظهر السفينة في ميناء الشحن المحدد." } },
  { code: "CFR", name: { en: "Cost and Freight", fa: "قیمت و کرایه حمل", ar: "التكلفة وأجرة الشحن" }, mode: { en: "Sea and inland waterway", fa: "حمل دریایی و آبراه داخلی", ar: "النقل البحري والأنهار الداخلية" }, description: { en: "Seller pays cost and freight to the destination port, but risk transfers once goods are on board at origin.", fa: "فروشنده هزینه و کرایه حمل تا بندر مقصد را می‌پردازد، اما ریسک با قرارگیری کالا روی کشتی در مبدأ منتقل می‌شود.", ar: "يدفع البائع التكلفة وأجرة الشحن إلى ميناء الوصول، لكن المخاطر تنتقل عند وضع البضاعة على السفينة في ميناء المغادرة." } },
  { code: "CIF", name: { en: "Cost, Insurance and Freight", fa: "قیمت، بیمه و کرایه حمل", ar: "التكلفة والتأمين وأجرة الشحن" }, mode: { en: "Sea and inland waterway", fa: "حمل دریایی و آبراه داخلی", ar: "النقل البحري والأنهار الداخلية" }, description: { en: "Like CFR, with the seller also arranging the minimum cargo insurance required by the rule.", fa: "مانند CFR است، با این تفاوت که فروشنده حداقل بیمه باربری مقرر در این قاعده را نیز تهیه می‌کند.", ar: "مثل CFR، مع قيام البائع أيضاً بترتيب الحد الأدنى من تأمين البضائع المطلوب بموجب القاعدة." } },
];

const copy = {
  en: { eyebrow: "Trade reference", title: "Incoterms 2020.", description: "The 11 ICC rules defining the responsibilities of buyers and sellers in international trade.", source: "Source: ICC Incoterms® 2020. This summary does not replace the official publication." },
  fa: { eyebrow: "مرجع تجارت بین‌الملل", title: "اینکوترمز ۲۰۲۰", description: "۱۱ قاعده اتاق بازرگانی بین‌المللی برای تعیین مسئولیت‌های خریدار و فروشنده در تجارت بین‌الملل.", source: "منبع: اینکوترمز ۲۰۲۰ اتاق بازرگانی بین‌المللی. این خلاصه جایگزین متن رسمی نیست." },
  ar: { eyebrow: "مرجع التجارة الدولية", title: "إنكوترمز 2020", description: "القواعد الإحدى عشرة لغرفة التجارة الدولية التي تحدد مسؤوليات البائع والمشتري في التجارة الدولية.", source: "المصدر: إنكوترمز 2020 لغرفة التجارة الدولية. هذا الملخص لا يحل محل المنشور الرسمي." },
};

export const Route = createFileRoute("/incoterms/")({
  head: () => {
    const siteUrl = getSiteUrl();
    const title = "Incoterms 2020 — International Trade Delivery Rules | Goodarzi Trading";
    const description = "A practical overview of the 11 Incoterms 2020 rules for buyers and sellers.";
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:type", content: "article" },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:url", content: `${siteUrl}/incoterms` },
      ],
      links: [{ rel: "canonical", href: `${siteUrl}/incoterms` }],
      scripts: [{
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Article",
          headline: title,
          description,
          inLanguage: ["en", "fa", "ar"],
          author: { "@type": "Organization", name: "Goodarzi Trading" },
          mainEntityOfPage: `${siteUrl}/incoterms`,
        }),
      }],
    };
  },
  component: IncotermsPage,
});

function IncotermsPage() {
  const { lang, dir } = useI18n();
  const c = copy[lang];
  return (
    <div dir={dir}>
      <PageHero eyebrow={c.eyebrow} title={c.title} description={c.description} />
      <section className="py-20">
        <div className="container-x grid gap-6 md:grid-cols-2">
          {terms.map((term) => (
            <article key={term.code} className="rounded-sm border border-border bg-card p-7 shadow-sm transition-shadow hover:shadow-[var(--shadow-elegant)]">
              <div className="flex items-baseline justify-between gap-3">
                <h2 className="font-display text-2xl text-[color:var(--navy-deep)]">{term.code} — {term.name[lang]}</h2>
                <span className="shrink-0 rounded-full bg-secondary px-3 py-1 text-[11px] font-medium text-[color:var(--navy)]">{term.mode[lang]}</span>
              </div>
              <p className="mt-4 text-sm leading-relaxed text-foreground/80">{term.description[lang]}</p>
            </article>
          ))}
        </div>
        <p className="container-x mt-10 text-center text-xs text-muted-foreground">{c.source}</p>
      </section>
    </div>
  );
}
