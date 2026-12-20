import { createFileRoute } from "@tanstack/react-router";
import { PageHero } from "@/components/site/PageHero";
import { useState } from "react";
import { Plus, Minus } from "lucide-react";
import { useI18n } from "@/i18n/LanguageProvider";
import { getSiteUrl } from "@/lib/site-identity";

const faqs = [
  {
    en: ["What services does Goodarzi Trading provide?", "Import, export, customs clearance and consulting, international logistics, product sourcing, supplier verification, trade documentation and freight coordination."],
    fa: ["بازرگانی گودرزی چه خدماتی ارائه می‌دهد؟", "واردات، صادرات، ترخیص و مشاوره گمرکی، لجستیک بین‌المللی، تأمین کالا، ارزیابی تأمین‌کننده، تهیه اسناد تجاری و هماهنگی حمل."],
    ar: ["ما الخدمات التي تقدمها غودرزي للتجارة؟", "الاستيراد والتصدير والتخليص والاستشارات الجمركية والخدمات اللوجستية الدولية وتوريد المنتجات والتحقق من الموردين وإعداد المستندات التجارية وتنسيق الشحن."]
  },
  {
    en: ["Which countries do you work with?", "We coordinate trade and logistics with partners in more than 40 countries across the Middle East, Europe, Asia and other markets."],
    fa: ["با کدام کشورها همکاری می‌کنید؟", "با شرکای تجاری و لجستیکی در بیش از ۴۰ کشور در خاورمیانه، اروپا، آسیا و سایر بازارها همکاری می‌کنیم."],
    ar: ["ما الدول التي تعملون معها؟", "ننسق التجارة والخدمات اللوجستية مع شركاء في أكثر من 40 دولة في الشرق الأوسط وأوروبا وآسيا وأسواق أخرى."]
  },
  {
    en: ["How quickly do you respond to quote requests?", "Our trade desk aims to respond within one business day after receiving the information needed to assess the request."],
    fa: ["چه مدت پس از درخواست قیمت پاسخ می‌دهید؟", "واحد بازرگانی ما تلاش می‌کند پس از دریافت اطلاعات لازم برای بررسی درخواست، حداکثر ظرف یک روز کاری پاسخ دهد."],
    ar: ["متى تردون على طلبات عروض الأسعار؟", "يسعى مكتبنا التجاري إلى الرد خلال يوم عمل واحد بعد استلام المعلومات اللازمة لدراسة الطلب."]
  },
  {
    en: ["Is Goodarzi Trading officially registered?", "Goodarzi Trading is a registered Iranian trading business and a member of the Tehran Chamber of Commerce. Company details can be provided during buyer verification."],
    fa: ["آیا بازرگانی گودرزی به‌صورت رسمی ثبت شده است؟", "بازرگانی گودرزی یک مجموعه تجاری ثبت‌شده در ایران و عضو اتاق بازرگانی تهران است. اطلاعات ثبتی شرکت در فرایند احراز هویت خریدار ارائه می‌شود."],
    ar: ["هل غودرزي للتجارة مسجلة رسمياً؟", "غودرزي للتجارة منشأة تجارية إيرانية مسجلة وعضو في غرفة تجارة طهران. ويمكن تقديم بيانات الشركة خلال إجراءات التحقق من المشتري."]
  },
  {
    en: ["Do you handle Letters of Credit (L/C)?", "We can discuss documentary-credit requirements, bank coordination and document preparation subject to the transaction, banking route and applicable restrictions."],
    fa: ["آیا در معاملات اعتبار اسنادی (L/C) همکاری می‌کنید؟", "بسته به نوع معامله، مسیر بانکی و محدودیت‌های قابل اعمال، امکان بررسی الزامات اعتبار اسنادی، هماهنگی بانکی و آماده‌سازی اسناد وجود دارد."],
    ar: ["هل تتعاملون مع الاعتمادات المستندية؟", "يمكننا بحث متطلبات الاعتماد المستندي والتنسيق المصرفي وإعداد الوثائق وفقاً للصفقة والمسار المصرفي والقيود المعمول بها."]
  },
  {
    en: ["Can you source a product that is not listed on the website?", "Send us the product specification, quantity and destination. We can review sourcing feasibility and supplier verification."],
    fa: ["آیا کالایی را که در وب‌سایت فهرست نشده تأمین می‌کنید؟", "مشخصات کالا، مقدار موردنیاز و مقصد را ارسال کنید تا امکان تأمین و ارزیابی فروشنده بررسی شود."],
    ar: ["هل يمكنكم توفير منتج غير مدرج على الموقع؟", "أرسل مواصفات المنتج والكمية المطلوبة والوجهة لنتمكن من دراسة إمكانية التوريد والتحقق من المورد."]
  },
  {
    en: ["Which Incoterms do you work with?", "Delivery terms are agreed for each transaction. Common options include EXW, FCA, FOB, CFR, CIF, CPT, CIP, DAP and DDP, where appropriate."],
    fa: ["با کدام قواعد اینکوترمز کار می‌کنید؟", "شرایط تحویل برای هر معامله جداگانه توافق می‌شود. گزینه‌های رایج شامل EXW، FCA، FOB، CFR، CIF، CPT، CIP، DAP و DDP است؛ در صورت تناسب با نوع حمل."],
    ar: ["ما قواعد الإنكوترمز التي تعملون بها؟", "يتم الاتفاق على شروط التسليم لكل صفقة. وتشمل الخيارات الشائعة EXW وFCA وFOB وCFR وCIF وCPT وCIP وDAP وDDP عند ملاءمتها."]
  },
  {
    en: ["Do you provide customs consulting without handling the shipment?", "Yes. We can discuss standalone advisory work on tariff classification, customs procedures, documentation and compliance."],
    fa: ["آیا مشاوره گمرکی بدون انجام حمل و ترخیص نیز ارائه می‌دهید؟", "بله. امکان ارائه خدمات مشاوره مستقل درباره طبقه‌بندی تعرفه‌ای، تشریفات گمرکی، اسناد و الزامات انطباق وجود دارد."],
    ar: ["هل تقدمون استشارات جمركية دون تولي الشحنة؟", "نعم. يمكننا تقديم استشارات مستقلة بشأن التصنيف الجمركي والإجراءات والمستندات ومتطلبات الامتثال."]
  },
];

