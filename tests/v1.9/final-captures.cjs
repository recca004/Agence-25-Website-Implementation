const fs = require('fs');
const path = require('path');
const { chromium } = require('@playwright/test');

const BASE = (process.env.BASE_URL || 'http://localhost:3000').replace(/\/$/, '');
const OUT = process.env.OUTPUT_DIR || path.join(process.cwd(), 'test-results', 'v1.9');
fs.mkdirSync(OUT, { recursive: true });

const CAPTURE_OUT = path.join(OUT, 'final');
fs.mkdirSync(CAPTURE_OUT, { recursive: true });

async function shotEl(page,selector,name){const l=page.locator(selector).first();if(await l.count()){await l.scrollIntoViewIfNeeded();await page.waitForTimeout(250);await l.screenshot({path:path.join(CAPTURE_OUT,name+'.png')})}}

(async()=>{fs.mkdirSync(OUT,{recursive:true});const browser=await chromium.launch({headless:true});
for(const width of [390,768,1024,1440,1920]){for(const theme of (width===390||width===1440?['dark','light']:['dark'])){const c=await browser.newContext({viewport:{width,height:950},deviceScaleFactor:1});const p=await c.newPage();await p.addInitScript(t=>localStorage.setItem('agence25-theme',t),theme);await p.goto(BASE+'/',{waitUntil:'networkidle'});await p.waitForTimeout(700);await p.addStyleTag({content:'header{display:none!important}'});for(const [sel,label] of [['#services','home-services'],['#process','home-process'],['#about','home-about'],['#faq','home-faq-contact']])await shotEl(p,sel,`${label}-${width}-${theme}`);await p.goto(BASE+'/services/',{waitUntil:'networkidle'});await p.waitForTimeout(400);await p.addStyleTag({content:'header{display:none!important}'});await shotEl(p,'#services-intro',`services-overview-${width}-${theme}`);await shotEl(p,'#choose-a-service',`services-choose-${width}-${theme}`);await p.goto(BASE+'/process/',{waitUntil:'networkidle'});await p.waitForTimeout(400);await p.addStyleTag({content:'header{display:none!important}'});await shotEl(p,'section[aria-label="Five project stages"]',`process-page-${width}-${theme}`);await c.close()}}
// individual service heroes at 1440 in both themes and 390 dark
for(const theme of ['dark','light'])for(const svc of ['web-design','online-booking','e-commerce','ai-automation','website-care']){const c=await browser.newContext({viewport:{width:1440,height:950}});const p=await c.newPage();await p.addInitScript(t=>localStorage.setItem('agence25-theme',t),theme);await p.goto(BASE+'/services/'+svc+'/',{waitUntil:'networkidle'});await p.waitForTimeout(400);await p.screenshot({path:path.join(OUT,`service-${svc}-hero-1440-${theme}.png`)});await c.close()}
// service illustration assets in both themes from services overview
for(const theme of ['dark','light']){const c=await browser.newContext({viewport:{width:1440,height:1000}});const p=await c.newPage();await p.addInitScript(t=>localStorage.setItem('agence25-theme',t),theme);await p.goto(BASE+'/services/',{waitUntil:'networkidle'});await p.waitForTimeout(500);for(const svc of ['web-design','online-booking','e-commerce','ai-automation','maintenance']){const l=p.locator(`svg[data-service-illustration="${svc}"]`).first();if(await l.count())await l.screenshot({path:path.join(OUT,`illustration-${svc}-${theme}.png`)})}await c.close()}
await browser.close();console.log('final captures written')})().catch(e=>{console.error(e);process.exit(1)});
