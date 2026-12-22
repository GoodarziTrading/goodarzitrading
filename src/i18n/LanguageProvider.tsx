import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { createIsomorphicFn } from "@tanstack/react-start";
import { getRequestHeader } from "@tanstack/react-start/server";
import { LANG_DIR, LANGS, type Lang } from "./types";
import { dictionary } from "./dictionary";

type Ctx = {
  lang: Lang;
  dir: "ltr" | "rtl";
  setLang: (l: Lang) => void;
  t: (key: string, fallback?: string) => string;
};

const LanguageContext = createContext<Ctx | null>(null);
const STORAGE_KEY = "gt-lang";
const COOKIE_KEY = "gt-lang";

function isLang(value: string | null | undefined): value is Lang {
  return !!value && (LANGS as string[]).includes(value);
}

function languageFromCookieHeader(header: string | null | undefined): Lang | null {
  const item = header?.split(";").map((part) => part.trim()).find((part) => part.startsWith(`${COOKIE_KEY}=`));
  const value = item?.slice(COOKIE_KEY.length + 1);
  return isLang(value) ? value : null;
}

function readCookie(): Lang | null {
  if (typeof document === "undefined") return null;
  return languageFromCookieHeader(document.cookie);
}

function readLocalStorage(): Lang | null {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    return isLang(stored) ? stored : null;
  } catch {
    return null;
  }
}

// The same cookie is read during SSR and hydration, preventing the server from
// rendering English while the browser immediately switches to Persian/Arabic.
export const getInitialLanguage = createIsomorphicFn()
  .server(() => {
    try {
      return languageFromCookieHeader(getRequestHeader("cookie")) ?? "en";
    } catch {
      return "en";
    }
  })
  .client(() => readCookie() ?? readLocalStorage() ?? "en");

function readStoredLanguage(): Lang {
  return readCookie() ?? readLocalStorage() ?? "en";
}

function persistLanguage(language: Lang) {
  try {
    window.localStorage.setItem(STORAGE_KEY, language);
  } catch {
    // Cookie persistence below still works when localStorage is unavailable.
  }
  try {
    document.cookie = `${COOKIE_KEY}=${language}; Path=/; Max-Age=31536000; SameSite=Lax; Secure`;
  } catch {
    // Ignore cookie restrictions in embedded or privacy-restricted contexts.
  }
}

function flatten(lang: Lang): Record<string, string> {
  const out: Record<string, string> = {};
  for (const [ns, bundle] of Object.entries(dictionary)) {
    for (const [k, v] of Object.entries(bundle[lang] ?? {})) {
      out[`${ns}.${k}`] = v;
    }
  }
  return out;
}

const TABLES: Record<Lang, Record<string, string>> = {
  en: flatten("en"),
  fa: flatten("fa"),
  ar: flatten("ar"),
};

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(() => getInitialLanguage());
  const [languageReady, setLanguageReady] = useState(false);

  useEffect(() => {
    // Preserve legacy localStorage preferences only when no cookie exists.
    setLangState(readStoredLanguage());
    setLanguageReady(true);
  }, []);

  useEffect(() => {
    if (typeof document === "undefined") return;
    document.documentElement.lang = lang;
    document.documentElement.dir = LANG_DIR[lang];
    if (languageReady) persistLanguage(lang);
  }, [lang, languageReady]);

  useEffect(() => {
    const syncLanguage = (event: StorageEvent) => {
      if (event.key === STORAGE_KEY && isLang(event.newValue)) {
        setLangState(event.newValue);
      }
    };
    window.addEventListener("storage", syncLanguage);
    return () => window.removeEventListener("storage", syncLanguage);
  }, []);

  const setLang = useCallback((language: Lang) => {
    setLangState(language);
    persistLanguage(language);
  }, []);

  const t = useCallback(
    (key: string, fallback?: string) =>
      TABLES[lang][key] ?? TABLES.en[key] ?? fallback ?? key,
    [lang],
  );

  const value = useMemo<Ctx>(() => ({ lang, dir: LANG_DIR[lang], setLang, t }), [lang, setLang, t]);

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export function useI18n(): Ctx {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    return { lang: "en", dir: "ltr", setLang: () => {}, t: (k, f) => TABLES.en[k] ?? f ?? k };
  }
  return ctx;
}

export function useT() {
  return useI18n().t;
}
