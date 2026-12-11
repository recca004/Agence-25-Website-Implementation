/**
 * I18n context (v2.0): provides the active locale, the translated UI catalog
 * and a locale-aware URL helper to the whole tree.
 *
 * url() converts a language-neutral logical path into the full browser href:
 * locale prefix + deployment base, preserving query strings and hashes.
 * Hash-only links pass through unchanged.
 */

import { createContext, useContext } from 'react';
import { DEFAULT_LOCALE, Locale, localePath, resolveLocaleInput } from './locale';
import { getSiteBase } from '../utils/sitePath';
import { UiCatalog, catalogs } from './ui';

export interface I18nValue {
  locale: Locale;
  t: UiCatalog;
  /** Language-neutral logical path → full localized browser href. */
  url: (path: string) => string;
}

const I18nContext = createContext<I18nValue | null>(null);

export function makeI18nValue(locale: Locale): I18nValue {
  return {
    locale,
    t: catalogs[locale],
    url: (path: string) => localizeHref(locale, path),
  };
}

export function localizeHref(locale: Locale, path: string): string {
  if (!path) return path;
  if (/^(https?:|mailto:|tel:)/.test(path) || path.startsWith('//')) return path;
  if (path.startsWith('#')) {
    // Same-page anchor: keep the deployment base but stay on the current locale root.
    const base = getSiteBase();
    const baseNoTrailing = base === '/' ? '' : base.slice(0, -1);
    return baseNoTrailing ? `${baseNoTrailing}/${path}` : `/${path}`;
  }
  // Static assets (images, bundled assets) are locale-independent files:
  // they receive the deployment base but never a locale prefix.
  const isAssetPath = /^\/(images|assets)\//.test(path);
  // Split query/hash so the locale prefix lands on the path portion only.
  const [pathWithQuery, hash] = path.split('#');
  const [pathOnly, query] = pathWithQuery.split('?');
  const localized = isAssetPath ? pathOnly || '/' : resolveLocaleInput(locale, pathOnly || '/');
  const base = getSiteBase();
  const baseNoTrailing = base === '/' ? '' : base.slice(0, -1);
  const withBase = baseNoTrailing && !localized.startsWith(`${baseNoTrailing}/`) ? `${baseNoTrailing}${localized}` : localized;
  return `${withBase}${query ? `?${query}` : ''}${hash ? `#${hash}` : ''}`;
}

export function I18nProvider({ locale, children }: { locale: Locale; children: React.ReactNode }) {
  return <I18nContext.Provider value={makeI18nValue(locale)}>{children}</I18nContext.Provider>;
}

/**
 * Active locale, catalog and URL helper. Components render inside the
 * provider in every environment; the English default keeps isolated tests
 * and edge renders working.
 */
export function useI18n(): I18nValue {
  const value = useContext(I18nContext);
  return value ?? makeI18nValue(DEFAULT_LOCALE);
}
