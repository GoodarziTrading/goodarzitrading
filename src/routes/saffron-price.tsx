import { createFileRoute, redirect } from "@tanstack/react-router";
import { getSiteUrl } from "@/lib/site-identity";

export const Route = createFileRoute("/saffron-price")({
  beforeLoad: () => {
    throw redirect({ href: "/saffron-price-list", statusCode: 301 });
  },
  server: {
    handlers: {
      GET: () => new Response(null, {
        status: 301,
        headers: {
          Location: `${getSiteUrl()}/saffron-price-list`,
          "Cache-Control": "public, max-age=86400",
        },
      }),
    },
  },
  head: () => ({
    links: [{ rel: "canonical", href: `${getSiteUrl()}/saffron-price-list` }],
  }),
});
