import { createFileRoute } from "@tanstack/react-router";
import { createHmac, timingSafeEqual } from "node:crypto";

function sign(value: string, secret: string) {
  return createHmac("sha256", secret).update(value).digest("hex");
}

export const Route = createFileRoute("/api/admin/auth")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const password = process.env.ADMIN_PASSWORD;
        if (!password || !process.env.GITHUB_TOKEN) {
          return Response.json({ error: "Admin publishing is not configured." }, { status: 503 });
        }
        const body = await request.json().catch(() => ({}));
        const supplied = typeof body.password === "string" ? body.password : "";
        const a = Buffer.from(supplied);
        const b = Buffer.from(password);
        if (a.length !== b.length || !timingSafeEqual(a, b)) {
          return Response.json({ error: "Incorrect password." }, { status: 401 });
        }
        const expires = String(Date.now() + 8 * 60 * 60 * 1000);
        const token = expires + "." + sign(expires, password);
        return Response.json({ ok: true }, {
          headers: {
            "Set-Cookie": `gt_admin=${token}; HttpOnly; Secure; SameSite=Strict; Path=/api/admin; Max-Age=28800`,
            "Cache-Control": "no-store",
          },
        });
      },
    },
  },
});
