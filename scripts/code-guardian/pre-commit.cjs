const {spawnSync,execFileSync}=require('child_process');
const fs=require('fs'),os=require('os'),path=require('path');
function git(args){const r=spawnSync('git',args,{encoding:'utf8',stdio:['ignore','pipe','pipe']});return {status:r.status,stdout:r.stdout||'',stderr:r.stderr||'',error:r.error}}
function failout(failures){if(failures.length){console.error(failures.join('\n\n'));process.exit(1)}}
const failures=[];
const stagedR=git(['diff','--cached','--name-only']);
if(stagedR.status!==0)failures.push('Unable to inspect staged files: '+(stagedR.stderr||stagedR.error||'missing git exit status'));
const staged=(stagedR.stdout||'').split('\n').filter(Boolean);
const check=git(['diff','--cached','--check']);
if(check.status!==0)failures.push('Git whitespace errors in staged content:\n'+((check.stdout||check.stderr||'missing git exit status').trim()));
for(const f of staged){
 if(/^(dist|node_modules|test-results)\//.test(f))failures.push(`Generated/local artifact should not be committed: ${f}`);
 if(!/\.(ts|tsx|js|jsx|css|json|md)$/.test(f))continue;
 let content='';
 try{content=execFileSync('git',['show',`:${f}`],{encoding:'utf8',stdio:['ignore','pipe','pipe']})}catch{continue}
 if(/^(<{7}|={7}|>{7})/m.test(content))failures.push(`Conflict marker in staged content of ${f}`);
}
if(staged.includes('package.json')!==staged.includes('bun.lock'))console.error('warning: package.json and bun.lock are not both staged; verify dependency consistency.');
if(staged.some(f=>/^src\//.test(f)||f==='index.html'||f==='vite.config.ts')){
 const tmp=fs.mkdtempSync(path.join(os.tmpdir(),'agence25-staged-'));
 let cleaned=false;const cleanup=()=>{if(!cleaned){cleaned=true;try{fs.rmSync(tmp,{recursive:true,force:true})}catch{}}};
 process.on('exit',cleanup);process.on('SIGINT',()=>{cleanup();process.exit(1)});process.on('SIGTERM',()=>{cleanup();process.exit(1)});
 const prefix=tmp.endsWith(path.sep)?tmp:tmp+path.sep;
 const co=git(['checkout-index',`--prefix=${prefix}`,'-a']);
 if(co.status!==0)failures.push('Unable to create isolated staged snapshot: '+(co.stderr||co.error||'missing git exit status'));
 else{
  try{
   const nm=path.join(process.cwd(),'node_modules');
   if(!fs.existsSync(nm))throw new Error('node_modules is not installed');
   fs.symlinkSync(nm,path.join(tmp,'node_modules'),process.platform==='win32'?'junction':'dir');
  }catch(e){failures.push('Unable to link dependencies for staged validation: '+e.message)}
  if(!failures.length){
   const lint=spawnSync('npm',['run','lint'],{cwd:tmp,stdio:'inherit',shell:process.platform==='win32'});
   if(lint.error||lint.status!==0)failures.push('TypeScript validation failed for the isolated staged snapshot'+(lint.error?`: ${lint.error.message}`:lint.status==null?' (missing exit status)':''));
  }
 }
 cleanup();
}
failout(failures);
