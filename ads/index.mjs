// Selección de idioma: TMA_LANG=nl usa la versión neerlandesa; sin variable, la inglesa.
export const LANG = process.env.TMA_LANG || 'en';
const m = await import(LANG === 'nl' ? './ads-nl.mjs' : './ads.mjs');
export const ADS = m.ADS, BRAND = m.BRAND, UI = m.UI || {};
export const WORK = LANG === 'en' ? 'work' : `work/${LANG}`;          // voz procesada, tiempos y render
export const VO_DIR = LANG === 'en' ? 'assets/audio/vo' : `assets/audio/vo-${LANG}`; // locuciones originales
