import { createContext, useContext, useEffect, useMemo, type ReactNode } from 'react';
import { resolveLanguage, type Lang, type LanguageSetting } from './languages';
import { MESSAGES } from './messages';
import type { MessageKey } from './messages/en';

export type Translate = (key: MessageKey, vars?: Record<string, string | number>) => string;

export interface I18n {
  lang: Lang;
  t: Translate;
  /** Número no formato do idioma (ex.: 1,8 em português, 1.8 em inglês) */
  num: (value: number, maxDecimals?: number) => string;
}

export function createI18n(lang: Lang): I18n {
  const messages = MESSAGES[lang];
  const t: Translate = (key, vars) => {
    let text: string = messages[key] ?? MESSAGES.en[key];
    if (vars) for (const [k, v] of Object.entries(vars)) text = text.replaceAll(`{${k}}`, String(v));
    return text;
  };
  const num = (value: number, maxDecimals = 1) =>
    value.toLocaleString(lang, { maximumFractionDigits: maxDecimals });
  return { lang, t, num };
}

const I18nContext = createContext<I18n>(createI18n('en'));

export function I18nProvider({ setting, children }: { setting: LanguageSetting; children: ReactNode }) {
  const lang = resolveLanguage(setting);
  const value = useMemo(() => createI18n(lang), [lang]);
  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);
  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export const useI18n = () => useContext(I18nContext);
