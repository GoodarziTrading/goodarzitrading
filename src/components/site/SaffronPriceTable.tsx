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

export function SaffronPriceTable() {
  const publishedDate = formatUpdatedAt(updatedAt);

  return (
    <section className="mt-6 overflow-hidden rounded-sm border border-border bg-card">
      {publishedDate && (
        <p className="border-b border-border px-5 py-3 text-sm text-muted-foreground">
          Last updated: <time dateTime={updatedAt ?? undefined}>{publishedDate}</time>
        </p>
      )}

      <div className="px-5 py-6 sm:px-6">
        <div className="mb-5">
          <h2 className="font-display text-xl font-semibold text-[color:var(--navy-deep)]">
            Iranian saffron grades and prices
          </h2>
          <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
            Seven grades, with prices generated directly from the same live price source used by the admin panel.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {prices.map(({ grade, usdPerKg }, index) => (
            <article key={grade} className="overflow-hidden rounded-md border border-border bg-background">
              <div className="flex min-h-24 items-center justify-center bg-[linear-gradient(135deg,#f7f0df,#ead7a8)] px-4 py-5">
                <span className="font-display text-3xl font-semibold tracking-wide text-[#8b5b16]" aria-hidden="true">
                  {String(index + 1).padStart(2, "0")}
                </span>
              </div>
              <div className="p-4">
                <h3 className="min-h-12 font-semibold leading-snug text-[color:var(--navy-deep)]">{grade}</h3>
                <p className="mt-2 text-xl font-semibold tabular-nums text-foreground">{formatPrice(usdPerKg)}</p>
                <p className="mt-1 text-xs text-muted-foreground">USD per net kilogram</p>
                <div className="mt-4 border-t border-border pt-3">
                  <p className="text-xs leading-relaxed text-muted-foreground">
                    ISO 3632 laboratory results — Crocin, Picrocrocin and Safranal — are confirmed by the batch-specific certificate of analysis.
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      <div className="overflow-x-auto border-t border-border">
        <table className="w-full text-left text-sm">
          <caption className="px-5 py-4 text-left font-display text-xl font-semibold text-[color:var(--navy-deep)]">
            Saffron reference prices per kilogram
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
      </div>
      <p className="border-t border-border px-5 py-4 text-sm leading-relaxed text-muted-foreground">
        Reference prices may change. Please request a current quotation before ordering.
      </p>
    </section>
  );
}
