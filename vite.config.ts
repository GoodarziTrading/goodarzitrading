// @lovable.dev/vite-tanstack-config already includes the following — do NOT add them manually
// or the app will break with duplicate plugins:
//   - tanstackStart, viteReact, tailwindcss, tsConfigPaths, nitro (build-only using cloudflare as a default target),
//     componentTagger (dev-only), VITE_* env injection, @ path alias, React/TanStack dedupe,
//     error logger plugins, and sandbox detection (port/host/strictPort).
// You can pass additional config via defineConfig({ vite: { ... }, etc... }) if needed.
import { defineConfig } from "@lovable.dev/vite-tanstack-config";
import { createCms } from "v0-cms";
import cmsConfig from "./v0-cms.config";

const cms = createCms({ config: cmsConfig });
const virtualPriceId = "virtual:saffron-prices";
const resolvedPriceId = `\\0${virtualPriceId}`;

export default defineConfig({
  vite: {
    plugins: [{
      name: "saffron-price-content",
      resolveId(id) {
        if (id === virtualPriceId) return resolvedPriceId;
      },
      async load(id) {
        if (id !== resolvedPriceId) return;
        this.addWatchFile(".v0-cms/saffron-prices/price-list.md");
        const entry = await cms.getEntry("saffron-prices", "price-list");
        if (!entry) throw new Error("Saffron price list is missing");
        return `export default ${JSON.stringify({
          prices: entry.data.prices,
          updatedAt: entry.data.updatedAt ?? null,
        })};`;
      },
    }],
    server: {
      // Vite dev-server allowlist for this v0 preview host only; production builds do not use it.
      allowedHosts:
        process.env.NODE_ENV === "development" ? ["sb-1u4sgakzl9pk.vercel.run"] : undefined,
    },
  },
  tanstackStart: {
    // Redirect TanStack Start's bundled server entry to src/server.ts (our SSR error wrapper).
    // nitro/vite builds from this
    server: { entry: "server" },
  },
});
