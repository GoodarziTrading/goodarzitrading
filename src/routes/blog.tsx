import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/site/PageHero";
import { useI18n } from "@/i18n/LanguageProvider";
import { getSiteUrl } from "@/lib/site-identity";

const posts = [
  {
    tag: { en: "Customs Update", fa: "به‌روزرسانی گمرکی", ar: "تحديثات جمركية" },
    title: {
      en: "New IRICA tariff rules for 2026: what importers need to know",
      fa: "قوانین جدید تعرفه‌ای گمرک ایران در سال ۲۰۲۶؛ نکاتی که واردکنندگان باید بدانند",
      ar: "قواعد التعرفة الجمركية الإيرانية الجديدة لعام 2026: ما يحتاج المستوردون إلى معرفته",
    },
    date: "2026-06-24",
    excerpt: {
      en: "A breakdown of tariff schedule changes affecting industrial machinery and consumer electronics.",
      fa: "مروری بر تغییرات جداول تعرفه که ماشین‌آلات صنعتی و لوازم الکترونیکی مصرفی را تحت تأثیر قرار می‌دهد.",
      ar: "عرض للتغييرات في جداول التعرفة التي تؤثر في الآلات الصناعية والإلكترونيات الاستهلاكية.",
    },
  },
  {
    tag: { en: "Market Analysis", fa: "تحلیل بازار", ar: "تحليل السوق" },
    title: {
      en: "Iran–China rail corridor: shipping times drop 30%",
      fa: "کریدور ریلی ایران و چین؛ کاهش ۳۰ درصدی زمان حمل",
      ar: "الممرّ السككي بين إيران والصين: انخفاض أوقات الشحن بنسبة 30٪",
    },
    date: "2026-06-18",
    excerpt: {
      en: "How infrastructure investment is changing landed-cost calculations for Asian sourcing.",
      fa: "سرمایه‌گذاری زیرساختی چگونه محاسبات هزینه تمام‌شده خرید از آسیا را تغییر می‌دهد.",
      ar: "كيف يغيّر الاستثمار في البنية التحتية حسابات التكلفة النهائية للتوريد من آسيا.",
    },
  },
  {
    tag: { en: "Guide", fa: "راهنما", ar: "دليل" },
    title: {
      en: "Letter of Credit: a step-by-step guide for Iranian importers",
      fa: "اعتبار اسنادی؛ راهنمای گام‌به‌گام برای واردکنندگان ایرانی",
      ar: "الاعتماد المستندي: دليل خطوة بخطوة للمستوردين الإيرانيين",
    },
    date: "2026-06-10",
    excerpt: {
      en: "From choosing the issuing bank to document compliance under UCP 600.",
      fa: "از انتخاب بانک گشاینده تا رعایت الزامات اسنادی بر اساس مقررات UCP 600.",
      ar: "من اختيار البنك المُصدر إلى مطابقة المستندات وفق قواعد UCP 600.",
    },
  },
  {
    tag: { en: "Insight", fa: "دیدگاه تجاری", ar: "رؤى تجارية" },
    title: {
      en: "Sourcing in Türkiye: what's working in 2026",
      fa: "تأمین کالا از ترکیه؛ روش‌های مؤثر در سال ۲۰۲۶",
      ar: "التوريد من تركيا: ما الذي ينجح في عام 2026",
    },
    date: "2026-05-28",
    excerpt: {
      en: "Product categories, minimum order quantities and practical supplier-verification tips.",
      fa: "دسته‌بندی کالاها، حداقل مقدار سفارش و نکات کاربردی برای ارزیابی تأمین‌کنندگان.",
      ar: "فئات المنتجات والحد الأدنى للطلب ونصائح عملية للتحقق من الموردين.",
    },
  },
  {
    tag: { en: "Customs Update", fa: "به‌روزرسانی گمرکی", ar: "تحديثات جمركية" },
    title: {
      en: "Incoterms 2020 vs 2010: what actually changed",
      fa: "اینکوترمز ۲۰۲۰ در مقایسه با ۲۰۱۰؛ چه تغییراتی واقعاً رخ داد؟",
      ar: "إنكوترمز 2020 مقارنة بإصدار 2010: ما الذي تغيّر فعلياً؟",
    },
    date: "2026-05-19",
    excerpt: {
      en: "A practical comparison of the changes international trade professionals should know.",
      fa: "مقایسه‌ای کاربردی از تغییراتی که فعالان تجارت بین‌الملل باید بشناسند.",
      ar: "مقارنة عملية للتغييرات التي ينبغي للعاملين في التجارة الدولية معرفتها.",
    },
  },
  {
    tag: { en: "Trade News", fa: "اخبار تجارت", ar: "أخبار التجارة" },
    title: {
      en: "Saffron exports hit a new record this quarter",
      fa: "صادرات زعفران در این فصل به رکورد تازه‌ای رسید",
      ar: "صادرات الزعفران تسجل رقماً قياسياً جديداً هذا الربع",
    },
    date: "2026-05-12",
    excerpt: {
      en: "Iranian saffron demand, premium-market trends and the pricing outlook.",
      fa: "تقاضا برای زعفران ایران، روند بازارهای ممتاز و چشم‌انداز قیمت.",
      ar: "الطلب على الزعفران الإيراني واتجاهات الأسواق الممتازة وتوقعات الأسعار.",
    },
  },
];

