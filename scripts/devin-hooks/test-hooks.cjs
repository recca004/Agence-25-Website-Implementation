const {spawnSync,execSync}=require('child_process');
const fs=require('fs'),os=require('os'),path=require('path'),http=require('http');
const root=process.cwd();const results=[];
function record(name,pass,details){results.push({name,pass:!!pass,details});return pass}
function run(name,script,payload,expect,cwd=root,env={}){
 const r=spawnSync(process.execPath,[script],{input:JSON.stringify(payload),encoding:'utf8',cwd,env:{...process.env,DEVIN_PROJECT_DIR:cwd,...env}});
 const out=(r.stdout||'').trim();let pass=r.status===0;
 if(expect==='context')pass=pass&&out.includes('additionalContext');if(expect==='silent')pass=pass&&out==='';
 record(name,pass,{status:r.status,output:out.slice(0,220),stderr:(r.stderr||'').slice(0,160)});return {r,out};
}
function write(p,s){fs.mkdirSync(path.dirname(p),{recursive:true});fs.writeFileSync(p,s)}
function rmrf(p){fs.rmSync(p,{recursive:true,force:true})}
function fixture(name){const d=fs.mkdtempSync(path.join(os.tmpdir(),name));return d}
function copyHooks(dest){for(const f of ['lib.cjs','session-start.cjs','stop.cjs','pre-tool-use.cjs','post-tool-use.cjs','user-prompt-submit.cjs'])fs.copyFileSync(path.join(root,'scripts/devin-hooks',f),path.join(dest,f))}
function hookScript(name){return path.join(root,'scripts/devin-hooks',name)}

