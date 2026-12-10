const fs=require('fs'),path=require('path'),crypto=require('crypto');
const {spawnSync}=require('child_process');
function walk(dir,out=[]){if(!fs.existsSync(dir))return out;for(const e of fs.readdirSync(dir,{withFileTypes:true})){const p=path.join(dir,e.name);if(e.isDirectory())walk(p,out);else out.push(p)}return out}
function norm(s){return s.replace(/\/\*[\s\S]*?\*\//g,'').replace(/\/\/.*$/gm,'').replace(/\s+/g,'').trim()}
function hash(s){return crypto.createHash('sha1').update(s).digest('hex')}
function rel(p){return p.split(path.sep).join('/')}
function lineOf(s,i){return s.slice(0,i).split(/\r?\n/).length}
function addMap(map,key,value){if(!map.has(key))map.set(key,[]);map.get(key).push(value)}
function matchingBrace(s,start){let depth=0,q='',esc=false;for(let i=start;i<s.length;i++){const c=s[i];if(q){if(esc)esc=false;else if(c==='\\')esc=true;else if(c===q)q='';continue}if(c==='"'||c==="'"||c==='`'){q=c;continue}if(c==='{')depth++;if(c==='}'&&--depth===0)return i}return -1}
function extractFunctions(s,file){
 const out=[];const re=/(?:export\s+)?(?:async\s+)?function\s+([A-Za-z_$][\w$]*)\s*\([^)]*\)\s*\{|(?:export\s+)?const\s+([A-Za-z_$][\w$]*)\s*=\s*(?:async\s*)?\([^)]*\)\s*=>\s*\{/g;let m;
 while((m=re.exec(s))){const open=s.indexOf('{',m.index);const end=matchingBrace(s,open);if(end<0)continue;const body=s.slice(open+1,end);if(body.length>=80)out.push({name:m[1]||m[2],file,line:lineOf(s,m.index),body,kind:'function'})}
 return out;
}
function extractJsxReturns(s,file){
 const out=[];const re=/return\s*\(\s*(<[A-Za-z][\s\S]*?)\s*\)\s*;?/g;let m;
 while((m=re.exec(s))){const body=m[1];if(body.length>=240)out.push({file,line:lineOf(s,m.index),body,kind:'jsx-return'})}
 return out;
}
function parseCssBlocks(s,file){
 const out=[];const re=/([^{}@][^{}]*)\{([^{}]*)\}/g;let m;
 while((m=re.exec(s))){const selector=m[1].trim().replace(/\s+/g,' ');const decls=m[2].split(';').map(x=>x.trim()).filter(Boolean).map(x=>{const i=x.indexOf(':');return i<0?null:{property:x.slice(0,i).trim(),value:x.slice(i+1).trim().replace(/\s+/g,' ')}}).filter(Boolean);if(selector&&decls.length)out.push({file,line:lineOf(s,m.index),selector,decls})}
 return out;
}
const files=walk('src').filter(f=>/\.(ts|tsx|js|jsx|css)$/.test(f));
const report={generatedAt:new Date().toISOString(),summary:{},duplicateNames:[],exactDuplicateFiles:[],repeatedFunctionBodies:[],repeatedJsxStructures:[],duplicateUtilityCandidates:[],duplicateCssDeclarations:[],unusedExportCandidates:[],repeatedStateEffectPatterns:[],cssOverrideCandidates:[],replacedImplementationCandidates:[],rawHexOutsideTokens:[],importantUses:[],largeFiles:[],dependencyUsage:{},typescriptUnused:{}};
const byBase=new Map(),byHash=new Map(),functions=[],jsx=[],cssBlocks=[],allText={};
for(const f of files){
 const s=fs.readFileSync(f,'utf8'),r=rel(f);allText[r]=s;
 addMap(byBase,path.basename(f),r);addMap(byHash,hash(s),r);
 const lines=s.split(/\r?\n/).length;if(lines>500)report.largeFiles.push({file:r,lines});
 if(/!important/.test(s))report.importantUses.push(r);
 if(r!=='src/index.css'){const hex=[...new Set([...s.matchAll(/#[0-9a-fA-F]{3,8}\b/g)].map(m=>m[0]))];if(hex.length)report.rawHexOutsideTokens.push({file:r,hex})}
 if(/\.(ts|tsx|js|jsx)$/.test(f)){functions.push(...extractFunctions(s,r));jsx.push(...extractJsxReturns(s,r))}
 if(f.endsWith('.css'))cssBlocks.push(...parseCssBlocks(s,r));
 if(/(?:^|[.\-_])(old|legacy|backup|copy|unused|deprecated|replaced)(?:[.\-_]|$)/i.test(path.basename(f)))report.replacedImplementationCandidates.push({file:r,reason:'filename suggests a replaced or legacy implementation'});
}
report.duplicateNames=[...byBase.entries()].filter(([,v])=>v.length>1).map(([name,files])=>({name,files}));
report.exactDuplicateFiles=[...byHash.values()].filter(v=>v.length>1);
const fnBody=new Map(),fnName=new Map(),jsxMap=new Map();
for(const x of functions){
 addMap(fnBody,hash(norm(x.body)),{file:x.file,line:x.line,name:x.name,chars:x.body.length});
 addMap(fnName,x.name,{file:x.file,line:x.line});
}
for(const x of jsx)addMap(jsxMap,hash(norm(x.body)),{file:x.file,line:x.line,chars:x.body.length});
report.repeatedFunctionBodies=[...fnBody.values()].filter(v=>new Set(v.map(x=>x.file)).size>1).map(v=>({confidence:'review-candidate',occurrences:v}));
report.duplicateUtilityCandidates=[...fnName.entries()].filter(([n,v])=>new Set(v.map(x=>x.file)).size>1&&!/^[A-Z]/.test(n)).map(([name,v])=>({name,confidence:'review-candidate',occurrences:v}));
report.repeatedJsxStructures=[...jsxMap.values()].filter(v=>new Set(v.map(x=>x.file)).size>1).map(v=>({confidence:'review-candidate',occurrences:v}));
const cssDecl=new Map(),cssSelectorDecl=new Map();
for(const b of cssBlocks){
 const local=new Map();
 for(const d of b.decls){
  const key=`${d.property}:${d.value}`;addMap(cssDecl,key,{file:b.file,line:b.line,selector:b.selector,property:d.property,value:d.value});
  addMap(cssSelectorDecl,`${b.selector}|${key}`,{file:b.file,line:b.line,selector:b.selector,property:d.property,value:d.value});
  if(local.has(key))report.duplicateCssDeclarations.push({type:'same-selector-repeat',confidence:'review-candidate',file:b.file,line:b.line,selector:b.selector,declaration:key,firstLine:local.get(key)});else local.set(key,b.line);
 }
}
for(const [k,v] of cssSelectorDecl){
 const fileset=new Set(v.map(x=>x.file));
 if(fileset.size>1&&!k.startsWith(':root|')&&!k.includes('*'))report.duplicateCssDeclarations.push({type:'cross-file-repeat',confidence:'review-candidate',declaration:k,occurrences:v.slice(0,12)});
}
for(const f of Object.keys(allText)){
 const s=allText[f];
 if(/!important/.test(s))report.cssOverrideCandidates.push({file:f,kind:'important',confidence:'review-candidate',count:(s.match(/!important/g)||[]).length});
 const high=[...s.matchAll(/(?:^|\n)\s*(?:html|body)?\s*[.#][^{,\n]*[.#][^{,\n]*\{/g)].length;
 if(f.endsWith('.css')&&high)report.cssOverrideCandidates.push({file:f,kind:'higher-specificity-selector',confidence:'review-candidate',count:high});
}
const exportRe=/export\s+(?:async\s+)?(?:function|const|let|class)\s+([A-Za-z_$][\w$]*)|export\s*\{([^}]+)\}/g;
const combined=Object.entries(allText).filter(([f])=>/\.(ts|tsx|js|jsx)$/.test(f)).map(([f,s])=>`\n/*${f}*/\n`+s).join('\n');
for(const [f,s] of Object.entries(allText)){
 if(!/\.(ts|tsx|js|jsx)$/.test(f))continue;let m;
 while((m=exportRe.exec(s))){
  const names=m[1]?[m[1]]:(m[2]||'').split(',').map(x=>x.trim().split(/\s+as\s+/).pop()).filter(Boolean);
  for(const name of names){
   const uses=combined.split(name).length-1;
   if(uses<=1)report.unusedExportCandidates.push({file:f,name,confidence:'review-candidate',reason:'export name is not referenced elsewhere in src'});
  }
 }
}
const stateMap=new Map();
for(const [f,s] of Object.entries(allText)){
 if(!/\.(ts|tsx)$/.test(f))continue;
 const patterns=[...s.matchAll(/(?:const\s+\[[^\]]+\]\s*=\s*useState|useEffect\s*\(|addEventListener\s*\(|removeEventListener\s*\()[^\n]*/g)].map(m=>norm(m[0]).slice(0,180));
 for(const p of patterns)if(p.length>20)addMap(stateMap,p,{file:f});
}
report.repeatedStateEffectPatterns=[...stateMap.entries()].filter(([,v])=>new Set(v.map(x=>x.file)).size>1).map(([pattern,v])=>({pattern:pattern.slice(0,160),confidence:'review-candidate',occurrences:v}));
const ts=spawnSync(process.execPath,['node_modules/typescript/bin/tsc','--noEmit','--noUnusedLocals','--noUnusedParameters'],{encoding:'utf8',shell:process.platform==='win32'});
report.typescriptUnused={status:ts.status,passed:ts.status===0,output:(ts.stdout+ts.stderr).trim().slice(0,4000),note:'TypeScript unused checks are authoritative validation; other duplicate findings are review candidates.'};
if(ts.error)report.typescriptUnused.error=String(ts.error);
const pkg=JSON.parse(fs.readFileSync('package.json','utf8'));
const allSrc=Object.values(allText).join('\n')+fs.readFileSync('vite.config.ts','utf8')+fs.readFileSync('index.html','utf8');
for(const dep of Object.keys(pkg.dependencies||{}))report.dependencyUsage[dep]=allSrc.includes(dep)?'referenced':(dep.startsWith('@types/')?'type-only-package-verify-transitive-use':'candidate-unused');
const candidateKeys=['duplicateNames','exactDuplicateFiles','repeatedFunctionBodies','repeatedJsxStructures','duplicateUtilityCandidates','duplicateCssDeclarations','unusedExportCandidates','repeatedStateEffectPatterns','cssOverrideCandidates','replacedImplementationCandidates'];
report.summary={files:files.length,candidateCounts:Object.fromEntries(candidateKeys.map(k=>[k,report[k].length])),typescriptUnusedPassed:report.typescriptUnused.passed,largeFiles:report.largeFiles.length,rawHexFiles:report.rawHexOutsideTokens.length,importantUseFiles:report.importantUses.length};
process.stdout.write(JSON.stringify(report,null,2));
