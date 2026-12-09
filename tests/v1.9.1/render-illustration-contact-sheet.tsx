import fs from 'node:fs';
import path from 'node:path';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { ThemeProvider } from '../../src/context/ThemeContext';
import { ServiceIllustration } from '../../src/components/artwork/ServiceIllustration';

const services = ['web-design', 'online-booking', 'e-commerce', 'ai-automation', 'maintenance'] as const;
const sizes = ['compact', 'standard', 'hero'] as const;
const out = process.env.OUTPUT_DIR || path.join(process.cwd(), 'test-results', 'v1.9.1');
fs.mkdirSync(out, { recursive: true });

function renderTheme(theme: 'dark' | 'light') {
  (globalThis as any).document = {
    documentElement: { dataset: { theme }, style: {} },
  };
  const rows = services.map((service) => {
    const cells = sizes.map((size) => {
      const svg = renderToStaticMarkup(
        React.createElement(
          ThemeProvider,
          null,
          React.createElement(ServiceIllustration, { service, size }),
        ),
      );
      return `<div class="cell"><div class="label">${service} / ${size}</div>${svg}</div>`;
    }).join('');
    return `<div class="row">${cells}</div>`;
  }).join('');
  return `<!doctype html><html data-theme="${theme}"><head><meta charset="utf-8"><style>
    body{margin:0;padding:24px;background:${theme === 'light' ? '#F4F7F9' : '#050B16'};color:${theme === 'light' ? '#111C2C' : '#EFF6FF'};font-family:Arial,sans-serif}
    .row{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:18px;margin-bottom:18px}.cell{border:1px solid ${theme === 'light' ? '#B9C7D2' : '#1B3550'};padding:14px}.label{font-size:11px;letter-spacing:.08em;text-transform:uppercase;margin-bottom:10px;color:${theme === 'light' ? '#006DAA' : '#56C4FF'}}
    svg{width:100%;height:auto;display:block}
  </style></head><body>${rows}</body></html>`;
}

for (const theme of ['dark', 'light'] as const) {
  fs.writeFileSync(path.join(out, `illustration-contact-sheet-${theme}.html`), renderTheme(theme));
}
console.log(out);
