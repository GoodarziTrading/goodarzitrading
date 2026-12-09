import saffronPriceData from "virtual:saffron-prices";

const { prices, updatedAt } = saffronPriceData;

const formatPrice = (price: number) =>
  new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(price);

const formatUpdatedAt = (value: string | null) => {
  if (!value) return null;
  const date = new Date(`${value}T00:00:00Z`);
  if (Number.isNaN(date.getTime())) return null;
  return new Intl.DateTimeFormat("en-GB", {
    day: "2-digit",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(date);
};

const imageGrades = [
  "Super Negin", "Negin", "Sargol Super", "Sargol Qaenat", "Pushal Ghalamdar Super",
  "Pushal Ghalamdar", "Pushal Regular", "Dasteh (Dokhtarpich)", "Narmeh", "White Saffron (Rishe)",
];

export function SaffronPriceTable() {
  const publishedDate = formatUpdatedAt(updatedAt);

  return (
    <div className="mt-6 overflow-hidden rounded-sm border border-border bg-card">
      {publishedDate && (
        <p className="border-b border-border px-5 py-3 text-sm text-muted-foreground">
          Last updated: <time dateTime={updatedAt ?? undefined}>{publishedDate}</time>
        </p>
      )}
      <div className="relative w-full [container-type:inline-size]" aria-hidden="true">
        <img
          src="/saffron-price-template.jpg"
          alt=""
          width={3072}
          height={2568}
          className="block h-auto w-full"
        />
        <div className="absolute left-[65.8%] top-[29.6%] flex h-[57.6%] w-[12.9%] flex-col overflow-hidden font-serif font-bold tabular-nums text-[#101b4d]">
          {imageGrades.map((grade, index) => {
            const price = prices.find((entry) => entry.grade === grade);
            return (
              <div
                key={grade}
                className={`flex flex-1 items-center justify-center text-[2.1cqw] ${index % 2 === 0 ? "bg-[#faf9f7]" : "bg-[#f3ede4]"}`}
              >
                {price ? formatPrice(price.usdPerKg) : "See table"}
              </div>
            );
          })}
        </div>
      </div>
      <table className="w-full text-left text-sm">
        <caption className="px-5 py-4 text-left font-display text-xl font-semibold text-[color:var(--navy-deep)]">
          Iranian saffron price list per kilogram
        </caption>
        <thead className="bg-secondary text-[color:var(--navy-deep)]">
          <tr>
            <th scope="col" className="px-5 py-3 font-semibold">Saffron grade</th>
            <th scope="col" className="px-5 py-3 text-right font-semibold">Reference price (USD/kg)</th>
          </tr>
        </thead>
        <tbody>
          {prices.map(({ grade, usdPerKg }) => (
            <tr key={grade} className="border-t border-border">
              <th scope="row" className="px-5 py-3 font-medium">{grade}</th>
              <td className="px-5 py-3 text-right tabular-nums">{formatPrice(usdPerKg)}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="border-t border-border px-5 py-4 text-sm leading-relaxed text-muted-foreground">
        Reference prices may change. Please request a current quotation before ordering.
      </p>
    </div>
  );
}
