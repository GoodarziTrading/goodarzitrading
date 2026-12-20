import saffronPriceData from "@/data/saffron-prices.json";
import { useI18n } from "@/i18n/LanguageProvider";
import { saffronCopy } from "@/i18n/saffron-copy";

const formatPrice = (price: number) =>
  new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(price);

const formatDate = (value: string) => {
  const date = new Date(`${value}T00:00:00Z`);
  if (Number.isNaN(date.getTime())) return value;
  return new Intl.DateTimeFormat("en-GB", { day: "2-digit", month: "long", year: "numeric", timeZone: "UTC" }).format(date);
};

export function SaffronPriceTable() {
  const { lang, dir } = useI18n();
  const translate = (key: Parameters<typeof saffronCopy>[1]) => saffronCopy(lang, key);
  const labels = { en: { eyebrow: "{lang === "en" ? "GoodarziTrading · USD per kg" : labels.eyebrow}", title: "{lang === "en" ? "Iranian Saffron Price List — Wholesale Reference Prices" : labels.title}", updated: "Last updated", grade: "Saffron grade", price: "Reference price (USD/kg)", note: "Reference prices may change. Please request a current quotation before ordering." }, fa: { eyebrow: "بازرگانی گودرزی · دلار به ازای هر کیلوگرم", title: "فهرست قیمت زعفران ایرانی — قیمت مرجع عمده‌فروشی", updated: "آخرین به‌روزرسانی", grade: "گرید زعفران", price: "قیمت مرجع (دلار/کیلوگرم)", note: "قیمت‌های مرجع ممکن است تغییر کنند. پیش از سفارش، پیش‌فاکتور به‌روز درخواست کنید." }, ar: { eyebrow: "كودرزي للتجارة · دولار لكل كيلوغرام", title: "قائمة أسعار الزعفران الإيراني — الأسعار المرجعية للجملة", updated: "آخر تحديث", grade: "درجة الزعفران", price: "السعر المرجعي (دولار/كغ)", note: "قد تتغير الأسعار المرجعية. يرجى طلب عرض سعر محدث قبل الطلب." } }[lang];
  return (
    <section dir={dir} id="saffron-live-prices" aria-labelledby="saffron-price-heading" className="mt-14 scroll-mt-24">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <span className="eyebrow">GoodarziTrading · USD per kg</span>
          <h2 id="saffron-price-heading" className="mt-2 font-display text-2xl font-semibold text-[color:var(--navy-deep)] md:text-3xl">Iranian Saffron Price List — Wholesale Reference Prices</h2>
        </div>
        <p className="text-xs text-muted-foreground">{labels.updated}: {formatDate(saffronPriceData.updatedAt)}</p>
      </div>
      <div className="mt-5 overflow-hidden rounded-sm border border-border bg-card">
        <table className="w-full text-left text-sm">
          <thead className="bg-secondary text-[color:var(--navy-deep)]">
            <tr>
              <th scope="col" className="px-5 py-3 font-semibold">{labels.grade}</th>
              <th scope="col" className="px-5 py-3 text-right font-semibold">{labels.price}</th>
            </tr>
          </thead>
          <tbody>
            {saffronPriceData.prices.map(({ grade, usdPerKg }) => (
              <tr key={grade} className="border-t border-border">
                <th scope="row" className="px-5 py-3 font-medium">{grade}</th>
                <td className="px-5 py-3 text-right tabular-nums">{formatPrice(usdPerKg)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-3 text-xs leading-relaxed text-muted-foreground">{translate("priceTableNote")}</p>
    </section>
  );
}