// Direct lifecycle contract smoke tests in this repository.
run('SessionStart loads project/branch and writes a baseline','scripts/devin-hooks/session-start.cjs',{hook_event_name:'SessionStart',source:'startup',session_id:'contract-smoke'},'context');
run('UserPromptSubmit injects short reuse reminder','scripts/devin-hooks/user-prompt-submit.cjs',{hook_event_name:'UserPromptSubmit',prompt:'change button color',session_id:'contract-smoke'},'context');
run('PreToolUse normal existing source edit does not block','scripts/devin-hooks/pre-tool-use.cjs',{hook_event_name:'PreToolUse',tool_name:'edit',tool_input:{file_path:path.join(root,'src/App.tsx')},session_id:'contract-smoke'},'silent');
run('PreToolUse warns on unexpected new implementation file','scripts/devin-hooks/pre-tool-use.cjs',{hook_event_name:'PreToolUse',tool_name:'write',tool_input:{file_path:path.join(root,'src/components/NewDuplicateButton.tsx')},session_id:'contract-smoke'},'context');
run('PostToolUse normal existing source edit completes fast','scripts/devin-hooks/post-tool-use.cjs',{hook_event_name:'PostToolUse',tool_name:'edit',tool_input:{file_path:path.join(root,'src/App.tsx')},tool_response:{success:true},session_id:'contract-smoke'},'silent');
// Stop-hook lifecycle classification in an isolated Git fixture.
const stopFx=fixture('cg-stop-');
try{
 copyHooks(stopFx);execSync('git init -q',{cwd:stopFx});write(path.join(stopFx,'README.md'),'x\n');execSync('git add README.md',{cwd:stopFx});execSync('git -c user.name=Test -c user.email=t@example.test commit -qm init',{cwd:stopFx});
 const sid='stop-fixture';run('Stop read-only task remains silent',hookScript('stop.cjs'),{hook_event_name:'Stop',session_id:sid},'silent',stopFx);
 run('Session baseline created in isolated fixture',hookScript('session-start.cjs'),{hook_event_name:'SessionStart',session_id:sid},'context',stopFx);
 let rr=run('Stop read-only task with baseline remains silent',hookScript('stop.cjs'),{hook_event_name:'Stop',session_id:sid},'silent',stopFx);
 write(path.join(stopFx,'src/new-file.ts'),'export const x=1;\n');
 rr=run('Stop distinguishes newly created unvalidated source file',hookScript('stop.cjs'),{hook_event_name:'Stop',session_id:sid},'context',stopFx);
 record('Stop output names new source file and unexecuted validation',/Newly created source files/.test(rr.out)&&/Validation state: (unexecuted|stale|failed)/.test(rr.out),rr.out.slice(0,260));
 fs.rmSync(path.join(stopFx,'src/new-file.ts'),{force:true});
 write(path.join(stopFx,'src/existing.ts'),'export const before=1;\n');execSync('git add src/existing.ts',{cwd:stopFx});execSync('git -c user.name=Test -c user.email=t@example.test commit -qm source',{cwd:stopFx});
 rr=run('Stop distinguishes source committed during the session',hookScript('stop.cjs'),{hook_event_name:'Stop',session_id:sid},'context',stopFx);
 record('Stop output names committed source change',/Committed during this session/.test(rr.out),rr.out.slice(0,260));
 write(path.join(stopFx,'test-results/v1.9.2/acceptance-gate-report.json'),JSON.stringify({pass:true}));
 rr=run('Stop distinguishes completed validation evidence',hookScript('stop.cjs'),{hook_event_name:'Stop',session_id:sid},'context',stopFx);
 record('Stop reports completed validation',/Validation state: completed/.test(rr.out),rr.out.slice(0,260));
 const sid2='stop-preexisting-fingerprint';
 write(path.join(stopFx,'src/existing.ts'),'export const before=2;');
 run('Session baseline records pre-existing modified source fingerprint',hookScript('session-start.cjs'),{hook_event_name:'SessionStart',session_id:sid2},'context',stopFx);
 rr=run('Stop ignores pre-existing modified source left untouched',hookScript('stop.cjs'),{hook_event_name:'Stop',session_id:sid2},'silent',stopFx);
 write(path.join(stopFx,'src/existing.ts'),'export const before=3;');
 rr=run('Stop detects when a pre-existing modified source file is edited in-session',hookScript('stop.cjs'),{hook_event_name:'Stop',session_id:sid2},'context',stopFx);
 record('Stop output separates session edit from pre-existing change',/Uncommitted source-affecting files: src\/existing.ts/.test(rr.out),rr.out.slice(0,300));
}catch(e){record('Stop isolated fixture executed without harness error',false,e.message)}finally{rmrf(stopFx)}
let pcFx;
// Pre-commit staged TypeScript validation uses the index, not unrelated working-tree edits.
function makeTsPrecommitFixture(){const d=makePrecommitFixture();write(path.join(d,'package.json'),JSON.stringify({scripts:{lint:'node node_modules/typescript/bin/tsc --noEmit'}},null,2));write(path.join(d,'tsconfig.json'),JSON.stringify({compilerOptions:{strict:true,noEmit:true,module:'esnext',target:'es2020'},include:['src']},null,2));write(path.join(d,'src/index.ts'),'export const stagedValue: number = 1;\n');try{fs.symlinkSync(path.join(root,'node_modules'),path.join(d,'node_modules'),process.platform==='win32'?'junction':'dir')}catch{}return d}
pcFx=makeTsPrecommitFixture();
try{
 execSync('git add package.json tsconfig.json src/index.ts',{cwd:pcFx});write(path.join(pcFx,'src/index.ts'),'export const stagedValue: string = 1;\n');
 const r=spawnSync(process.execPath,['scripts/code-guardian/pre-commit.cjs'],{cwd:pcFx,encoding:'utf8'});
 record('Pre-commit TypeScript validation ignores unstaged source errors',r.status===0,{status:r.status,stderr:r.stderr.slice(0,220)});
}catch(e){record('Pre-commit TypeScript unstaged-isolation fixture executed',false,e.message)}finally{rmrf(pcFx)}
pcFx=makeTsPrecommitFixture();
try{
 write(path.join(pcFx,'src/index.ts'),'export const stagedValue: string = 1;\n');execSync('git add package.json tsconfig.json src/index.ts',{cwd:pcFx});write(path.join(pcFx,'src/index.ts'),'export const stagedValue: number = 1;\n');
 const r=spawnSync(process.execPath,['scripts/code-guardian/pre-commit.cjs'],{cwd:pcFx,encoding:'utf8'});
 record('Pre-commit TypeScript validation fails for errors in staged content',r.status===1&&/TypeScript validation failed/.test(r.stderr),{status:r.status,stderr:r.stderr.slice(0,260)});
}catch(e){record('Pre-commit TypeScript staged-content fixture executed',false,e.message)}finally{rmrf(pcFx)}

