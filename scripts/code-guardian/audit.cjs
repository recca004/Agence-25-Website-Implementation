const fs=require('fs'),path=require('path');
function walk(dir,out=[]){if(!fs.existsSync(dir))return out;for(const e of fs.readdirSync(dir,{withFileTypes:true})){const p=path.join(dir,e.name);if(e.isDirectory())walk(p,out);else out.push(p)}return out}
const files=walk('src').filter(f=>/\.(ts|tsx|js|jsx|css)$/.test(f));const report={duplicateNames:[],exactDuplicateFiles:[],rawHexOutsideTokens:[],importantUses:[],largeFiles:[],dependencyUsage:{}};
const byBase=new Map(),byHash=new Map(),crypto=require('crypto');
for(const f of files){const s=fs.readFileSync(f,'utf8');const base=path.basename(f);if(!byBase.has(base))byBase.set(base,[]);byBase.get(base).push(f);const h=crypto.createHash('sha1').update(s).digest('hex');if(!byHash.has(h))byHash.set(h,[]);byHash.get(h).push(f);const lines=s.split(/\r?\n/).length;if(lines>500)report.largeFiles.push({file:f,lines});if(/!important/.test(s))report.importantUses.push(f);if(f.split(path.sep).join('/')!=='src/index.css'){const hex=[...new Set([...s.matchAll(/#[0-9a-fA-F]{3,8}\b/g)].map(m=>m[0]))];if(hex.length)report.rawHexOutsideTokens.push({file:f,hex})}}
report.duplicateNames=[...byBase.entries()].filter(([,v])=>v.length>1).map(([name,files])=>({name,files}));
report.exactDuplicateFiles=[...byHash.values()].filter(v=>v.length>1);
const pkg=JSON.parse(fs.readFileSync('package.json','utf8'));const allSrc=files.map(f=>fs.readFileSync(f,'utf8')).join('\n')+fs.readFileSync('vite.config.ts','utf8')+fs.readFileSync('index.html','utf8');
for(const dep of Object.keys(pkg.dependencies||{}))report.dependencyUsage[dep]=allSrc.includes(dep)?'referenced':'candidate-unused';
process.stdout.write(JSON.stringify(report,null,2));
