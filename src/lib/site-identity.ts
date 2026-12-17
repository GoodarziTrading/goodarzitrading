
import { createIsomorphicFn } from "@tanstack/react-start";
import { getRequestHeader } from "@tanstack/react-start/server";

const IR_HOSTS = new Set([
  "goodarzitrading.ir",
  "www.goodarzitrading.ir",
]);

const COM_HOSTS = new Set([
  "goodarzitrading.com",
  "www.goodarzitrading.com",
]);

const requestHostname = createIsomorphicFn()
  .server(() => {
    try {
      const forwarded = getRequestHeader("x-forwarded-host");
      const host = forwarded || getRequestHeader("host") || "";

      return host
        .split(",")[0]
        .trim()
        .toLowerCase()
        .split(":")[0];
    } catch {
      return "";
    }
  })
  .client(() => {
    return typeof window !== "undefined"
      ? window.location.hostname.toLowerCase()
      : "";
  });

export function getSiteIdentity() {
  const host = requestHostname();
  const isCom = COM_HOSTS.has(host);
  const isIr = IR_HOSTS.has(host);
  const domain = isCom ? "com" : "ir";

  const baseUrl =
    domain === "com"
      ? "https://www.goodarzitrading.com"
      : "https://www.goodarzitrading.ir";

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

export function getSiteUrl() {
  return getSiteIdentity().baseUrl;
}

export function getSiteEmail() {
  return getSiteIdentity().email;
}