// Pre-commit staged-content isolation tests.
function gitFx(dir,args){return spawnSync('git',args,{cwd:dir,encoding:'utf8'})}
function makePrecommitFixture(){const d=fixture('cg-precommit-');execSync('git init -q',{cwd:d});fs.mkdirSync(path.join(d,'scripts/code-guardian'),{recursive:true});fs.copyFileSync(path.join(root,'scripts/code-guardian/pre-commit.cjs'),path.join(d,'scripts/code-guardian/pre-commit.cjs'));return d}
pcFx=makePrecommitFixture();
try{
 write(path.join(pcFx,'doc.md'),'clean staged content\n');execSync('git add doc.md',{cwd:pcFx});write(path.join(pcFx,'doc.md'),'<<<<<<< HEAD\nunstaged only\n>>>>>>> other\n');
 const r=spawnSync(process.execPath,['scripts/code-guardian/pre-commit.cjs'],{cwd:pcFx,encoding:'utf8'});
 record('Pre-commit ignores unrelated unstaged conflict-marker changes',r.status===0,{status:r.status,stderr:r.stderr.slice(0,180)});
}catch(e){record('Pre-commit unstaged-isolation fixture executed',false,e.message)}finally{rmrf(pcFx)}
pcFx=makePrecommitFixture();
try{
 write(path.join(pcFx,'doc.md'),'<<<<<<< HEAD\nstaged\n=======\nother\n>>>>>>> other\n');execSync('git add doc.md',{cwd:pcFx});write(path.join(pcFx,'doc.md'),'working tree is clean now\n');
 const r=spawnSync(process.execPath,['scripts/code-guardian/pre-commit.cjs'],{cwd:pcFx,encoding:'utf8'});
 record('Pre-commit detects conflict markers in staged content even when worktree is clean',r.status===1&&/Conflict marker/.test(r.stderr),{status:r.status,stderr:r.stderr.slice(0,220)});
}catch(e){record('Pre-commit staged-content fixture executed',false,e.message)}finally{rmrf(pcFx)}
const nostdin=spawnSync(process.execPath,[path.join(root,'scripts/code-guardian/pre-push.cjs')],{input:'',encoding:'utf8',cwd:root});
record('Pre-push fails when outgoing refs are missing from hook stdin',nostdin.status===1&&/outgoing revision/.test(nostdin.stderr),{status:nostdin.status,stderr:nostdin.stderr.slice(0,200)});
// Browser/visual audit fixtures: valid variants, deliberate defects and broken status.
function startFixtureServer(dir){
 const serverScript=path.join(dir,'server.cjs');
 write(serverScript,`const http=require('http'),fs=require('fs'),path=require('path');const root=${JSON.stringify(dir)};http.createServer((req,res)=>{const p=req.url.split('?')[0];if(p==='/broken/'){res.writeHead(500,{'content-type':'text/html'});res.end('<html data-theme="dark"><body>broken</body></html>');return}const status=p==='/missing/'?404:200;res.writeHead(status,{'content-type':'text/html'});fs.createReadStream(path.join(root,'page.html')).pipe(res)}).listen(process.env.PORT||0,'127.0.0.1',function(){console.log('port',this.address().port)});\n`);
 const child=spawnSync; // referenced only to keep this fixture dependency-free; server is spawned by helper below
 const {spawn}=require('child_process');
 const proc=spawn(process.execPath,[serverScript],{env:{...process.env,PORT:'0'},stdio:['ignore','pipe','pipe']});
 return new Promise(resolve=>{let out='';proc.stdout.on('data',d=>{out+=d;const m=out.match(/port (\d+)/);if(m)resolve({proc,port:Number(m[1])})});setTimeout(()=>resolve({proc,port:0}),3000)});
}
function visualHtml(mode){
 const bad=mode==='invalid';
 const width=bad?'1200px':'1760px',gutter=bad?'10px':'64px',radius=bad?'8px':'0px',h1size=bad?'30px':'76px',spacing=bad?'30px':'96px';
 return `<!doctype html><html data-theme="dark"><head><meta charset="utf-8"><title>fixture</title><style>
 :root{--theme-background:#050B17;--theme-surface:#0A1428;--theme-text:#FFFFFF;--theme-accent:#25A4F0;--theme-button-background:#006DAA;--theme-border:#1E2E4A}
 body{margin:0;background:#050B17;color:#FFFFFF;font-family:Inter,system-ui,sans-serif;font-size:16px;line-height:24.8px}
 h1{font-family:Inter,system-ui,sans-serif;font-weight:800;font-size:${h1size};letter-spacing:-0.03em;line-height:1.05}
 .container-site{box-sizing:border-box;width:100%;max-width:${width};margin-inline:auto;padding-inline:${gutter}}
 .section-standard{padding-block:${spacing}}.btn{box-sizing:border-box;display:inline-flex;align-items:center;height:48px;padding:0 28px;background:#006DAA;color:#FFFFFF;border:0;border-radius:${radius};font-size:14px;font-weight:600;text-decoration:none}.compact{height:44px}.card{border:1px solid #1E2E4A;border-radius:0;padding:24px;background:#0A1428}input{height:46px;border:1px solid #1E2E4A;border-radius:0;background:#050B17;color:#fff}
 </style></head><body><header><div class="container-site">header</div></header><main><div class="container-site"><section class="section-standard"><h1>Fixture heading</h1><a class="btn" href="#">Primary action</a><a class="btn compact" href="#">Compact action</a><div class="card"><input aria-label="Name"><div data-artwork><svg width="300" height="100" aria-hidden="true"><path d="M0 50 L300 50" stroke="#25A4F0"/></svg></div></div></section></div></main><footer><div class="container-site">footer</div></footer></body></html>`;
}
function runVisual(dir,port,routes,outDir){
 const env={...process.env,VISUAL_BASE_URL:`http://127.0.0.1:${port}`,VISUAL_ROUTES:JSON.stringify(routes),VISUAL_WIDTHS:'2000',VISUAL_THEMES:'dark',VISUAL_OUT:outDir,VISUAL_TARGETED:'0'};
 return spawnSync(process.execPath,[path.join(root,'scripts/code-guardian/visual-audit.cjs')],{cwd:root,env,encoding:'utf8'});
}
// Static audit duplicate and unused-import fixture.
const auditFx=fixture('cg-audit-');
try{
 fs.mkdirSync(path.join(auditFx,'src'),{recursive:true});
 write(path.join(auditFx,'src/a.ts'),'export function alpha(values:number[]){let total=0;for(const value of values){total+=value*2}return total+values.length}\n');
 write(path.join(auditFx,'src/b.ts'),'export function beta(values:number[]){let total=0;for(const value of values){total+=value*2}return total+values.length}\n');
 write(path.join(auditFx,'src/unused.ts'),'import {alpha} from "./a";\nimport {beta} from "./b";\nexport const localValue=1;\n');
 write(path.join(auditFx,'package.json'),JSON.stringify({name:'fixture',private:true,dependencies:{}},null,2));
 write(path.join(auditFx,'vite.config.ts'),'export default {}\n');write(path.join(auditFx,'index.html'),'<html></html>\n');
 write(path.join(auditFx,'tsconfig.json'),JSON.stringify({compilerOptions:{strict:true,noEmit:true,module:'esnext',moduleResolution:'bundler',target:'es2020'},include:['src']},null,2));
 try{fs.symlinkSync(path.join(root,'node_modules'),path.join(auditFx,'node_modules'),process.platform==='win32'?'junction':'dir')}catch{}
 const r=spawnSync(process.execPath,[path.join(root,'scripts/code-guardian/audit.cjs')],{cwd:auditFx,encoding:'utf8'});
 const audit=JSON.parse(r.stdout||'{}');
 record('Static audit detects repeated function body as duplicate implementation candidate',r.status===0&&(audit.repeatedFunctionBodies||[]).length>0,{status:r.status,repeats:(audit.repeatedFunctionBodies||[]).length});
 record('Static audit TypeScript check detects unused imports',audit.typescriptUnused&&audit.typescriptUnused.passed===false&&/TS6133|unused/i.test(audit.typescriptUnused.output||''),{status:audit.typescriptUnused&&audit.typescriptUnused.status,output:(audit.typescriptUnused&&audit.typescriptUnused.output||'').slice(0,220)});
}catch(e){record('Static audit fixture executed without harness error',false,e.message)}finally{rmrf(auditFx)}
async function visualFixtureTests(){
 const fx=fixture('cg-visual-');
 let server=null;
 try{
  write(path.join(fx,'page.html'),visualHtml('valid'));
  server=await startFixtureServer(fx);
  if(!server.port)throw new Error('fixture server did not start');
  const routes=[{route:'/',status:200},{route:'/missing/',status:404}];
  let outDir=path.join(fx,'valid-out');let r=runVisual(fx,server.port,routes,outDir);
  record('Visual audit accepts valid component variants and approved artwork exceptions',r.status===0,{status:r.status,output:(r.stdout+r.stderr).slice(0,240)});
  write(path.join(fx,'page.html'),visualHtml('invalid'));
  outDir=path.join(fx,'invalid-out');r=runVisual(fx,server.port,routes,outDir);
  let report=JSON.parse(fs.readFileSync(path.join(outDir,'visual-audit.json'),'utf8'));
  const types=new Set((report.mandatoryFailures||[]).map(x=>x.type));
  record('Visual audit returns nonzero for incorrect section width',r.status===1&&types.has('section-width'),{status:r.status,types:[...types]});
  record('Visual audit detects incorrect header/container gutter',types.has('container-gutter'),{types:[...types]});
  record('Visual audit detects incorrect button radius',types.has('button-radius'),{types:[...types]});
  record('Visual audit detects incorrect typography value',types.has('typography-h1-size')||types.has('typography-body-size'),{types:[...types]});
  record('Visual audit detects incorrect section-spacing category',types.has('section-spacing-category'),{types:[...types]});
  write(path.join(fx,'page.html'),visualHtml('valid'));
  const brokenRoutes=[{route:'/',status:200},{route:'/broken/',status:200},{route:'/missing/',status:404}];
  outDir=path.join(fx,'broken-out');r=runVisual(fx,server.port,brokenRoutes,outDir);
  report=JSON.parse(fs.readFileSync(path.join(outDir,'visual-audit.json'),'utf8'));
  record('Visual audit detects broken route status and returns nonzero',r.status===1&&(report.mandatoryFailures||[]).some(x=>x.type==='route-status'),{status:r.status});
  write(path.join(fx,'page.html'),'<html data-theme="dark"><body>empty</body></html>');
  outDir=path.join(fx,'missing-out');r=runVisual(fx,server.port,routes,outDir);
  report=JSON.parse(fs.readFileSync(path.join(outDir,'visual-audit.json'),'utf8'));
  record('Visual audit distinguishes missing measurement data from passing checks',r.status===1&&(report.mandatoryFailures||[]).some(x=>x.type==='missing-test-data'),{status:r.status});
 }catch(e){record('Visual fixture tests executed without harness error',false,e.message)}
 finally{if(server&&server.proc)server.proc.kill();rmrf(fx)}
}
// Targeted viewport-probe validators are pure enough to test without another browser matrix.
const viewportProbes=require('../code-guardian/viewport-probes.cjs');
function validHomeProbe(){
 const card=(x,y)=>({x,y,width:170,height:110,right:x+170,bottom:y+110});
 return {
  viewport:{width:1440,height:900},overflow:0,
  header:{height:72},hero:{height:900,top:0},heroStyle:{paddingTop:72,maxHeight:'none',overflowY:'visible'},grid:{bottom:792},strip:{top:792,bottom:899,height:107},work:{top:900},layer:{bottom:792},
  h1:{height:266,width:640,lineHeight:66.5,lines:4},buttons:[{rect:{width:120,height:44,top:500,bottom:544}},{rect:{width:120,height:44,top:500,bottom:544}}],
  stage:{x:736,width:640,right:1376},cards:[card(1198,234),card(1185,405),card(1158,324),card(1146,481)],
  isDesktopInteractive:true,movingCardCount:4,
  sculpture:{framing:{framingScale:0.878,centerNdcX:0.3,radiusX:0.515},rotationBounds:{maxAbsY:1.024},rendered:{withinCanvas:true}}
 };
}
{
 const validIssues=viewportProbes.validateHomepageViewport(validHomeProbe(),{desktop:true,expectInteractive:true,expectSculpture:true,label:'fixture-valid'});
 record('Viewport probe accepts a valid desktop hero measurement',validIssues.length===0,validIssues);
 const badFit=validHomeProbe();badFit.hero.height=1000;badFit.strip.bottom=999;
 const fitTypes=new Set(viewportProbes.validateHomepageViewport(badFit,{desktop:true,expectInteractive:true,expectSculpture:true,label:'fixture-bad-fit'}).map(x=>x.key));
 record('Viewport probe detects incorrect hero viewport fit and strip visibility',fitTypes.has('hero-viewport-fit')&&fitTypes.has('strip-initially-visible'),[...fitTypes]);
 const badOffset=validHomeProbe();badOffset.heroStyle.paddingTop=0;
 const offsetTypes=new Set(viewportProbes.validateHomepageViewport(badOffset,{desktop:true,expectInteractive:true,expectSculpture:true,label:'fixture-bad-offset'}).map(x=>x.key));
 record('Viewport probe detects incorrect fixed-header offset',offsetTypes.has('header-offset'),[...offsetTypes]);
 const badSculpture=validHomeProbe();badSculpture.sculpture.rotationBounds.maxAbsY=1.3;badSculpture.sculpture.rendered.withinCanvas=false;
 const sculptureTypes=new Set(viewportProbes.validateHomepageViewport(badSculpture,{desktop:true,expectInteractive:true,expectSculpture:true,label:'fixture-bad-sculpture'}).map(x=>x.key));
 record('Viewport probe detects sculpture rotation and renderer clipping',sculptureTypes.has('sculpture-rotation-clipping')&&sculptureTypes.has('sculpture-current-clipping'),[...sculptureTypes]);
 const validServices={overflow:0,artworkVisible:true,artwork:{width:514,height:321},oldPanels:false,oldImages:0,togetherPresent:true,togetherTcmImages:1,connectedServiceCount:1};
 const serviceIssues=viewportProbes.validateServicesOverview(validServices,{desktop:true,label:'fixture-services-valid'});
 record('Services probe accepts the connected-services overview composition',serviceIssues.length===0,serviceIssues);
 const oldServices={...validServices,oldPanels:true,oldImages:1,togetherTcmImages:0};
 const serviceTypes=new Set(viewportProbes.validateServicesOverview(oldServices,{desktop:true,label:'fixture-services-old'}).map(x=>x.key));
 record('Services probe detects obsolete intro artwork and missing connected case example',serviceTypes.has('old-info-panels-present')&&serviceTypes.has('old-project-preview-present')&&serviceTypes.has('connected-case-missing'),[...serviceTypes]);
}

(async()=>{
 await visualFixtureTests();
 const failed=results.filter(r=>!r.pass);
 const outDir=path.join(root,'test-results/v1.9.3');fs.mkdirSync(outDir,{recursive:true});
 fs.writeFileSync(path.join(outDir,'hook-test-results.json'),JSON.stringify({generatedAt:new Date().toISOString(),total:results.length,failed:failed.length,results},null,2));
 console.log(JSON.stringify({total:results.length,failed:failed.length,results},null,2));
 if(failed.length)process.exit(1);
})().catch(e=>{console.error(e);process.exit(1)});
