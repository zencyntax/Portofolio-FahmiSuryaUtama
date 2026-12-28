import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { idDict, type Dictionary } from './id';
import { enDict } from './en';
import type { L10n, Lang } from '../data/types';

interface LanguageContextValue {
  lang: Lang;
  setLang: (lang: Lang) => void;
  dict: Dictionary;
  l: (value: L10n) => string;
}

const STORAGE_KEY = 'portfolio_lang';
const dictionaries: Record<Lang, Dictionary> = { id: idDict, en: enDict };

const LanguageContext = createContext<LanguageContextValue | null>(null);

function readInitialLang(): Lang {
  if (typeof window === 'undefined') return 'id';
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === 'id' || saved === 'en') return saved;
  } catch {
    // Private browsing modes can block localStorage access.
  }
  return 'id';
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(readInitialLang);
  const dict = dictionaries[lang];

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = dict.meta.title;
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      // Private browsing modes can block localStorage access.
    }
  }, [lang, dict.meta.title]);

  const setLang = (next: Lang) => {
    if (next === lang) return;
    const doc = document as Document & {
      startViewTransition?: (cb: () => void) => void;
    };
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (doc.startViewTransition && !prefersReduced) {
      doc.startViewTransition(() => setLangState(next));
    } else {
      setLangState(next);
    }
  };

  const l = (value: L10n) => value[lang];

  return (
    <LanguageContext.Provider value={{ lang, setLang, dict, l }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error('useLanguage must be used within LanguageProvider');
  return ctx;
}

export function formatTemplate(template: string, vars: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (_, key: string) =>
    Object.prototype.hasOwnProperty.call(vars, key) ? String(vars[key]) : `{${key}}`,
  );
}
