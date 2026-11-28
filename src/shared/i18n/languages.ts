export const LANGUAGES = [
  { code: 'en', name: 'English' },
  { code: 'pt-BR', name: 'Português (Brasil)' },
  { code: 'es', name: 'Español' },
  { code: 'fr', name: 'Français' },
  { code: 'de', name: 'Deutsch' },
  { code: 'it', name: 'Italiano' },
  { code: 'nl', name: 'Nederlands' },
  { code: 'pl', name: 'Polski' },
  { code: 'ru', name: 'Русский' },
  { code: 'uk', name: 'Українська' },
  { code: 'tr', name: 'Türkçe' },
  { code: 'ja', name: '日本語' },
  { code: 'ko', name: '한국어' },
  { code: 'zh-CN', name: '简体中文' },
  { code: 'id', name: 'Bahasa Indonesia' },
] as const;

export type Lang = (typeof LANGUAGES)[number]['code'];
export type LanguageSetting = 'auto' | Lang;

export const LANG_CODES = LANGUAGES.map((l) => l.code) as Lang[];

/** Idioma do sistema (o WebView segue o idioma do Windows), com inglês como reserva */
export function resolveLanguage(setting: LanguageSetting): Lang {
  if (setting !== 'auto') return setting;
  const wanted = typeof navigator !== 'undefined' ? navigator.languages ?? [navigator.language] : [];
  for (const tag of wanted) {
    const lower = tag.toLowerCase();
    const exact = LANG_CODES.find((c) => c.toLowerCase() === lower);
    if (exact) return exact;
    const base = lower.split('-')[0];
    if (base === 'pt') return 'pt-BR';
    if (base === 'zh') return 'zh-CN';
    const byBase = LANG_CODES.find((c) => c.split('-')[0] === base);
    if (byBase) return byBase;
  }
  return 'en';
}
