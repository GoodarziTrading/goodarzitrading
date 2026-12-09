import { describe, expect, test } from "bun:test";
import { pageLanguage } from "./page-language";

describe("document language", () => {
  for (const [path, language] of [
    ["/", "en"],
    ["/export-products/iranian-pistachio", "en"],
    ["/de/safran-grosshandel", "de"],
    ["/es/azafran-irani-al-por-mayor", "es"],
    ["/zh/iranian-saffron-supplier", "zh"],
    ["/ja/iranian-saffron-wholesale", "ja"],
    ["/ja/iranian-saffron-wholesale/", "ja"],
  ]) {
    test(`${path} uses ${language}`, () => {
      expect(pageLanguage(path)).toBe(language);
    });
  }
});
