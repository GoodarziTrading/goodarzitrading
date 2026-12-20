import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowRight, MessageCircle } from "lucide-react";
import { Breadcrumbs, breadcrumbSchema } from "@/components/site/Breadcrumbs";
import { SaffronPriceTable } from "@/components/site/SaffronPriceTable";
import { getSiteEmail, getSiteUrl } from "@/lib/site-identity";
import { whatsappLink } from "@/lib/whatsapp";
import { useI18n } from "@/i18n/LanguageProvider";
import { saffronCopy } from "@/i18n/saffron-copy";

const TITLE = "{t("priceTitle")} 2026 | Wholesale Prices per KG – Goodarzi Trading";
const DESCRIPTION =
  "Check the Iranian saffron wholesale price list from Goodarzi Trading in USD per kg. Compare Super Negin, Negin, Sargol, Pushal and other grades, review bulk saffron prices, and request a direct export quotation from our Tehran-based supplier.";

const FAQS = [
  {
    q: "How much does Iranian saffron cost per kilogram?",
    a: "Prices depend on grade, quality, quantity, packing and delivery terms. Our table shows current published reference prices in USD per net kilogram. Request a written quotation to confirm the price for your order.",
  },
  {
    q: "Are these retail or wholesale saffron prices?",
    a: "The listed amounts are wholesale reference prices per net kilogram, not retail pack prices. Final quotations depend on the order details and agreed delivery terms.",
  },
  {
    q: "Which Iranian saffron grades are available?",
    a: "The published list includes Super Negin, Negin, Sargol, Pushal, Dasteh, Narmeh and White Saffron (Rishe), subject to availability and confirmation.",
  },
  {
    q: "How do I request an export quotation?",
    a: "Send your required grade, quantity, packing format and destination. Goodarzi Trading will confirm availability, the applicable price and the proposed shipment terms in a written quotation.",
  },
];

export const Route = createFileRoute("/saffron-price-list")({
  head: () => {
    const siteUrl = getSiteUrl();
    const pageUrl = `${siteUrl}/saffron-price-list`;
    const email = getSiteEmail();
    return {
      meta: [
        { title: TITLE },
        { name: "description", content: DESCRIPTION },
        {
          name: "keywords",
          content:
            "saffron price, saffron price per kg, Iranian saffron price, wholesale saffron price, bulk saffron price, Super Negin saffron price, Negin saffron price, Sargol saffron price, Pushal saffron price, saffron price list, saffron wholesale price per kg, Iranian saffron wholesale price list 2026",
        },
        { property: "og:title", content: TITLE },
        { property: "og:description", content: DESCRIPTION },
        { property: "og:type", content: "website" },
        { property: "og:url", content: pageUrl },
        { property: "og:image", content: `${siteUrl}/saffron.jpg` },
        { name: "twitter:card", content: "summary_large_image" },
        { name: "twitter:title", content: TITLE },
        { name: "twitter:description", content: DESCRIPTION },
        { name: "twitter:image", content: `${siteUrl}/saffron.jpg` },
      ],
      links: [{ rel: "canonical", href: pageUrl }],
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "CollectionPage",
            name: TITLE,
            description: DESCRIPTION,
            url: pageUrl,
            inLanguage: "en",
            isPartOf: { "@type": "WebSite", name: "Goodarzi Trading", url: siteUrl },
            about: { "@type": "Thing", name: "Iranian saffron wholesale prices" },
            publisher: { "@type": "Organization", name: "Goodarzi Trading", url: siteUrl, email },
          }),
        },
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: FAQS.map((f) => ({
              "@type": "Question",
              name: f.q,
              acceptedAnswer: { "@type": "Answer", text: f.a },
            })),
          }),
        },
        {
          type: "application/ld+json",
          children: JSON.stringify(
            breadcrumbSchema([
              { name: "Home", url: `${siteUrl}/` },
              { name: "Saffron Price List", url: pageUrl },
            ]),
          ),
        },
      ],
    };
  },
  component: SaffronPriceListPage,
});

