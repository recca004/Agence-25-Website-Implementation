/**
 * Merged UI catalog. Each domain file carries its English master plus French
 * and German translations (pending owner review). The merged type is derived
 * from the English master so incomplete translations fail typechecking.
 */

import { chrome } from './chrome';
import { home } from './home';
import { pages } from './pages';

const en = {
  chrome: chrome.en,
  home: home.en,
  pages: pages.en,
};

export type UiCatalog = typeof en;

export const catalogs: Record<'en' | 'fr' | 'de', UiCatalog> = {
  en,
  fr: {
    chrome: chrome.fr,
    home: home.fr,
    pages: pages.fr,
  },
  de: {
    chrome: chrome.de,
    home: home.de,
    pages: pages.de,
  },
};
