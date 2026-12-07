import { createIsomorphicFn } from "@tanstack/react-start";
import { getRequestHost } from "@tanstack/react-start/server";

export function identityForHost(host: string) {
  const hostname = host.toLowerCase().split(":")[0];
  const international =
    hostname === "goodarzitrading.com" || hostname === "www.goodarzitrading.com";
  return international
    ? { origin: "https://www.goodarzitrading.com", email: "info@goodarzitrading.com" }
    : { origin: "https://www.goodarzitrading.ir", email: "info@goodarzitrading.ir" };
}

export const getSiteIdentity = createIsomorphicFn()
  .server(() => identityForHost(getRequestHost()))
  .client(() => identityForHost(window.location.hostname));