const copy = {
  en: { eyebrow: "FAQ", title: "Frequently asked questions." },
  fa: { eyebrow: "پرسش‌های متداول", title: "پاسخ به پرسش‌های رایج." },
  ar: { eyebrow: "الأسئلة الشائعة", title: "إجابات عن الأسئلة المتكررة." },
};

export const Route = createFileRoute("/faq")({
  head: () => {
    const siteUrl = getSiteUrl();
    const title = "Frequently Asked Questions | Goodarzi Trading";
    const description = "Answers about Goodarzi Trading's import, export, saffron supply, customs and international logistics services.";
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:url", content: `${siteUrl}/faq` },
        { property: "og:type", content: "website" },
      ],
      links: [{ rel: "canonical", href: `${siteUrl}/faq` }],
      scripts: [{
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqs.map((f) => ({
            "@type": "Question",
            name: f.en[0],
            acceptedAnswer: { "@type": "Answer", text: f.en[1] },
          })),
        }),
      }],
    };
  },
  component: FAQ,
});

function FAQ() {
  const { lang, dir } = useI18n();
  const [open, setOpen] = useState<number | null>(0);
  const c = copy[lang];
  return (
    <div dir={dir}>
      <PageHero eyebrow={c.eyebrow} title={c.title} />
      <section className="py-24">
        <div className="container-x mx-auto max-w-3xl space-y-3">
          {faqs.map((faq, i) => {
            const isOpen = open === i;
            return (
              <div key={faq.en[0]} className="rounded-sm border border-border bg-card">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                  onClick={() => setOpen(isOpen ? null : i)}
                >
                  <span className="font-display text-lg text-[color:var(--navy-deep)]">{faq[lang][0]}</span>
                  {isOpen ? <Minus className="h-5 w-5 shrink-0 text-[color:var(--gold)]" /> : <Plus className="h-5 w-5 shrink-0 text-[color:var(--gold)]" />}
                </button>
                {isOpen && <div className="border-t border-border px-6 py-5 text-sm leading-relaxed text-muted-foreground">{faq[lang][1]}</div>}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
