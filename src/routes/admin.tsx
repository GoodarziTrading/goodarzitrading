import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";

const initialPrices = [
  ["Super Negin", 1356.35],
  ["Negin", 1310.04],
  ["Sargol Super", 1263.73],
  ["Sargol Qaenat", 1217.41],
  ["Pushal Ghalamdar Super", 1175.51],
  ["Pushal Ghalamdar", 1100.89],
  ["Pushal Regular", 1063.76],
  ["Dasteh (Dokhtarpich)", 990.25],
  ["Narmeh", 1085.09],
  ["White Saffron (Rishe)", 113.95],
] as const;

export const Route = createFileRoute("/admin")({
  head: () => ({
    meta: [
      { title: "Saffron Price Admin | GoodarziTrading" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: SaffronAdminPreview,
});

function SaffronAdminPreview() {
  const [prices, setPrices] = useState(() =>
    initialPrices.map(([grade, price]) => ({ grade, price: price.toFixed(2) })),
  );
  const [notice, setNotice] = useState("");
  const changed = useMemo(
    () =>
      prices.some(
        (item, index) => item.price !== initialPrices[index][1].toFixed(2),
      ),
    [prices],
  );

  function updatePrice(index: number, value: string) {
    setPrices((current) =>
      current.map((item, i) => (i === index ? { ...item, price: value } : item)),
    );
    setNotice("");
  }

  return (
    <main
      dir="ltr"
      className="min-h-screen bg-[#f5f7fa] px-4 py-8 text-slate-900 sm:px-8"
    >
      <div className="mx-auto max-w-5xl">
        <header className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-amber-700">
              GoodarziTrading
            </p>
            <h1 className="mt-2 text-3xl font-semibold tracking-tight">
              Saffron price management
            </h1>
            <p className="mt-2 text-sm text-slate-500">
              Internal workspace · USD per net kilogram
            </p>
          </div>
          <a
            href="/"
            className="rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-medium hover:bg-slate-50"
          >
            View website
          </a>
        </header>

        <section className="mb-6 rounded-xl border border-amber-300 bg-amber-50 p-4">
          <div className="flex items-start gap-3">
            <span className="mt-0.5 text-amber-700" aria-hidden="true">●</span>
            <div>
              <h2 className="font-semibold text-amber-950">
                Preview mode — changes are not saved
              </h2>
              <p className="mt-1 text-sm leading-6 text-amber-900">
                This is a visual draft. Secure administrator sign-in and the
                database connection have not been activated. Prices edited here
                stay only in this browser session and do not change the public
                website.
              </p>
            </div>
          </div>
        </section>

        <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 px-5 py-4 sm:px-6">
            <div>
              <h2 className="font-semibold">Current saffron grades</h2>
              <p className="mt-1 text-xs text-slate-500">
                {prices.length} products · draft values
              </p>
            </div>
            <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600">
              USD / kg
            </span>
          </div>

          <div className="divide-y divide-slate-100">
            {prices.map((item, index) => (
              <div
                key={item.grade}
                className="grid grid-cols-1 items-center gap-2 px-5 py-3 sm:grid-cols-[1fr_180px] sm:px-6"
              >
                <label
                  htmlFor={`price-${index}`}
                  className="text-sm font-medium text-slate-700"
                >
                  {item.grade}
                </label>
                <div className="relative">
                  <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-sm text-slate-400">
                    $
                  </span>
                  <input
                    id={`price-${index}`}
                    inputMode="decimal"
                    value={item.price}
                    onChange={(event) => updatePrice(index, event.target.value)}
                    className="w-full rounded-lg border border-slate-200 bg-white py-2 pl-7 pr-3 text-right font-mono text-sm outline-none transition focus:border-amber-500 focus:ring-2 focus:ring-amber-100"
                    aria-label={`${item.grade} price in USD per kilogram`}
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 bg-slate-50 px-5 py-4 sm:px-6">
            <p className="text-xs text-slate-500">
              {changed ? "Unsaved local preview edits" : "Showing approved reference prices"}
            </p>
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => {
                  setPrices(
                    initialPrices.map(([grade, price]) => ({
                      grade,
                      price: price.toFixed(2),
                    })),
                  );
                  setNotice("Preview values reset.");
                }}
                className="rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-medium hover:bg-slate-50"
              >
                Reset
              </button>
              <button
                type="button"
                disabled
                title="Secure sign-in and database setup are required first"
                className="cursor-not-allowed rounded-lg bg-slate-300 px-4 py-2 text-sm font-semibold text-slate-600"
              >
                Save prices
              </button>
            </div>
          </div>
          {notice && (
            <p role="status" className="px-6 pb-4 text-sm text-slate-500">
              {notice}
            </p>
          )}
        </section>

        <p className="mt-5 text-xs leading-5 text-slate-500">
          Security note: this preview intentionally has no login form, secret,
          or write endpoint. Production price changes remain disabled until
          server-side authentication, database permissions, and audit logging
          are configured and tested.
        </p>
      </div>
    </main>
  );
}