const copy = {
  en: {
    eyebrow: "Insights",
    title: "Trade news, guides and market analysis.",
    description: "Practical insights from our trade desk in Tehran and partners worldwide.",
    read: "Read article",
  },
  fa: {
    eyebrow: "مطالب و تحلیل‌ها",
    title: "اخبار تجارت، راهنماها و تحلیل بازار.",
    description: "دیدگاه‌های کاربردی از واحد بازرگانی ما در تهران و همکارانمان در بازارهای جهانی.",
    read: "مطالعه مطلب",
  },
  ar: {
    eyebrow: "رؤى ومقالات",
    title: "أخبار التجارة والأدلة وتحليل الأسواق.",
    description: "رؤى عملية من مكتبنا التجاري في طهران وشركائنا حول العالم.",
    read: "اقرأ المقال",
  },
};

export const Route = createFileRoute("/blog")({
  head: () => {
    const siteUrl = getSiteUrl();
    const title = "Trade Insights & Market Analysis | Goodarzi Trading";
    const description = "Trade news, import and export guides, customs updates and market analysis from Goodarzi Trading.";
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:url", content: `${siteUrl}/blog` },
        { property: "og:type", content: "website" },
      ],
      links: [{ rel: "canonical", href: `${siteUrl}/blog` }],
    };
  },
  component: Blog,
});

function Blog() {
  const { lang, dir } = useI18n();
  const c = copy[lang];
  return (
    <div dir={dir}>
      <PageHero eyebrow={c.eyebrow} title={c.title} description={c.description} />
      <section className="py-24">
        <div className="container-x grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {posts.map((post) => (
            <article key={post.date} className="group flex flex-col rounded-sm border border-border bg-card p-7 transition-shadow hover:shadow-[var(--shadow-card)]">
              <div className="flex items-center gap-3 text-xs">
                <span className="rounded-sm bg-[color:var(--navy-deep)] px-2.5 py-1 font-medium uppercase tracking-wider text-[color:var(--gold)]">{post.tag[lang]}</span>
                <time className="text-muted-foreground" dateTime={post.date}>{new Intl.DateTimeFormat(lang === "fa" ? "fa-IR" : lang === "ar" ? "ar" : "en", { dateStyle: "long" }).format(new Date(`${post.date}T12:00:00Z`))}</time>
              </div>
              <h2 className="mt-5 font-display text-xl leading-snug text-[color:var(--navy-deep)] group-hover:text-[color:var(--gold)]">{post.title[lang]}</h2>
              <p className="mt-3 flex-1 text-sm text-muted-foreground">{post.excerpt[lang]}</p>
              <div className="mt-6 text-xs font-medium uppercase tracking-[0.18em] text-[color:var(--gold)]">{c.read}</div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
