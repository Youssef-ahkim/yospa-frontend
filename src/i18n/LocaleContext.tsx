"use client";

import React, {
  createContext,
  useContext,
  useEffect,
  useCallback,
  useMemo,
  useSyncExternalStore,
} from "react";
import fr from "./fr.json";
import en from "./en.json";
import { parseNaiveDateTime } from "@/lib/dates";
import { parsePrice, DEFAULT_CURRENCY } from "@/lib/currency";

export type Locale = "fr" | "en";

export type TranslationSchema = typeof fr;

// Compile-time check enforcing exact key parity between fr and en
const _typeCheckEn: TranslationSchema = en;
const _typeCheckFr: typeof en = fr;
void _typeCheckEn;
void _typeCheckFr;

const dictionaries: Record<Locale, TranslationSchema> = {
  fr,
  en,
};

const STORAGE_KEY = "yospa_locale";
const COOKIE_NAME = "yospa_locale";

interface LocaleContextType {
  locale: Locale;
  setLocale: (nextLocale: Locale) => void;
  t: (key: string, vars?: Record<string, string | number>) => string;
  formatDate: (date: string | Date | null | undefined, options?: Intl.DateTimeFormatOptions) => string;
  formatTime: (date: string | Date | null | undefined) => string;
  formatCurrency: (amount: string | number | null | undefined, currency?: string) => string;
}

const LocaleContext = createContext<LocaleContextType | undefined>(undefined);

function getNestedValue(obj: unknown, path: string): string | undefined {
  if (!obj || typeof obj !== "object") return undefined;
  const segments = path.split(".");
  let current: unknown = obj;

  for (const seg of segments) {
    if (current && typeof current === "object" && seg in (current as Record<string, unknown>)) {
      current = (current as Record<string, unknown>)[seg];
    } else {
      return undefined;
    }
  }

  return typeof current === "string" ? current : undefined;
}

function interpolate(template: string, vars?: Record<string, string | number>): string {
  if (!vars) return template;
  return template.replace(/\{\{(\w+)\}\}|\{(\w+)\}/g, (match, p1, p2) => {
    const key = p1 || p2;
    return key in vars ? String(vars[key]) : match;
  });
}

const localeListeners = new Set<() => void>();
let memoryLocale: Locale | null = null;

function notifyLocaleListeners() {
  localeListeners.forEach((listener) => listener());
}

function subscribeLocale(callback: () => void) {
  localeListeners.add(callback);
  const onStorage = (e: StorageEvent) => {
    if (e.key === STORAGE_KEY) {
      memoryLocale = null;
      callback();
    }
  };
  if (typeof window !== "undefined") {
    window.addEventListener("storage", onStorage);
  }
  return () => {
    localeListeners.delete(callback);
    if (typeof window !== "undefined") {
      window.removeEventListener("storage", onStorage);
    }
  };
}

function getClientLocaleSnapshot(): Locale {
  if (memoryLocale) return memoryLocale;
  if (typeof window === "undefined") return "fr";
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored === "fr" || stored === "en") return stored;

    const cookieMatch = document.cookie.match(new RegExp(`(?:^|; )${COOKIE_NAME}=([^;]*)`));
    if (cookieMatch) {
      const val = decodeURIComponent(cookieMatch[1]);
      if (val === "fr" || val === "en") return val;
    }
  } catch {
    // fallback to fr
  }
  return "fr";
}

function getServerLocaleSnapshot(): Locale {
  return "fr";
}

export function LocaleProvider({ children }: { children: React.ReactNode }) {
  const locale = useSyncExternalStore(
    subscribeLocale,
    getClientLocaleSnapshot,
    getServerLocaleSnapshot
  );

  // Sync document.documentElement.lang with active locale
  useEffect(() => {
    document.documentElement.lang = locale;
  }, [locale]);

  const setLocale = useCallback((nextLocale: Locale) => {
    memoryLocale = nextLocale;
    if (typeof window !== "undefined") {
      try {
        window.localStorage.setItem(STORAGE_KEY, nextLocale);
        document.cookie = `${COOKIE_NAME}=${nextLocale}; path=/; max-age=31536000; SameSite=Lax`;
        document.documentElement.lang = nextLocale;
      } catch {
        // ignore localStorage/cookie errors in strict sandboxes
      }
    }
    notifyLocaleListeners();
  }, []);

  const t = useCallback(
    (key: string, vars?: Record<string, string | number>): string => {
      const activeDict = dictionaries[locale] || dictionaries.fr;
      const translated =
        getNestedValue(activeDict, key) ??
        getNestedValue(dictionaries.fr, key) ??
        key;

      return interpolate(translated, vars);
    },
    [locale]
  );

  const formatDate = useCallback(
    (dateInput: string | Date | null | undefined, options?: Intl.DateTimeFormatOptions): string => {
      if (!dateInput) return "—";
      const d = parseNaiveDateTime(dateInput);
      if (isNaN(d.getTime())) return "—";

      const localeTag = locale === "fr" ? "fr-FR" : "en-US";
      const defaultOptions: Intl.DateTimeFormatOptions = options || {
        year: "numeric",
        month: "short",
        day: "numeric",
      };

      return d.toLocaleDateString(localeTag, defaultOptions);
    },
    [locale]
  );

  const formatTime = useCallback(
    (dateInput: string | Date | null | undefined): string => {
      if (!dateInput) return "--:--";
      const d = parseNaiveDateTime(dateInput);
      if (isNaN(d.getTime())) return "--:--";

      const hours = String(d.getHours()).padStart(2, "0");
      const minutes = String(d.getMinutes()).padStart(2, "0");
      return `${hours}:${minutes}`;
    },
    []
  );

  const formatCurrency = useCallback(
    (amount: string | number | null | undefined, currency = DEFAULT_CURRENCY): string => {
      const numericAmount = parsePrice(amount);
      const localeTag = locale === "fr" ? "fr-FR" : "en-US";

      const formatted = new Intl.NumberFormat(localeTag, {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      }).format(numericAmount);

      return `${formatted} ${currency}`;
    },
    [locale]
  );

  const value = useMemo(
    () => ({
      locale,
      setLocale,
      t,
      formatDate,
      formatTime,
      formatCurrency,
    }),
    [locale, setLocale, t, formatDate, formatTime, formatCurrency]
  );

  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>;
}

export function useLocale(): LocaleContextType {
  const context = useContext(LocaleContext);
  if (!context) {
    throw new Error("useLocale must be used within a LocaleProvider");
  }
  return context;
}
