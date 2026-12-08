import { describe, expect, test } from "bun:test";
import { identityForHost } from "./site-identity";

describe("domain identities", () => {
  for (const [host, email, origin] of [
    ["goodarzitrading.com", "info@goodarzitrading.com", "https://www.goodarzitrading.com"],
    ["www.goodarzitrading.com:443", "info@goodarzitrading.com", "https://www.goodarzitrading.com"],
    ["goodarzitrading.ir", "info@goodarzitrading.ir", "https://www.goodarzitrading.ir"],
    ["www.goodarzitrading.ir", "info@goodarzitrading.ir", "https://www.goodarzitrading.ir"],
  ]) {
    test(host, () => {
      expect(identityForHost(host)).toEqual({ email, origin });
    });
  }
});
