import { createFileRoute } from "@tanstack/react-router";
import { createHmac, timingSafeEqual } from "node:crypto";

function validSession(request: Request, password: string) {
  const cookie = request.headers.get("cookie") ?? "";
  const token = cookie.split(";").map((part) => part.trim()).find((part) => part.startsWith("gt_admin="))?.slice(9);
  if (!token) return false;
  const [expires, signature] = token.split(".");
  if (!expires || !signature || Number(expires) < Date.now()) return false;
  const expected = createHmac("sha256", password).update(expires).digest("hex");
  const a = Buffer.from(signature);
  const b = Buffer.from(expected);
  return a.length === b.length && timingSafeEqual(a, b);
}

export const Route = createFileRoute("/api/admin/publish")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const password = process.env.ADMIN_PASSWORD;
        const githubToken = process.env.GITHUB_TOKEN;
        if (!password || !githubToken) return Response.json({ error: "Publishing is not configured." }, { status: 503 });
        if (!validSession(request, password)) return Response.json({ error: "Please sign in again." }, { status: 401 });
        const origin = request.headers.get("origin");
        if (origin && origin !== new URL(request.url).origin) return Response.json({ error: "Invalid origin." }, { status: 403 });
        const body = await request.json().catch(() => ({}));
        if (!Array.isArray(body.prices) || body.prices.length !== 10) return Response.json({ error: "Invalid price list." }, { status: 400 });
        const grades = ["Super Negin", "Negin", "Sargol Super", "Sargol Qaenat", "Pushal Ghalamdar Super", "Pushal Ghalamdar", "Pushal Regular", "Dasteh (Dokhtarpich)", "Narmeh", "White Saffron (Rishe)"];
        const prices = body.prices;
        if (!prices.every((p: any, i: number) => p?.grade === grades[i] && typeof p.usdPerKg === "number" && Number.isFinite(p.usdPerKg) && p.usdPerKg > 0 && p.usdPerKg < 100000)) {
          return Response.json({ error: "One or more prices are invalid." }, { status: 400 });
        }
        const owner = "GoodarziTrading";
        const repo = "goodarzitrading";
        const path = ".v0-cms/saffron-prices/price-list.md";
        const branch = "feature/saffron-admin-panel";
        const headers = { Authorization: `Bearer ${githubToken}`, Accept: "application/vnd.github+json", "X-GitHub-Api-Version": "2022-11-28" };
        const get = await fetch(`https://api.github.com/repos/${owner}/${repo}/contents/${path}?ref=${branch}`, { headers, cache: "no-store" });
        if (!get.ok) return Response.json({ error: "Could not read the current price source from GitHub." }, { status: 502 });
        const file: any = await get.json();
        const decoded = Buffer.from(file.content.replace(/\n/g, ""), "base64").toString("utf8");
        const updated = decoded.replace(/^updatedAt:\s*.*$/m, `updatedAt: "${new Date().toISOString().slice(0, 10)}"`).replace(/(usdPerKg:\s*)[0-9]+(?:\.[0-9]+)?/g, (_match, prefix, index) => prefix + prices.shift?.() );
        // Rebuild only numeric values in source order; preserve all other Markdown/frontmatter.
        const numeric = body.prices.map((p: any) => p.usdPerKg.toFixed(2));
        let cursor = 0;
        const finalContent = decoded.replace(/^updatedAt:\s*.*$/m, `updatedAt: "${new Date().toISOString().slice(0, 10)}"`).replace(/(usdPerKg:\s*)[0-9]+(?:\.[0-9]+)?/g, (_match, prefix) => prefix + numeric[cursor++]);
        const put = await fetch(`https://api.github.com/repos/${owner}/${repo}/contents/${path}`, {
          method: "PUT",
          headers: { ...headers, "Content-Type": "application/json" },
          body: JSON.stringify({ message: "Update saffron prices from admin panel", content: Buffer.from(finalContent).toString("base64"), sha: file.sha, branch }),
        });
        if (!put.ok) return Response.json({ error: "GitHub rejected the update. Check token permissions and branch access." }, { status: 502 });
        const result: any = await put.json();
        return Response.json({ ok: true, commit: result.commit?.sha, updatedAt: new Date().toISOString().slice(0, 10) }, { headers: { "Cache-Control": "no-store" } });
      },
    },
  },
});
