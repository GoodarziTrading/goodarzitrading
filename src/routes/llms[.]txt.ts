import { createFileRoute } from "@tanstack/react-router";
import type {} from "@tanstack/react-start";
import llmsText from "@/data/llms.txt?raw";
import { identityForHost } from "@/lib/site-identity";

export const Route = createFileRoute("/llms.txt")({
  server: {
    handlers: {
      GET: ({ request }) => {
        const { origin, email } = identityForHost(new URL(request.url).hostname);
        const body = llmsText
          .replaceAll("https://www.goodarzitrading.ir", origin)
          .replaceAll("info@goodarzitrading.ir", email);
        return new Response(body, {
          headers: {
            "Content-Type": "text/plain; charset=utf-8",
            "Cache-Control": "public, max-age=3600",
          },
        });
      },
    },
  },
});
