import prices from "virtual:saffron-prices";

export function SaffronPriceTable() {
  return (
    <div className="mt-6 overflow-x-auto rounded-sm border border-border bg-card">
      <table className="w-full min-w-[280px] text-left text-sm">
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
              <td className="px-5 py-3 text-right tabular-nums">
                {new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(usdPerKg)}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="border-t border-border px-5 py-4 text-sm leading-relaxed text-muted-foreground">
        Reference prices from our published price list. The list does not specify a validity date;
        prices and availability can change. Please request a current quotation before ordering.
      </p>
    </div>
  );
}
