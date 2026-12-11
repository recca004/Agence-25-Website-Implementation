const { chromium } = require('@playwright/test');
const fs = require('fs');
const path = require('path');
const BASE = process.env.PERF_BASE_URL || 'http://localhost:4173/Agence-25-Website-Implementation/';
const routes = ['/', '/contact/', '/start-a-project/', '/services/e-commerce/', '/work/'];
const out = { base: BASE, routes: {}, failures: [] };
function u(r){return BASE.replace(/\/$/, '') + r}
(async()=>{
 const browser=await chromium.launch({headless:true});
 for(const route of routes){
  const ctx=await browser.newContext({viewport:{width:1440,height:950}});
  const page=await ctx.newPage();
  await page.goto(u(route),{waitUntil:'networkidle'});
  await page.waitForTimeout(300);
  const data=await page.evaluate(()=>{
   const rs=performance.getEntriesByType('resource');
   const js=rs.filter(r=>r.name.endsWith('.js')||r.name.includes('.js?'));
   const css=rs.filter(r=>r.name.endsWith('.css'));
   const sum=(arr,k)=>arr.reduce((a,r)=>a+(r[k]||0),0);
   return {
    scripts:js.map(r=>({name:r.name.split('/').pop(),transfer:r.transferSize,encoded:r.encodedBodySize,decoded:r.decodedBodySize})),
    scriptTransfer:sum(js,'transferSize'),scriptEncoded:sum(js,'encodedBodySize'),scriptDecoded:sum(js,'decodedBodySize'),
    cssTransfer:sum(css,'transferSize'),totalTransfer:sum(rs,'transferSize'),chunks:js.length,
    canvas:document.querySelectorAll('canvas').length,
    cls:performance.getEntriesByType('layout-shift').reduce((a,e)=>a+(e.hadRecentInput?0:e.value),0)
   };
  });
  out.routes[route||'/']=data;
  const loadsHome=data.scripts.some(s=>s.name.startsWith('HomePage-'));
  if(route!=='/'&&loadsHome) out.failures.push(`${route} unexpectedly loaded HomePage chunk`);
  if(route==='/'&&!loadsHome) out.failures.push('home did not load HomePage chunk');
  await ctx.close();
 }
 fs.mkdirSync(path.join('test-results','v1.9.2'),{recursive:true});
 fs.writeFileSync(path.join('test-results','v1.9.2','performance-probe.json'),JSON.stringify(out,null,2));
 console.log(JSON.stringify(out,null,2));
 await browser.close();
 if(out.failures.length)process.exit(1);
})().catch(e=>{console.error(e);process.exit(1)});
