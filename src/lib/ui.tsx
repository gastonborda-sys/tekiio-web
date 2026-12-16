'use client';
// Textos fijos de la interfaz: se escriben en español y se traducen por texto (src/i18n/ui.json). Sin traducción → español.
import { createContext, useContext, useEffect } from 'react';
import { tu } from './ui-core';
export const LangCtx = createContext<string>('es');
export const useLang = () => useContext(LangCtx);
export const useT = () => { const l = useLang(); return (s: string) => tu(l, s); };
/** Mantiene <html lang> alineado con la ruta (el layout raíz es único). */
export function HtmlLang({ lang }: { lang: string }) { useEffect(() => { document.documentElement.lang = lang === 'pt' ? 'pt-BR' : lang; }, [lang]); return null; }
