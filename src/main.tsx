import { createRoot, hydrateRoot } from 'react-dom/client';
import App from './App.tsx';
import { ThemeProvider } from './context/ThemeContext.tsx';
import { HTML_LANG } from './i18n/locale';
import { parseRouteLocale } from './utils/navigation';
import './index.css';

const rootElement = document.getElementById('root')!;
const app = (
  <ThemeProvider>
    <App />
  </ThemeProvider>
);

// Pages prerendered at build time arrive with server HTML inside #root;
// hydrate them — but only when the prerendered document language matches the
// locale encoded in the URL. Static hosts serve a single shared 404 document
// for every missing path, so a missing localized URL arrives with content in
// a different language; hydrating that mismatch would force React to discard
// the tree noisily. A fresh client render is the correct recovery there.
// The plain dev server and unprepared shells start empty.
const urlLocale = parseRouteLocale(window.location.pathname);
const documentLang = document.documentElement.lang;
const languageMatches = documentLang === HTML_LANG[urlLocale];
if (rootElement.hasChildNodes() && languageMatches) {
  hydrateRoot(rootElement, app);
} else {
  createRoot(rootElement).render(app);
}
