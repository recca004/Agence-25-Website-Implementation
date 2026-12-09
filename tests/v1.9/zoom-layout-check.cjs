const fs = require('fs');
const path = require('path');
const { chromium } = require('@playwright/test');

const BASE = (process.env.BASE_URL || 'http://localhost:3000').replace(/\/$/, '');
const OUT = process.env.OUTPUT_DIR || path.join(process.cwd(), 'test-results', 'v1.9');
fs.mkdirSync(OUT, { recursive: true });

(async()=>{const b=await chromium.launch();const out={method:'Viewport dimensions divided from a 1440x900 baseline to approximate browser zoom layout widths.',checks:{}};for(const zoom of [1.25,1.5,2]){const width=Math.round(1440/zoom),height=Math.round(900/zoom);const c=await b.newContext({viewport:{width,height}});const p=await c.newPage();await p.goto(`${BASE}/`,{waitUntil:'networkidle'});await p.waitForTimeout(500);out.checks[`${zoom}x`]={width,height,home:await p.evaluate(()=>({overflow:document.documentElement.scrollWidth>innerWidth,scrollWidth:document.documentElement.scrollWidth,innerWidth,processCards:document.querySelectorAll('#process [data-process-step]').length}))};await p.goto(`${BASE}/services/`,{waitUntil:'networkidle'});await p.waitForTimeout(300);out.checks[`${zoom}x`].services=await p.evaluate(()=>({overflow:document.documentElement.scrollWidth>innerWidth,scrollWidth:document.documentElement.scrollWidth,innerWidth}));await c.close()}await b.close();out.pass=Object.values(out.checks).every(x=>!x.home.overflow&&!x.services.overflow);fs.writeFileSync(path.join(OUT,'zoom-layout-check-report.json'),JSON.stringify(out,null,2));console.log(JSON.stringify(out,null,2))})().catch(e=>{console.error(e);process.exit(1)})
