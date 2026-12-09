const fs = require('fs');
const path = require('path');
const { chromium } = require('@playwright/test');

const BASE = (process.env.BASE_URL || 'http://localhost:3000').replace(/\/$/, '');
const OUT = process.env.OUTPUT_DIR || path.join(process.cwd(), 'test-results', 'v1.9');
fs.mkdirSync(OUT, { recursive: true });

(async()=>{const b=await chromium.launch();const c=await b.newContext({viewport:{width:1440,height:1000}});const p=await c.newPage();const errors=[];p.on('pageerror',e=>errors.push(e.message));await p.goto(`${BASE}/contact/`,{waitUntil:'networkidle'});await p.fill('input[name="name"]','Test Visitor');await p.fill('input[name="email"]','test@example.com');await p.fill('textarea[name="message"]','This is a local preview regression test.');await p.click('button[type="submit"]');await p.waitForTimeout(900);const result={errors,confirmationVisible:await p.locator('body').innerText().then(t=>t.includes('Enquiry details checked')&&t.includes('Enquiries are not sent')),url:p.url(),overflow:await p.evaluate(()=>document.documentElement.scrollWidth>innerWidth),bodyExcerpt:(await p.locator('body').innerText()).slice(0,500)};fs.writeFileSync(path.join(OUT,'form-regression-report.json'),JSON.stringify(result,null,2));console.log(JSON.stringify(result,null,2));await b.close()})().catch(e=>{console.error(e);process.exit(1)});
