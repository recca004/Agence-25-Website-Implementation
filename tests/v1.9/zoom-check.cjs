const fs = require('fs');
const path = require('path');
const { chromium } = require('@playwright/test');

const BASE = (process.env.BASE_URL || 'http://localhost:3000').replace(/\/$/, '');
const OUT = process.env.OUTPUT_DIR || path.join(process.cwd(), 'test-results', 'v1.9');
fs.mkdirSync(OUT, { recursive: true });

(async()=>{const browser=await chromium.launch();const out={};for(const zoom of [1.25,1.5,2]){const c=await browser.newContext({viewport:{width:1440,height:900}});const p=await c.newPage();await p.goto(`${BASE}/`,{waitUntil:'networkidle'});await p.evaluate(z=>{document.documentElement.style.zoom=String(z)},zoom);await p.waitForTimeout(450);out[`${zoom*100}%`]={overflow:await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth),processCards:await p.locator('#process [data-process-step]').count(),firstFocusable:await p.evaluate(()=>!!document.querySelector('a,button'))};await c.close()}await browser.close();fs.writeFileSync(path.join(OUT,'zoom-check-report.json'),JSON.stringify(out,null,2));console.log(JSON.stringify(out,null,2))})().catch(e=>{console.error(e);process.exit(1)})
