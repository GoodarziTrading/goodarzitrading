const localizedSaffronPages: Record<string, string> = {
  "/de/safran-grosshandel": "de",
  "/es/azafran-irani-al-por-mayor": "es",
  "/zh/iranian-saffron-supplier": "zh",
  "/ja/iranian-saffron-wholesale": "ja",
};

export function pageLanguage(pathname: string): string {
  const path = pathname.replace(/\/+$/, "") || "/";
  return localizedSaffronPages[path] ?? "en";
}
