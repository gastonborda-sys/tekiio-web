// ref: Main.dc.html:L1767 (LANGS). PT inactivo hasta que el CMS lo active (docs/DECISIONES.md).
export const LANGS = [
  { code: 'es', short: 'ES', name: 'Español' },
  { code: 'en', short: 'EN', name: 'English' },
  { code: 'pt', short: 'PT', name: 'Português' },
] as const;
export type Lang = (typeof LANGS)[number]['code'];
export const isLang = (v: string): v is Lang => LANGS.some((l) => l.code === v);
export const DEFAULT_LANG: Lang = 'es';
