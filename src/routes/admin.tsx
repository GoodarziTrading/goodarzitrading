import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import saffronPriceData from "@/data/saffron-prices.json";

const initialPrices = saffronPriceData.prices.map(({ grade, usdPerKg }) => ({ grade, price: usdPerKg.toFixed(2) }));

export const Route = createFileRoute("/admin")({
  head: () => ({ meta: [{ title: "Saffron Price Admin | GoodarziTrading" }, { name: "robots", content: "noindex, nofollow" }] }),
  component: SaffronAdmin,
});

function SaffronAdmin() {
  const [prices, setPrices] = useState(() => initialPrices.map((item) => ({ ...item })));
  const [password, setPassword] = useState("");
  const [signedIn, setSignedIn] = useState(false);
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState("");
  const changed = useMemo(() => prices.some((item, i) => item.price !== initialPrices[i].price), [prices]);

  async function signIn() {
    setBusy(true); setNotice("");
    try {
      const response = await fetch("/api/admin/auth", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ password }) });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Sign-in failed.");
      setSignedIn(true); setPassword(""); setNotice("ورود موفق بود. قیمت‌ها را بررسی و منتشر کنید.");
    } catch (error) { setNotice(error instanceof Error ? error.message : "Sign-in failed."); }
    finally { setBusy(false); }
  }

  async function publish() {
    const parsed = prices.map((p) => ({ grade: p.grade, usdPerKg: Number(p.price) }));
    if (parsed.some((p) => !Number.isFinite(p.usdPerKg) || p.usdPerKg <= 0 || p.usdPerKg >= 100000)) { setNotice("Enter a valid positive price for every grade."); return; }
    if (!window.confirm("قیمت‌ها روی سایت اصلی منتشر می‌شوند و پس از تکمیل ساخت، هر دو دامنه goodarzitrading.ir و goodarzitrading.com به‌روزرسانی خواهند شد. ادامه می‌دهید؟")) return;
    setBusy(true); setNotice("");
    try {
      const response = await fetch("/api/admin/publish", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ prices: parsed }) });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || "Publishing failed.");
      setNotice("قیمت‌ها در شاخه اصلی ثبت شد. Vercel در حال انتشار خودکار روی هر دو دامنه است؛ پس از آماده‌شدن انتشار، قیمت‌ها به‌روز می‌شوند.");
      setPrices(parsed.map((p) => ({ grade: p.grade, price: p.usdPerKg.toFixed(2) })));
    } catch (error) { setNotice(error instanceof Error ? error.message : "Publishing failed."); }
    finally { setBusy(false); }
  }

  return <main dir="ltr" className="min-h-screen bg-[#f5f7fa] px-4 py-8 text-slate-900 sm:px-8">
    <div className="mx-auto max-w-5xl">
      <header className="mb-8 flex flex-wrap items-center justify-between gap-4"><div><p className="text-xs font-semibold uppercase tracking-[0.22em] text-amber-700">GoodarziTrading</p><h1 className="mt-2 text-3xl font-semibold tracking-tight">Saffron price management</h1><p className="mt-2 text-sm text-slate-500">Production workspace · USD per net kilogram</p></div><a href="/" className="rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-medium">View website</a></header>
      {!signedIn ? <section className="mb-6 rounded-xl border border-slate-200 bg-white p-5"><h2 className="font-semibold">Administrator sign-in</h2><p className="mt-1 text-sm text-slate-500">Enter your private admin password.</p><form className="mt-4 flex flex-wrap gap-2" onSubmit={(e) => { e.preventDefault(); void signIn(); }}><input type="password" autoComplete="current-password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Admin password" className="min-w-0 flex-1 rounded-lg border border-slate-300 px-3 py-2" /><button disabled={busy || !password} className="rounded-lg bg-slate-900 px-5 py-2 font-semibold text-white disabled:opacity-50">{busy ? "Please wait…" : "Sign in"}</button></form></section> : <>
        <section className="mb-6 rounded-xl border border-emerald-300 bg-emerald-50 p-4"><h2 className="font-semibold text-emerald-950">Production publishing</h2><p className="mt-1 text-sm leading-6 text-emerald-900">Publishing updates the live price source on main. Vercel then deploys the change to both connected domains.</p></section>
        <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"><div className="flex items-center justify-between border-b border-slate-100 px-5 py-4"><div><h2 className="font-semibold">Current saffron grades</h2><p className="mt-1 text-xs text-slate-500">{prices.length} products · USD / kg</p></div></div>
          <div className="divide-y divide-slate-100">{prices.map((item, index) => <div key={item.grade} className="grid grid-cols-1 items-center gap-2 px-5 py-3 sm:grid-cols-[1fr_180px]"><label htmlFor={`price-${index}`} className="text-sm font-medium text-slate-700">{item.grade}</label><div className="relative"><span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm text-slate-400">$</span><input id={`price-${index}`} inputMode="decimal" value={item.price} onChange={(e) => setPrices((old) => old.map((p, i) => i === index ? { ...p, price: e.target.value } : p))} className="w-full rounded-lg border border-slate-200 py-2 pl-7 pr-3 text-right font-mono text-sm" /></div></div>)}</div>
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 bg-slate-50 px-5 py-4"><p className="text-xs text-slate-500">{changed ? "Unsaved edits" : "Current published prices"}</p><div className="flex gap-2"><button type="button" onClick={() => setPrices(initialPrices.map((p) => ({ ...p })))} className="rounded-lg border bg-white px-4 py-2 text-sm">Reset</button><button type="button" onClick={() => void publish()} disabled={busy || !changed} className="rounded-lg bg-amber-600 px-5 py-2 text-sm font-semibold text-white disabled:cursor-not-allowed disabled:bg-slate-300">{busy ? "Publishing…" : "Publish prices"}</button></div></div>
        </section></>}
      {notice && <p role="status" className="mt-4 rounded-lg bg-white p-4 text-sm">{notice}</p>}
    </div>
  </main>;
}
