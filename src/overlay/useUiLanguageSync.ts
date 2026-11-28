import { useEffect } from 'react';
import { setUiLanguage } from '../shared/api';
import { resolveLanguage, type LanguageSetting } from '../shared/i18n/languages';

/** Avisa o backend do idioma em uso, para traduzir o menu da bandeja */
export function useUiLanguageSync(setting: LanguageSetting | undefined) {
  const lang = setting ? resolveLanguage(setting) : null;
  useEffect(() => {
    if (lang) setUiLanguage(lang);
  }, [lang]);
}
