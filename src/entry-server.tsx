import { prerenderToNodeStream } from 'react-dom/static';
import { Writable } from 'node:stream';
import App from './App';
import { ThemeProvider } from './context/ThemeContext';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { WorkPage } from './pages/WorkPage';
import { ProjectDetailPage } from './pages/ProjectDetailPage';
import { ServicesPage } from './pages/ServicesPage';
import { ServiceDetailPage } from './pages/ServiceDetailPage';
import { ProcessPage } from './pages/ProcessPage';
import { ContactPage } from './pages/ContactPage';
import { StartAProjectPage } from './pages/StartAProjectPage';
import { PrivacyPolicyPage } from './pages/PrivacyPolicyPage';
import { LegalNoticePage } from './pages/LegalNoticePage';
import { NotFoundPage } from './pages/NotFoundPage';

// Statically imported pages: server rendering must not hit lazy Suspense
// boundaries, whose streaming patch output depends on client JavaScript.
const eagerPages = {
  HomePage,
  AboutPage,
  WorkPage,
  ProjectDetailPage,
  ServicesPage,
  ServiceDetailPage,
  ProcessPage,
  ContactPage,
  StartAProjectPage,
  PrivacyPolicyPage,
  LegalNoticePage,
  NotFoundPage,
};

export { getRouteMeta } from './data/routeMeta';
export { parseRoute } from './utils/navigation';
export { getStructuredData } from './data/structuredData';

/**
 * Build-time server rendering entry. Uses the static prerender API, which waits
 * for lazily imported route components to fully resolve and inlines them into
 * complete static markup — no streaming patch templates and no client loading
 * fallback. Effects never run here, so no transient modal, animation or
 * personal form state can be captured.
 */
export function renderRoute(path: string): Promise<string> {
  return new Promise((resolve, reject) => {
    let html = '';
    const collector = new Writable({
      write(chunk, _encoding, callback) {
        html += chunk.toString();
        callback();
      },
    });
    prerenderToNodeStream(
      <ThemeProvider>
        <App initialPath={path} eagerPages={eagerPages} />
      </ThemeProvider>,
    ).then(
      ({ prelude }) => {
        collector.on('finish', () => resolve(html));
        prelude.pipe(collector);
      },
      (error) => reject(error instanceof Error ? error : new Error(String(error))),
    );
  });
}
