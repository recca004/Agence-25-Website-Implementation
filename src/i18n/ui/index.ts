/**
 * Merged UI catalog. Each domain file carries its English master plus French
 * and German translations (pending owner review). The merged type is derived
 * from the English master so incomplete translations fail typechecking.
 */

import { chrome } from './chrome';

const en = {
  chrome: chrome.en,
};

export type UiCatalog = typeof en;

export const catalogs: Record<'en' | 'fr' | 'de', UiCatalog> = {
  en,
  fr: {
    chrome: chrome.fr,
  },
  de: {
    chrome: chrome.de,
  },
};
