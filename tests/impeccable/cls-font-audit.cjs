const fs = require('fs');
const path = require('path');
const { chromium } = require('@playwright/test');
const OUT = process.env.OUTPUT_DIR || path.join(process.cwd(), 'test-results', 'impeccable', 'audit');
fs.mkdirSync(OUT, { recursive: true });
const HOSTED = (process.env.HOSTED_URL || 'https://recca004.github.io/Agence-25-Website-Implementation').replace(/\/$/, '');
(async()=>{
 const browser=await chromium.launch({headless:true});
 const report={generatedAt:new Date().toISOString(),routes:{}};
 for(const route of ['/','/services/e-commerce/','/contact/','/work/']){
  const ctx=await browser.newContext({viewport:{width:1440,height:950}});
  const page=await ctx.newPage();
  await page.addInitScript(()=>{window.__clsEntries=[];window.__cls=0;new PerformanceObserver((list)=>{for(const e of list.getEntries()){if(!e.hadRecentInput){window.__cls+=e.value;window.__clsEntries.push({value:e.value,time:e.startTime,sources:(e.sources||[]).map(s=>({x:s.currentRect.x,y:s.currentRect.y,width:s.currentRect.width,height:s.currentRect.height}))})}}}).observe({type:'layout-shift',buffered:true})});
  await page.goto(HOSTED+route,{waitUntil:'networkidle',timeout:45000});
  await page.waitForTimeout(1200);
  report.routes[route]=await page.evaluate(()=>({cls:window.__cls,entries:window.__clsEntries,fontStatus:document.fonts.status,fontFaces:[...document.fonts].map(f=>({family:f.family,status:f.status,weight:f.weight})),bodyFont:getComputedStyle(document.body).fontFamily,resources:performance.getEntriesByType('resource').filter(r=>r.name.includes('.woff2')).map(r=>({name:r.name.split('/').pop(),type:r.initiatorType,transferSize:r.transferSize,encodedBodySize:r.encodedBodySize,duration:r.duration}))}));
  await ctx.close();
 }
 await browser.close();
 fs.writeFileSync(path.join(OUT,'cls-font-report.json'),JSON.stringify(report,null,2));
 console.log(JSON.stringify(Object.fromEntries(Object.entries(report.routes).map(([k,v])=>[k,{cls:v.cls,fontStatus:v.fontStatus,fonts:v.resources}])),null,2));
})().catch(e=>{console.error(e);process.exit(1)});
