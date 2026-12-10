const fs=require('fs'),path=require('path');const {chromium}=require('@playwright/test');
const BASE=(process.env.VISUAL_BASE_URL||'http://localhost:4174/Agence-25-Website-Implementation/').replace(/\/$/,'');
const OUT='test-results/v1.9.3/visual';fs.mkdirSync(OUT,{recursive:true});fs.mkdirSync(path.join(OUT,'screenshots'),{recursive:true});
const routes=['/','/about/','/work/','/work/tcm-praxis-weissenberger-lu/','/work/samaritains-fribourg/','/work/lia-noble/','/work/ecrin-du-felin/','/services/','/services/web-design/','/services/online-booking/','/services/e-commerce/','/services/ai-automation/','/services/website-care/','/process/','/contact/','/privacy-policy/','/legal-notice/','/missing-v193/'];
const widths=[390,768,1024,1280,1440,1920,2560];
const url=r=>BASE+(r==='/'?'/':r);const esc=r=>r.replace(/\//g,'_').replace(/^_+|_+$/g,'')||'home';
(async()=>{const browser=await chromium.launch({headless:true});const report={generatedAt:new Date().toISOString(),base:BASE,routes:{},issues:[]};
for(const theme of ['dark','light'])for(const width of widths){
 const context=await browser.newContext({viewport:{width,height:950}});const page=await context.newPage();await page.addInitScript(t=>localStorage.setItem('agence25-theme',t),theme);
 for(const route of routes){const key=`${route}|${width}|${theme}`;
  try{const resp=await page.goto(url(route),{waitUntil:'domcontentloaded',timeout:20000});await page.waitForSelector('h1',{timeout:8000}).catch(()=>{});const m=await page.evaluate(()=>({overflow:document.documentElement.scrollWidth-document.documentElement.clientWidth,h1:document.querySelectorAll('h1').length,header:(()=>{const h=document.querySelector('header');return h?{x:h.getBoundingClientRect().x,w:h.getBoundingClientRect().width}:null})(),footer:(()=>{const h=document.querySelector('footer');return h?{x:h.getBoundingClientRect().x,w:h.getBoundingClientRect().width}:null})(),images:[...document.images].filter(i=>i.loading!=='lazy'&&(!i.complete||i.naturalWidth===0)).length,buttons:[...document.querySelectorAll('button,a')].filter(e=>{const r=e.getBoundingClientRect();return r.width>0&&r.height>0&&r.height<24}).length}));m.status=resp?resp.status():0;report.routes[key]=m;
   if(m.overflow>1)report.issues.push({key,type:'horizontal-overflow',value:m.overflow});if(m.h1!==1)report.issues.push({key,type:'h1-count',value:m.h1});if(m.images)report.issues.push({key,type:'broken-images',value:m.images});
   const capture=width===1440||(width===390&&['/','/contact/','/services/'].includes(route))||(width===768&&['/','/contact/'].includes(route));if(capture)await page.screenshot({path:path.join(OUT,'screenshots',`${esc(route)}-${width}-${theme}.jpg`),type:'jpeg',quality:80});
  }catch(e){report.routes[key]={error:e.message};report.issues.push({key,type:'navigation-error',value:e.message.slice(0,160)})}
 }
 await context.close();
}
report.issueCount=report.issues.length;fs.writeFileSync(path.join(OUT,'visual-audit.json'),JSON.stringify(report,null,2));console.log(JSON.stringify({routes:Object.keys(report.routes).length,issues:report.issueCount,first:report.issues.slice(0,8)},null,2));await browser.close();if(report.issueCount)process.exitCode=0;
})();
