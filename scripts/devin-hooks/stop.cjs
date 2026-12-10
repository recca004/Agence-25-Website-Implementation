const fs=require('fs'),path=require('path');
const {root,readStdin,out,context,git,sessionFile,logHook,fileFingerprint}=require('./lib.cjs');
const p=readStdin();logHook('Stop',p);
if(p.stop_hook_active)process.exit(0);
function parseStatus(text){return text.split('\n').filter(Boolean).map(line=>({code:line.slice(0,2),path:line.slice(3).trim(),line}))}
function isSource(f){return /^(src\/|index\.html$|package\.json$|vite\.config\.ts$)/.test(f)}
function loadBaseline(){try{return JSON.parse(fs.readFileSync(sessionFile(p.session_id),'utf8'))}catch{return null}}
function mtime(f){try{return fs.statSync(path.join(root,f)).mtimeMs/1000}catch{return 0}}
const baseline=loadBaseline();
const before=new Map((baseline?.status||[]).map(x=>[typeof x==='string'?x:x.line,x]));
function sameFingerprint(a,b){return a&&b&&a.size===b.size&&a.sha1===b.sha1}
const entries=parseStatus(git('status --short')).map(e=>({...e,fingerprint:fileFingerprint(e.path)}));
const current=entries.filter(e=>{
 const base=before.get(e.line);
 if(!base)return true;
 if(typeof base==='string')return false;
 return !sameFingerprint(base,e.fingerprint);
});
const currentSource=current.filter(e=>isSource(e.path));
const unrelatedExisting=entries.filter(e=>before.has(e.line)&&!current.includes(e));
const head=git('rev-parse HEAD');
let committedSource=[];
if(baseline?.head&&head&&baseline.head!==head)committedSource=git(`diff --name-only ${baseline.head} HEAD`).split('\n').filter(Boolean).filter(isSource);
const newSourceFiles=currentSource.filter(e=>e.code.includes('?')).map(e=>e.path);
const sourceTask=currentSource.length>0||committedSource.length>0;
if(!sourceTask)process.exit(0);
let latestChange=baseline?Date.parse(baseline.createdAt)/1000:0;
for(const e of currentSource)latestChange=Math.max(latestChange,mtime(e.path));
if(committedSource.length){const ct=Number(git('log -1 --format=%ct HEAD')||0);latestChange=Math.max(latestChange,ct)}
let validation='unexecuted',validationDetail='no acceptance-gate report was found';
const reportPath=path.join(root,'test-results/v1.9.2/acceptance-gate-report.json');
if(fs.existsSync(reportPath)){
 try{
  const report=JSON.parse(fs.readFileSync(reportPath,'utf8'));const at=fs.statSync(reportPath).mtimeMs/1000;
  if(report.pass===false){validation='failed';validationDetail='the latest acceptance-gate report is failing'}
  else if(at+1<latestChange){validation='stale';validationDetail='the passing acceptance report predates the latest source change/commit'}
  else{validation='completed';validationDetail='a passing acceptance report is newer than the latest source change/commit'}
 }catch{validation='unreadable';validationDetail='acceptance-gate report exists but could not be parsed'}
}
const lines=[];
lines.push(`Source-changing task classification: ${committedSource.length?'committed source changes detected':'uncommitted source changes detected'}.`);
if(newSourceFiles.length)lines.push(`Newly created source files: ${newSourceFiles.slice(0,8).join(', ')}. Confirm reuse was considered.`);
if(committedSource.length)lines.push(`Committed during this session: ${committedSource.slice(0,8).join(', ')}.`);
if(currentSource.length)lines.push(`Uncommitted source-affecting files: ${currentSource.map(e=>e.path).slice(0,8).join(', ')}.`);
if(unrelatedExisting.length)lines.push(`Pre-existing unrelated local changes are still present and must be preserved (${unrelatedExisting.length} entries).`);
if(!baseline)lines.push('No session baseline was found, so pre-existing and session-created changes cannot be fully separated.');
lines.push(`Validation state: ${validation} — ${validationDetail}.`);
lines.push(validation==='completed'?'Review the final diff and report any residual risks. This reminder is not a repeated implementation loop.':'Before final delivery, run the smallest relevant validation or explicitly report it as unexecuted/blocked. This is a one-time reminder, not an implementation loop.');
out(context('Stop',lines.join('\n')));
