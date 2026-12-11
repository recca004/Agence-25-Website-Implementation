const fs=require('fs'),path=require('path');
const {chromium}=require('@playwright/test');
const {measureHomepageViewport,validateHomepageViewport,measureServicesOverview,validateServicesOverview}=require('./viewport-probes.cjs');

const DEFAULT_ROUTES=[
 '/','/about/','/work/','/work/tcm-praxis-weissenberger-lu/','/work/samaritains-fribourg/','/work/lia-noble/','/work/ecrin-du-felin/',
 '/services/','/services/web-design/','/services/online-booking/','/services/e-commerce/','/services/ai-automation/','/services/website-care/',
 '/process/','/contact/','/start-a-project/','/privacy-policy/','/legal-notice/'
].map(route=>({route,status:200})).concat([{route:'/missing-v193/',status:404}]);
const DEFAULT_WIDTHS=[390,768,1024,1280,1440,1920,2560];
const DEFAULT_THEMES=['dark','light'];

function listEnv(name,fallback){const v=process.env[name];return v?v.split(',').map(x=>x.trim()).filter(Boolean):fallback}
function routesFromEnv(){
 if(!process.env.VISUAL_ROUTES)return {routes:DEFAULT_ROUTES,custom:false};
 try{
  const parsed=JSON.parse(process.env.VISUAL_ROUTES);
  const routes=(Array.isArray(parsed)?parsed:[]).map(x=>typeof x==='string'?{route:x,status:200}:{route:x.route,status:Number(x.status||200)});
  return {routes,custom:true};
 }catch{return {routes:[],custom:true,parseError:true}}
}
const BASE=(process.env.VISUAL_BASE_URL||'http://localhost:4174/Agence-25-Website-Implementation/').replace(/\/+$/,'');
const OUT=process.env.VISUAL_OUT||'test-results/v1.9.3/visual';
const widths=listEnv('VISUAL_WIDTHS',DEFAULT_WIDTHS.map(String)).map(Number).filter(Number.isFinite);
const themes=listEnv('VISUAL_THEMES',DEFAULT_THEMES);
const {routes,custom:customRoutes,parseError}=routesFromEnv();
const esc=r=>r.replace(/\//g,'_').replace(/^_+|_+$/g,'')||'home';
const url=r=>BASE+(r==='/'?'/':r);
const px=v=>Number.parseFloat(v)||0;

function expectedGutter(width){
 if(width>=2560)return 80;if(width>=1440)return 64;if(width>=1280)return 48;if(width>=1024)return 40;if(width>=768)return 32;if(width>=480)return 24;return 20;
}
function expectedSpace(kind,width){
 const table={
  showcase:[64,88,104,112,128],standard:[56,72,88,96,96],compact:[40,48,56,64,64],cta:[48,56,64,72,80],strip:[24,28,32,36,40]
 };
 const i=width>=1440?4:width>=1280?3:width>=1024?2:width>=768?1:0;return table[kind]?.[i];
}
function expectedH1(width){return Math.min(76,Math.max(36,width*.044))}
function normHex(hex){const h=hex.trim().replace('#','');return '#'+(h.length===3?h.split('').map(x=>x+x).join(''):h).toLowerCase()}
function hexRgb(hex){const h=normHex(hex).replace('#','');const n=parseInt(h.slice(0,6),16);return `rgb(${(n>>16)&255}, ${(n>>8)&255}, ${n&255})`}
function themeVars(block){
 const out={};for(const m of block.matchAll(/--(theme-[a-z-]+):\s*([^;]+)/g))out[m[1]]=m[2].trim();return out;
}
function loadThemeExpected(){
 const fallback={
  dark:{background:'#050B17',surface:'#0A1428',text:'#FFFFFF',accent:'#25A4F0',button:'#006DAA',border:'#1E2E4A'},
  light:{background:'#FAFAF8',surface:'#FFFFFF',text:'#0B1220',accent:'#0693E3',button:'#006DAA',border:'#D9E5EF'}
 };
 try{
  const css=fs.readFileSync('src/index.css','utf8');
  const darkBlock=css.slice(0,css.indexOf('[data-theme="light"]'));
  const lightStart=css.indexOf('[data-theme="light"]');
  const lightEnd=css.indexOf(String.fromCharCode(10)+"}",lightStart);
  const lightBlock=lightStart>=0?css.slice(lightStart,lightEnd>=0?lightEnd:undefined):'';
  const map=v=>({background:v['theme-background'],surface:v['theme-surface'],text:v['theme-text'],accent:v['theme-accent'],button:v['theme-button-background'],border:v['theme-border']});
  const dark={...fallback.dark,...map(themeVars(darkBlock))};
  const light={...fallback.light,...(map(themeVars(lightBlock)))};
  return {dark,light};
 }catch{return fallback}
}
const THEME_EXPECTED=loadThemeExpected();
function near(a,b,tol=1){return Math.abs(a-b)<=tol}
function classifyButton(el){const bg=(el.background||'').toLowerCase();if(bg.includes('0, 109, 170'))return 'primary';if(bg.includes('10, 20, 40')||bg.includes('255, 255, 255'))return 'secondary-or-surface';return 'other'}
function add(list,type,key,message,details){list.push({type,key,message,details})}

async function preparePage(page){
 await page.waitForLoadState('networkidle',{timeout:2500}).catch(()=>{});
 await page.evaluate(async()=>{
  if(document.fonts&&document.fonts.ready)await document.fonts.ready.catch(()=>{});
  const step=Math.max(320,Math.floor(innerHeight*.75));
  for(let y=0;y<document.documentElement.scrollHeight;y+=step){scrollTo(0,y);await new Promise(r=>setTimeout(r,35))}
  scrollTo(0,0);await new Promise(r=>setTimeout(r,80));
  const imgs=[...document.images].filter(i=>i.getBoundingClientRect().width||i.complete);
  await Promise.race([Promise.all(imgs.slice(0,40).map(async i=>{try{if(i.decode)await i.decode()}catch{}})),new Promise(r=>setTimeout(r,1200))]);
 }).catch(()=>{});
}

async function measurePage(page,width){
 return page.evaluate((width)=>{
  const num=v=>Number.parseFloat(v)||0;
  const rectOf=e=>{const r=e.getBoundingClientRect();return {x:r.x,y:r.y,width:r.width,height:r.height,right:r.right,bottom:r.bottom}};
  const styleOf=e=>{const c=getComputedStyle(e);return {
   maxWidth:c.maxWidth,width:c.width,paddingLeft:c.paddingLeft,paddingRight:c.paddingRight,paddingTop:c.paddingTop,paddingBottom:c.paddingBottom,
   marginLeft:c.marginLeft,marginRight:c.marginRight,borderRadius:c.borderRadius,borderWidth:c.borderWidth,fontSize:c.fontSize,fontWeight:c.fontWeight,
   fontFamily:c.fontFamily,lineHeight:c.lineHeight,letterSpacing:c.letterSpacing,color:c.color,background:c.backgroundColor,borderColor:c.borderColor,
   display:c.display,position:c.position
  }};
  const visible=e=>{const r=e.getBoundingClientRect();const c=getComputedStyle(e);return r.width>0&&r.height>0&&r.right>-2&&r.left<innerWidth+2&&c.visibility!=='hidden'&&c.display!=='none'};
  const rootStyle=getComputedStyle(document.documentElement);
  const root=[...rootStyle].filter(n=>n.startsWith('--theme-')||n.startsWith('--container')||n.startsWith('--gutter')||n.startsWith('--radius')||n.startsWith('--font')).reduce((a,n)=>(a[n]=rootStyle.getPropertyValue(n).trim(),a),{});
  const containerSelector='[class*="container-site"],[class*="container-wide"],[class*="container-standard"],[class*="container-reading"]';
  const containers=[...document.querySelectorAll(containerSelector)].filter(visible).map(e=>{
   const cls=typeof e.className==='string'?e.className:String(e.className);
   return {tag:e.tagName,cls,rect:rectOf(e),style:styleOf(e),inHeader:!!e.closest('header'),inFooter:!!e.closest('footer'),inMain:!!e.closest('main'),nestedReading:!!(cls.includes('container-reading')&&e.parentElement&&e.parentElement.closest(containerSelector))};
  });
  const sections=[...document.querySelectorAll('main section')].map(e=>({cls:typeof e.className==='string'?e.className:String(e.className),rect:rectOf(e),style:styleOf(e)}));
  const h1s=[...document.querySelectorAll('h1')].map(e=>({text:e.textContent.trim().slice(0,120),rect:rectOf(e),style:styleOf(e)}));
  const bodyStyle=styleOf(document.body);
  const labels=[...document.querySelectorAll('.font-label')].filter(visible).slice(0,8).map(e=>({cls:typeof e.className==='string'?e.className:'',style:styleOf(e),rect:rectOf(e)}));
  const controls=[...document.querySelectorAll('a,button')].filter(visible).map(e=>({tag:e.tagName,text:(e.textContent||'').trim().replace(/\s+/g,' ').slice(0,80),cls:typeof e.className==='string'?e.className:'',rect:rectOf(e),style:styleOf(e),href:e.getAttribute('href')||'',aria:e.getAttribute('aria-label')||''}));
  const inputs=[...document.querySelectorAll('input,textarea,select')].filter(visible).map(e=>({tag:e.tagName,type:e.getAttribute('type')||'',rect:rectOf(e),style:styleOf(e)}));
  const bordered=[...document.querySelectorAll('main *')].filter(e=>visible(e)).map(e=>({tag:e.tagName,cls:typeof e.className==='string'?e.className:'',rect:rectOf(e),style:styleOf(e)})).filter(x=>x.rect.width>80&&x.rect.height>50&&num(x.style.borderWidth)>0).slice(0,100);
  const icons=[...document.querySelectorAll('svg')].filter(visible).map(e=>{const inArtwork=!!(e.closest('[data-illustration]')||e.closest('.service-illustration')||e.closest('[data-artwork]')||e.closest('canvas'));const control=e.closest('button,a');return {rect:rectOf(e),inArtwork,inControl:!!control,hidden:e.getAttribute('aria-hidden')}}).slice(0,150);
  const artwork=[...document.querySelectorAll('canvas,svg[data-illustration],.service-illustration svg,[data-artwork] svg')].filter(visible).map(e=>({tag:e.tagName,rect:rectOf(e)}));
  const images=[...document.images].map(i=>({src:i.currentSrc||i.src,lazy:i.loading==='lazy',complete:i.complete,naturalWidth:i.naturalWidth,visible:visible(i)}));
  return {viewport:{width:innerWidth,height:innerHeight},overflow:document.documentElement.scrollWidth-document.documentElement.clientWidth,h1Count:h1s.length,h1s,root,bodyStyle,containers,sections,labels,controls,inputs,bordered,icons,artwork,images,theme:document.documentElement.dataset.theme||document.documentElement.getAttribute('data-theme')};
 },width);
}

function analyzeMeasurement(m,key,width,theme,mandatory,advisory,missing){
 const expected=THEME_EXPECTED[theme]||{};
 if(!m||m.error){add(mandatory,'navigation-error',key,'navigation or measurement failed',m&&m.error);return}
 if(m.overflow>1)add(mandatory,'horizontal-overflow',key,'horizontal overflow exceeds 1px',m.overflow);
 if(m.h1Count!==1)add(mandatory,'h1-count',key,'exactly one H1 is required',m.h1Count);
 const broken=m.images.filter(i=>!i.lazy&&i.visible&&(!i.complete||i.naturalWidth===0));
 if(broken.length)add(mandatory,'broken-images',key,'non-lazy visible images failed to load',broken.slice(0,4).map(x=>x.src));
 if(!m.containers.some(c=>c.inHeader))add(missing,'missing-header-container',key,'no measurable container was found inside the header',null);
 if(!m.containers.some(c=>c.inFooter))add(missing,'missing-footer-container',key,'no measurable container was found inside the footer',null);
 if(!m.containers.some(c=>c.inMain))add(missing,'missing-main-container',key,'no measurable container was found inside main content',null);
 const gutter=expectedGutter(width),siteWidth=Math.min(1760,width);
 for(const c of m.containers){
  const reading=c.cls.includes('container-reading');
  const expectedMax=reading?720:1760;
  const actualMax=px(c.style.maxWidth);
  if(actualMax!==expectedMax)add(mandatory,'container-max-width',key,'container max-width does not match the documented shared grid',{classes:c.cls.slice(0,160),actual:c.style.maxWidth,expected:`${expectedMax}px`});
  const expectedPad=c.nestedReading?0:gutter;
  if(!near(px(c.style.paddingLeft),expectedPad,0.6)||!near(px(c.style.paddingRight),expectedPad,0.6))add(mandatory,'container-gutter',key,'container horizontal gutter does not match the responsive token',{classes:c.cls.slice(0,160),left:c.style.paddingLeft,right:c.style.paddingRight,expected:`${expectedPad}px`,width});
  const expectedWidth=reading?Math.min(720,width-2*gutter):siteWidth;
  if(!reading&&!near(c.rect.width,expectedWidth,1.5))add(mandatory,'section-width',key,'section container width does not match viewport/shared-grid contract',{classes:c.cls.slice(0,160),actual:c.rect.width,expected:expectedWidth,width});
  const expectedX=(width-c.rect.width)/2;
  if(Math.abs(c.rect.x-expectedX)>1.5)add(mandatory,'container-centering',key,'container is not centered on the shared grid',{classes:c.cls.slice(0,160),x:c.rect.x,expectedX,width:c.rect.width});
 }
 for(const section of m.sections){
  let kind=null,multiplier=1;
  if(section.cls.includes('section-page-intro')){kind='showcase';multiplier=.72}
  else for(const candidate of ['showcase','standard','compact','cta','strip'])if(section.cls.includes(`section-${candidate}`))kind=candidate;
  if(kind){
   const expectedPadding=expectedSpace(kind,width)*multiplier;
   const top=px(section.style.paddingTop),bottom=px(section.style.paddingBottom);
   if(!near(top,expectedPadding,0.6)||!near(bottom,expectedPadding,0.6))add(mandatory,'section-spacing-category',key,'section spacing does not match its documented spacing category',{classes:section.cls.slice(0,160),category:kind,top,bottom,expected:expectedPadding,width});
  }
 }
 const headerC=m.containers.find(c=>c.inHeader),footerC=m.containers.find(c=>c.inFooter);
 if(headerC&&footerC&&Math.abs(headerC.rect.x-footerC.rect.x)>1.5)add(advisory,'header-footer-alignment',key,'header and footer content containers start at different positions',{headerX:headerC.rect.x,footerX:footerC.rect.x});
 const tokenChecks={background:'--theme-background',text:'--theme-text',accent:'--theme-accent',button:'--theme-button-background',border:'--theme-border'};
 for(const [name,varName] of Object.entries(tokenChecks)){
  if(expected[name]&&m.root[varName]&&normHex(m.root[varName])!==normHex(expected[name]))add(mandatory,'theme-token',key,`theme token ${varName} does not match the documented ${theme} value`,{actual:m.root[varName],expected:expected[name]});
 }
 if(expected.background&&hexRgb(expected.background)!==m.bodyStyle.background)add(mandatory,'theme-background-computed',key,'computed body background does not match the documented theme color',{actual:m.bodyStyle.background,expected:hexRgb(expected.background)});
 if(expected.text&&hexRgb(expected.text)!==m.bodyStyle.color)add(mandatory,'theme-text-computed',key,'computed body text color does not match the documented theme color',{actual:m.bodyStyle.color,expected:hexRgb(expected.text)});
 if(!/Inter Variable|Inter/.test(m.bodyStyle.fontFamily))add(mandatory,'typography-font-family',key,'body font family is not Inter',m.bodyStyle.fontFamily);
 if(!near(px(m.bodyStyle.fontSize),16,0.1))add(mandatory,'typography-body-size',key,'body font size is not 16px',m.bodyStyle.fontSize);
 if(!near(px(m.bodyStyle.lineHeight),24.8,0.4))add(advisory,'typography-body-line-height',key,'body line height deviates from 1.55',m.bodyStyle.lineHeight);
 const h1=m.h1s[0];
 if(h1){
  if(!/Inter Variable|Inter/.test(h1.style.fontFamily))add(mandatory,'typography-h1-family',key,'H1 font family is not Inter',h1.style.fontFamily);
  if(String(h1.style.fontWeight)!=='800')add(mandatory,'typography-h1-weight',key,'H1 font weight is not 800',h1.style.fontWeight);
  const eh=expectedH1(width);if(!near(px(h1.style.fontSize),eh,0.5))add(mandatory,'typography-h1-size',key,'H1 size does not follow the documented clamp',{actual:h1.style.fontSize,expected:`${eh}px`,width});
  if(!near(px(h1.style.letterSpacing),-0.03*px(h1.style.fontSize),0.15))add(advisory,'typography-h1-tracking',key,'H1 tracking deviates from -0.03em',{actual:h1.style.letterSpacing,fontSize:h1.style.fontSize});
 }else add(missing,'missing-h1-measurement',key,'H1 measurement data is missing',null);
 for(const label of m.labels){
  if(!/Geist Mono/.test(label.style.fontFamily))add(advisory,'typography-label-family',key,'font-label does not use Geist Mono',label.style.fontFamily);
  if(px(label.style.fontSize)<11.9)add(advisory,'typography-label-size',key,'font-label is below the documented 12px minimum',label.style.fontSize);
 }
 const primary=m.controls.filter(c=>classifyButton({background:c.style.background})==='primary');
 if(!primary.length)add(missing,'missing-primary-button',key,'no visible primary button measurement was found',null);
 for(const c of m.controls){
  if(px(c.style.borderRadius)!==0)add(mandatory,'button-radius',key,'interactive control radius is not 0px',{text:c.text||c.aria,classes:c.cls.slice(0,140),actual:c.style.borderRadius});
  const bw=Math.max(...c.style.borderWidth.split(' ').map(px));
  if(bw>1.1)add(mandatory,'border-thickness',key,'interactive control border exceeds the 1px hairline contract',{text:c.text||c.aria,actual:c.style.borderWidth});
  const family=classifyButton({background:c.style.background});
  if(family==='primary'&&(c.rect.height<35.5||c.rect.height>96.5))add(advisory,'button-height-variant',key,'primary button height is far outside the accepted control range; verify whether text wrapping is intentional',{text:c.text,height:c.rect.height});
  if(family==='primary'&&expected.button&&hexRgb(expected.button)!==c.style.background)add(mandatory,'button-color-token',key,'primary button background does not use the documented token',{text:c.text,actual:c.style.background,expected:hexRgb(expected.button)});
 }
 for(const input of m.inputs){
  if(px(input.style.borderRadius)!==0)add(mandatory,'form-field-radius',key,'form field radius is not 0px',{tag:input.tag,type:input.type,actual:input.style.borderRadius});
  const bw=Math.max(...input.style.borderWidth.split(' ').map(px));if(bw>1.1)add(mandatory,'form-field-border',key,'form field border exceeds 1px',input.style.borderWidth);
 }
 for(const card of m.bordered){
  if(px(card.style.borderRadius)!==0)add(mandatory,'card-radius',key,'card or bordered panel radius is not 0px',{tag:card.tag,classes:card.cls.slice(0,140),actual:card.style.borderRadius});
  const bw=Math.max(...card.style.borderWidth.split(' ').map(px));if(bw>1.1)add(mandatory,'card-border-thickness',key,'card or bordered panel border exceeds 1px',{tag:card.tag,classes:card.cls.slice(0,140),actual:card.style.borderWidth});
 }
 for(const icon of m.icons){
  if(!icon.inArtwork&&icon.inControl&&(icon.rect.width>32||icon.rect.height>32))add(advisory,'icon-size',key,'UI icon is larger than the expected control-icon range',{width:icon.rect.width,height:icon.rect.height});
 }
 for(const art of m.artwork){
  if(art.rect.x<-2||art.rect.right>width+2)add(advisory,'artwork-boundary',key,'artwork extends beyond the viewport boundary; verify intentional full-bleed behavior',art.rect);
 }
}
function compareAcrossPages(measurements,advisory){
 const groups={};
 for(const [key,m] of Object.entries(measurements)){
  if(!m||m.error)continue;const parts=key.split('|');const width=parts[parts.length-2],theme=parts[parts.length-1];
  for(const c of m.controls){
   if(classifyButton({background:c.style.background})!=='primary')continue;
   const g=`primary|${width}|${theme}`;groups[g]=groups[g]||new Set();groups[g].add(`${c.style.borderRadius}|${c.style.background}|${c.style.borderWidth}`);
  }
  const hc=m.containers.find(c=>c.inHeader),fc=m.containers.find(c=>c.inFooter);
  if(hc){const g=`header-container|${width}|${theme}`;groups[g]=groups[g]||new Set();groups[g].add(`${hc.style.maxWidth}|${hc.style.paddingLeft}|${hc.style.paddingRight}`)}
  if(fc){const g=`footer-container|${width}|${theme}`;groups[g]=groups[g]||new Set();groups[g].add(`${fc.style.maxWidth}|${fc.style.paddingLeft}|${fc.style.paddingRight}`)}
  for(const input of m.inputs.slice(0,8)){const g=`form-fields|${width}|${theme}`;groups[g]=groups[g]||new Set();groups[g].add(`${input.style.borderRadius}|${input.style.borderWidth}|${input.style.background}`)}
 }
 for(const [g,values] of Object.entries(groups))if(values.size>1)add(advisory,'component-family-inconsistency',g,'equivalent component family measurements render with multiple style signatures',[...values].slice(0,8));
}

(async()=>{
 fs.mkdirSync(OUT,{recursive:true});fs.mkdirSync(path.join(OUT,'screenshots'),{recursive:true});
 const mandatory=[],advisory=[],missing=[],measurements={},inventory=[];
 if(parseError)add(mandatory,'route-inventory-parse','inventory','VISUAL_ROUTES is not valid JSON',null);
 if(!routes.length)add(mandatory,'route-inventory-empty','inventory','no routes were configured for the visual audit',null);
 if(!widths.length)add(mandatory,'width-inventory-empty','inventory','no widths were configured for the visual audit',null);
 if(!themes.length)add(mandatory,'theme-inventory-empty','inventory','no themes were configured for the visual audit',null);
 if(!customRoutes){
  const valid=routes.filter(r=>r.status===200).length,notFound=routes.filter(r=>r.status===404).length;
  if(routes.length!==19||valid!==18||notFound!==1)add(mandatory,'route-inventory-invalid','inventory','default visual audit must contain exactly 18 valid routes and one 404 test',{routes:routes.length,valid,notFound});
 }
 const browser=await chromium.launch({headless:true});
 for(const theme of themes)for(const width of widths){
  const context=await browser.newContext({viewport:{width,height:950}});
  const page=await context.newPage();await page.addInitScript(t=>localStorage.setItem('agence25-theme',t),theme);
  for(const spec of routes){
   const key=`${spec.route}|${width}|${theme}`;
   try{
    const resp=await page.goto(url(spec.route),{waitUntil:'domcontentloaded',timeout:20000});
    const status=resp?resp.status():0;
    inventory.push({route:spec.route,expectedStatus:spec.status,status});
    if(status!==spec.status)add(mandatory,'route-status',key,'route returned an unexpected HTTP status',{actual:status,expected:spec.status});
    await page.waitForSelector('h1',{timeout:8000}).catch(()=>{});
    await preparePage(page);
    const m=await measurePage(page,width);m.status=status;measurements[key]=m;
    analyzeMeasurement(m,key,width,theme,mandatory,advisory,missing);
    const representative=width===1440||(width===390&&['/','/contact/','/services/'].includes(spec.route))||(width===768&&['/','/contact/'].includes(spec.route));
    if(representative)await page.screenshot({path:path.join(OUT,'screenshots',`${esc(spec.route)}-${width}-${theme}.jpg`),type:'jpeg',quality:80,fullPage:true});
    if(mandatory.some(x=>x.key===key)){
     const base=`defect-${esc(spec.route)}-${width}-${theme}`;
     await page.screenshot({path:path.join(OUT,'screenshots',`${base}-full.jpg`),type:'jpeg',quality:82,fullPage:true}).catch(()=>{});
     const section=page.locator('main section').first();
     if(await section.count())await section.screenshot({path:path.join(OUT,'screenshots',`${base}-section.jpg`),type:'jpeg',quality:82}).catch(()=>{});
    }
   }catch(e){
    inventory.push({route:spec.route,expectedStatus:spec.status,status:0,error:e.message.slice(0,160)});
    measurements[key]={error:e.message};add(mandatory,'navigation-error',key,'navigation or measurement failed',e.message.slice(0,240));
   }
  }
  await context.close();
 }

 const targeted={home:[],services:[]};
 if(process.env.VISUAL_TARGETED!=='0'){
  const desktopViewportCases=[
   [1024,768],[1280,720],[1366,768],[1440,900],[1536,864],[1600,900],[1920,900],[1920,1080],[2560,1440],[3440,1440]
  ];
  for(const theme of themes)for(const [width,height] of desktopViewportCases){
   const key=`/|targeted-home|${width}x${height}|${theme}`;
   const context=await browser.newContext({viewport:{width,height}});
   const page=await context.newPage();
   await page.addInitScript(t=>localStorage.setItem('agence25-theme',t),theme);
   try{
    await page.goto(url('/'),{waitUntil:'networkidle',timeout:20000});
    await page.waitForTimeout(650);
    const probe=await measureHomepageViewport(page);
    const issues=validateHomepageViewport(probe,{desktop:true,expectInteractive:true,expectSculpture:true,label:key});
    for(const issue of issues)add(mandatory,`targeted-${issue.key}`,key,issue.message,issue.details);
    targeted.home.push({width,height,theme,probe,issues});
    if(theme==='dark'&&((width===1280&&height===720)||(width===1440&&height===900)))await page.screenshot({path:path.join(OUT,'screenshots',`targeted-home-${width}x${height}-${theme}.jpg`),type:'jpeg',quality:84,fullPage:false});
   }catch(e){
    add(mandatory,'targeted-navigation-error',key,'targeted homepage viewport measurement failed',e.message.slice(0,240));
   }
   await context.close();
  }

  for(const theme of themes)for(const width of [1024,1440]){
   const key=`/services/|targeted-services|${width}|${theme}`;
   const context=await browser.newContext({viewport:{width,height:900}});
   const page=await context.newPage();
   await page.addInitScript(t=>localStorage.setItem('agence25-theme',t),theme);
   try{
    await page.goto(url('/services/'),{waitUntil:'networkidle',timeout:20000});
    await page.waitForTimeout(250);
    const probe=await measureServicesOverview(page);
    const issues=validateServicesOverview(probe,{desktop:true,label:key});
    for(const issue of issues)add(mandatory,`targeted-${issue.key}`,key,issue.message,issue.details);
    targeted.services.push({width,theme,probe,issues});
   }catch(e){
    add(mandatory,'targeted-services-navigation-error',key,'targeted Services overview measurement failed',e.message.slice(0,240));
   }
   await context.close();
  }
 }

 compareAcrossPages(measurements,advisory);
 for(const item of missing)add(mandatory,'missing-test-data',item.key,item.message,{originalType:item.type});
 const report={generatedAt:new Date().toISOString(),base:BASE,routeCount:routes.length,widths,themes,combinations:Object.keys(measurements).length,inventory,routes:measurements,targeted,mandatoryFailures:mandatory,advisoryFindings:advisory,issueCount:mandatory.length+advisory.length,pass:mandatory.length===0};
 fs.writeFileSync(path.join(OUT,'visual-audit.json'),JSON.stringify(report,null,2));
 console.log(JSON.stringify({pass:report.pass,combinations:report.combinations,mandatoryFailures:mandatory.length,advisoryFindings:advisory.length,firstMandatory:mandatory.slice(0,8),firstAdvisory:advisory.slice(0,5)},null,2));
 await browser.close();
 if(mandatory.length)process.exit(1);
})().catch(e=>{console.error(e);process.exit(1)});
