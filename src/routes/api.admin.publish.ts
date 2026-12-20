import { createFileRoute } from "@tanstack/react-router";
import { createHmac, timingSafeEqual } from "node:crypto";

function validSession(request: Request, password: string) {
  const cookie = request.headers.get("cookie") ?? "";
  const token = cookie.split(";").map((part) => part.trim()).find((part) => part.startsWith("gt_admin="))?.slice(9);
  if (!token) return false;
  const [expires, signature] = token.split(".");
  if (!expires || !signature || Number(expires) < Date.now()) return false;
  const expected = createHmac("sha256", password).update(expires).digest("hex");
  const a = Buffer.from(signature); const b = Buffer.from(expected);
  return a.length === b.length && timingSafeEqual(a, b);
}

export const Route = createFileRoute("/api/admin/publish")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const password = process.env.ADMIN_PASSWORD;
        const githubToken = process.env.GITHUB_TOKEN;
        if (!password || !githubToken) return Response.json({ error: "Publishing is not configured on production." }, { status: 503 });
        if (!validSession(request, password)) return Response.json({ error: "Please sign in again." }, { status: 401 });
        const origin = request.headers.get("origin");
        if (origin && origin !== new URL(request.url).origin) return Response.json({ error: "Invalid origin." }, { status: 403 });
        const body = await request.json().catch(() => ({}));
        const grades = ["Super Negin", "Negin", "Sargol Super", "Sargol Qaenat", "Pushal Ghalamdar Super", "Pushal Ghalamdar", "Pushal Regular", "Dasteh (Dokhtarpich)", "Narmeh", "White Saffron (Rishe)"];
        if (!Array.isArray(body.prices) || body.prices.length !== grades.length || !body.prices.every((p: any, i: number) => p?.grade === grades[i] && typeof p.usdPerKg === "number" && Number.isFinite(p.usdPerKg) && p.usdPerKg > 0 && p.usdPerKg < 100000)) {
          return Response.json({ error: "One or more prices are invalid." }, { status: 400 });
        }
        const owner = "GoodarziTrading"; const repo = "goodarzitrading"; const path = "src/data/saffron-prices.json";
        const headers = { Authorization: `Bearer ${githubToken}`, Accept: "application/vnd.github+json", "X-GitHub-Api-Version": "2022-11-28" };
        const endpoint = `https://api.github.com/repos/${owner}/${repo}/contents/${path}`;
        const get = await fetch(`${endpoint}?ref=main`, { headers, cache: "no-store" });
        if (!get.ok) return Response.json({ error: `Could not read the production price source from GitHub (HTTP ${get.status}).` }, { status: 502 });
        const file: any = await get.json();
        const updatedAt = new Date().toISOString().slice(0, 10);
        const content = JSON.stringify({ updatedAt, prices: body.prices }, null, 2) + "\n";
        const put = await fetch(endpoint, { method: "PUT", headers: { ...headers, "Content-Type": "application/json" }, body: JSON.stringify({ message: "Publish saffron prices from admin panel", content: Buffer.from(content).toString("base64"), sha: file.sha, branch: "main" }) });
        if (!put.ok) {
          const detail = await put.json().catch(() => ({}));
          return Response.json({ error: `GitHub could not publish to main (HTTP ${put.status}): ${detail.message || "check token permissions and branch protection"}.` }, { status: 502 });
        }
        const result: any = await put.json();
        return Response.json({ ok: true, commit: result.commit?.sha, updatedAt }, { headers: { "Cache-Control": "no-store" } });
      },
    },
  },
});
