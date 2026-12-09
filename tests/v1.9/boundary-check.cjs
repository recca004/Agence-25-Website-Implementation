const fs = require('fs');
const path = require('path');
const { chromium } = require('@playwright/test');

const BASE = (process.env.BASE_URL || 'http://localhost:3000').replace(/\/$/, '');
const OUT = process.env.OUTPUT_DIR || path.join(process.cwd(), 'test-results', 'v1.9');
fs.mkdirSync(OUT, { recursive: true });

(async()=>{const b=await chromium.launch();const out={};for(const w of [767,768,769,1023,1024,1025,1279,1280,1281]){const c=await b.newContext({viewport:{width:w,height:900}});const p=await c.newPage();await p.goto(`${BASE}/`,{waitUntil:'networkidle'});await p.waitForTimeout(600);out[w]=await p.evaluate(()=>{const outer=document.querySelector('#process .grid.grid-cols-1');return{overflow:document.documentElement.scrollWidth>innerWidth,cards:document.querySelectorAll('#process [data-process-step]').length,connector:!!outer?.querySelector(':scope > svg'),circles:outer?.querySelectorAll(':scope > svg circle').length||0,scrollWidth:document.documentElement.scrollWidth}});await c.close()}await b.close();fs.writeFileSync(path.join(OUT,'boundary-check-report.json'),JSON.stringify(out,null,2));console.log(JSON.stringify(out,null,2))})().catch(e=>{console.error(e);process.exit(1)})
