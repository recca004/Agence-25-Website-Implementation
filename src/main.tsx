import { createRoot, hydrateRoot } from 'react-dom/client';
import App from './App.tsx';
import { ThemeProvider } from './context/ThemeContext.tsx';
import './index.css';

const rootElement = document.getElementById('root')!;
const app = (
  <ThemeProvider>
    <App />
  </ThemeProvider>
);

// Pages prerendered at build time arrive with server HTML inside #root;
// hydrate them. The plain dev server and unprepared shells start empty.
if (rootElement.hasChildNodes()) {
  hydrateRoot(rootElement, app);
} else {
  createRoot(rootElement).render(app);
}