function SaffronPriceListPage() {
  const { lang, dir } = useI18n();
  const t = (key: Parameters<typeof saffronCopy>[1]) => saffronCopy(lang, key);
  const email = getSiteEmail();
  const wa = whatsappLink(
    "Hello Goodarzi Trading, please send me a saffron export quotation.\nGrade: \nQuantity: \nPacking: \nDestination: ",
  );

  return (
    <div lang={lang} dir={dir}>
      <Breadcrumbs items={[{ label: "Home", to: "/" }, { label: "Saffron Price List" }]} />
      <section className="bg-[color:var(--navy-deep)] text-white">
        <div className="container-x grid gap-10 py-16 md:grid-cols-2 md:items-center md:py-20">
          <div>
            <span className="eyebrow">{t("priceEyebrow")}</span>
            <h1 className="mt-4 font-display text-4xl font-semibold leading-[1.1] md:text-5xl">
              Iranian Saffron Price List
            </h1>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-white/75">
              Compare published wholesale reference prices for Iranian saffron by grade, shown in US dollars per net kilogram.
              Goodarzi Trading supplies export orders from Iran and confirms availability, packing and shipment terms by quotation. This page helps importers and distributors compare Iranian saffron prices per kg and plan bulk orders.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#saffron-live-prices" className="inline-flex items-center gap-2 rounded-sm bg-[color:var(--gold)] px-6 py-3.5 text-sm font-semibold text-[color:var(--navy-deep)]">
                View price table <ArrowRight className="h-4 w-4" />
              </a>
              <Link to="/inquiry" search={{ product: "iranian-saffron" } as never} className="inline-flex items-center gap-2 rounded-sm border border-white/25 px-6 py-3.5 text-sm font-medium text-white hover:bg-white/10">
                Request a Quote
              </Link>
              <a href={wa} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-sm border border-white/25 px-6 py-3.5 text-sm font-medium text-white hover:bg-white/10">
                <MessageCircle className="h-4 w-4" /> WhatsApp
              </a>
            </div>
            <p className="mt-5 text-sm text-white/75">
              Email: <a href={`mailto:${email}`} className="font-semibold underline">{email}</a>
              {" · "}Office: <a href="tel:+982144511076" className="font-semibold">+98 21 44511076</a>
            </p>
          </div>
          <div className="overflow-hidden rounded-sm">
            <img src="/saffron.jpg" alt="Iranian saffron threads prepared for wholesale export" width={1200} height={900} className="h-full w-full object-cover" decoding="async" />
          </div>
        </div>
      </section>

      <section className="py-12">
        <div className="container-x max-w-4xl">
          <SaffronPriceTable />
          <div className="mt-12">
            <h2 className="font-display text-2xl font-semibold text-[color:var(--navy-deep)] md:text-3xl">{t("understandGrades")}</h2>
            <div className="mt-5 grid gap-5 md:grid-cols-2">
              <article className="rounded-sm border border-border bg-card p-6">
                <h3 className="font-display text-lg font-semibold text-[color:var(--navy-deep)]">{t("premiumGrades")}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{t("premiumDesc")}</p>
              </article>
              <article className="rounded-sm border border-border bg-card p-6">
                <h3 className="font-display text-lg font-semibold text-[color:var(--navy-deep)]">Sargol</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">Red saffron stigmas separated from the yellow style portion, used by wholesale buyers, repackers and food manufacturers.</p>
              </article>
              <article className="rounded-sm border border-border bg-card p-6">
                <h3 className="font-display text-lg font-semibold text-[color:var(--navy-deep)]">Pushal</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">Saffron threads that retain a small part of the yellow style, giving the grade its characteristic appearance.</p>
              </article>
              <article className="rounded-sm border border-border bg-card p-6">
                <h3 className="font-display text-lg font-semibold text-[color:var(--navy-deep)]">Other listed grades</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">Dasteh (Dokhtarpich), Narmeh and White Saffron (Rishe) are also shown in the published price table.</p>
              </article>
            </div>
          </div>

          <div className="mt-12">
            <h2 className="font-display text-2xl font-semibold text-[color:var(--navy-deep)] md:text-3xl">{t("directExporter")}</h2>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              Goodarzi Trading is a Tehran-based trading and export company and an active member of the Tehran Chamber of Commerce.
              We source Iranian saffron from the Khorasan region and work with buyers on grade selection, export packing, required
              quality documents and international shipment arrangements.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              To receive a proforma invoice, please specify the grade, net quantity, packaging requirements and destination.
              The prices above are reference prices and should be reconfirmed in a written quotation before payment or order confirmation.
            </p>
          </div>

          <div className="mt-12">
            <h2 className="font-display text-2xl font-semibold text-[color:var(--navy-deep)] md:text-3xl">{t("supply")}</h2>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
              Goodarzi Trading is an Iranian saffron exporter and wholesale supplier based in Tehran. We source saffron from Khorasan and support enquiries from importers, distributors, repackers and food manufacturers. For grade descriptions, sourcing information and export documentation, visit our <Link to="/iranian-saffron-exporter" className="font-semibold underline">Iranian saffron exporter page</Link>. The price table above is a reference list; final offers are confirmed in a written quotation.
            </p>
          </div>
          <div className="mt-12">
            <h2 className="font-display text-2xl font-semibold text-[color:var(--navy-deep)] md:text-3xl">{t("faq")}</h2>
            <div className="mt-6 divide-y divide-border border-y border-border">
              {FAQS.map((f) => (
                <article key={f.q} className="py-5">
                  <h3 className="font-display text-lg font-semibold text-[color:var(--navy-deep)]">{f.q}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{f.a}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
