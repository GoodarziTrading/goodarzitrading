import { createIsomorphicFn } from "@tanstack/react-start";
import { getRequestHeader } from "@tanstack/react-start/server";

const IR_HOSTS = new Set(["goodarzitrading.ir", "www.goodarzitrading.ir"]);
const COM_HOSTS = new Set(["goodarzitrading.com", "www.goodarzitrading.com"]);

function normalizeHostname(value: string) {
  return value
    .split(",")[0]
    .trim()
    .toLowerCase()
    .replace(/^https?:\/\//, "")
    .split("/")[0]
    .replace(/:\d+$/, "");
}

const requestHostname = createIsomorphicFn()
  .server(() => {
    try {
      const forwarded = getRequestHeader("x-forwarded-host");
      const host = forwarded || getRequestHeader("host") || "";
      return normalizeHostname(host);
    } catch {
      return "";
    }
  })
  .client(() => {
    return typeof window !== "undefined"
      ? normalizeHostname(window.location.hostname)
      : "";
  });

export function resolveSiteIdentity(hostname: string) {
  const host = normalizeHostname(hostname);
  const isCom = COM_HOSTS.has(host);
  const isIr = IR_HOSTS.has(host);
  // Unknown hosts (such as Vercel preview URLs) use the international identity,
  // never silently impersonate the Iranian .ir domain.
  const domain = isIr ? "ir" : "com";
  // .com is the single canonical SEO domain for every hostname.
  // Keep the email identity host-aware so .ir visitors retain the .ir contact address.
  const baseUrl = "https://www.goodarzitrading.com";

  return {
    domain,
    host,
    baseUrl,
    email:
      domain === "com"
        ? "info@goodarzitrading.com"
        : "info@goodarzitrading.ir",
    isKnownHost: isCom || isIr,
  };
}

export function getSiteIdentity() {
  return resolveSiteIdentity(requestHostname());
}

export function getSiteUrl() {
  return getSiteIdentity().baseUrl;
}

export function getSiteEmail() {
  return getSiteIdentity().email;
}
