/**
 * Locale system (v2.0): English master at the root, French under /fr/,
 * Swiss Standard German under /de/. URL slugs stay identical across
 * languages — stable internal identifiers — while all visible copy,
 * metadata and form labels are localized.
 *
 * Rule for the whole app: logical paths carry the locale prefix
 * (/fr/services/); route parsing strips it before matching.
 */

export type Locale = 'en' | 'fr' | 'de';

export const LOCALES: readonly Locale[] = ['en', 'fr', 'de'];
export const DEFAULT_LOCALE: Locale = 'en';

export const LOCALE_LABELS: Record<Locale, string> = {
  en: 'English',
  fr: 'Français',
  de: 'Deutsch',
};

/** html lang attributes: Swiss Standard German for the written standard. */
export const HTML_LANG: Record<Locale, string> = {
  en: 'en',
  fr: 'fr',
  de: 'de-CH',
};

/** hreflang codes (de rather than de-CH for broader matching, x-default → en). */
export const HREFLANG: Record<Locale, string> = {
  en: 'en',
  fr: 'fr',
  de: 'de',
};

export function isLocale(value: string): value is Locale {
  return value === 'en' || value === 'fr' || value === 'de';
}

/**
 * Strip the locale prefix from a logical path. `/fr/services/` →
 * `{ locale: 'fr', path: '/services/' }`; paths without a prefix are English.
 */
export function stripLocalePrefix(pathname: string): { locale: Locale; path: string } {
  const normalized = pathname.startsWith('/') ? pathname : `/${pathname}`;
  for (const locale of ['fr', 'de'] as const) {
    if (normalized === `/${locale}` || normalized === `/${locale}/`) {
      return { locale, path: '/' };
    }
    if (normalized.startsWith(`/${locale}/`)) {
      return { locale, path: normalized.slice(locale.length + 1) };
    }
  }
  return { locale: DEFAULT_LOCALE, path: normalized };
}

/**
 * Prefix a language-neutral logical path with the locale. English paths stay
 * at the root; French and German live under their prefixes.
 * localePath('fr', '/services/') → '/fr/services/'
 */
export function localePath(locale: Locale, path: string): string {
  const clean = path.startsWith('/') ? path : `/${path}`;
  if (locale === DEFAULT_LOCALE) return clean;
  if (clean === '/') return `/${locale}/`;
  return `/${locale}${clean}`;
}

/** The corresponding page in another language: same logical path, new prefix. */
export function switchLocalePath(currentLogicalPath: string, target: Locale): string {
  const { path } = stripLocalePrefix(currentLogicalPath);
  return localePath(target, path);
}

/**
 * Resolve a navigation input to a localized logical path. Inputs are
 * normally language-neutral and receive the active locale's prefix; inputs
 * that already carry an explicit /fr/ or /de/ prefix pass through unchanged
 * so language switchers can target a different locale without the active
 * prefix being applied on top (idempotent — never produces /fr/fr/...).
 */
export function resolveLocaleInput(activeLocale: Locale, inputPath: string): string {
  const { locale: embedded } = stripLocalePrefix(inputPath);
  if (embedded !== DEFAULT_LOCALE) {
    const normalized = inputPath.startsWith('/') ? inputPath : `/${inputPath}`;
    return normalized;
  }
  return localePath(activeLocale, inputPath);
}
