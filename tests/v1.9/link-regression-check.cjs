const fs = require('fs');
const path = require('path');
const { chromium } = require('@playwright/test');

const BASE = (process.env.BASE_URL || 'http://localhost:3000').replace(/\/$/, '');
const BASE_PATH = new URL(BASE).pathname.replace(/\/$/, '');
const OUT = process.env.OUTPUT_DIR || path.join(process.cwd(), 'test-results', 'v1.9');
fs.mkdirSync(OUT, { recursive: true });

const routes=['/','/about/','/work/','/work/tcm-praxis-weissenberger-lu/','/work/samaritains-fribourg/','/work/lia-noble/','/work/ecrin-du-felin/','/services/','/services/web-design/','/services/online-booking/','/services/e-commerce/','/services/ai-automation/','/services/website-care/','/process/','/contact/','/privacy-policy/','/legal-notice/'];

(async()=>{const b=await chromium.launch();const c=await b.newContext({viewport:{width:1440,height:900}});const p=await c.newPage();const all=new Set();
for(const route of routes){await p.goto(BASE+route,{waitUntil:'domcontentloaded'});await p.waitForTimeout(120);const hrefs=await p.evaluate(()=>[...document.querySelectorAll('a[href]')].map(a=>a.getAttribute('href')));for(const h of hrefs){if(!h||h.startsWith('mailto:')||h.startsWith('tel:')||h.startsWith('http'))continue;if(h.startsWith('/')){const normalized=BASE_PATH&&h.startsWith(BASE_PATH+'/')?h.slice(BASE_PATH.length):h;all.add(normalized)}}}
const checks=[];for(const href of all){const [pathPart,hash]=href.split('#');const path=pathPart||'/';const routeExists=routes.includes(path);let hashExists=true,status=null;if(routeExists){const resp=await p.goto(BASE+path,{waitUntil:'domcontentloaded'});status=resp?.status();if(hash)hashExists=await p.evaluate(id=>!!document.getElementById(id),decodeURIComponent(hash))}checks.push({href,routeExists,status,hashExists})}
const failures=checks.filter(x=>!x.routeExists||x.status!==200||!x.hashExists);const result={pagesScanned:routes.length,uniqueInternalHrefs:checks.length,failures,checks};fs.writeFileSync(path.join(OUT,'link-regression-report.json'),JSON.stringify(result,null,2));console.log(JSON.stringify({uniqueInternalHrefs:checks.length,failureCount:failures.length,failures},null,2));await b.close()})().catch(e=>{console.error(e);process.exit(1)});
