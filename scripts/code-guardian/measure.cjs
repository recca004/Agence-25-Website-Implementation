const fs=require('fs'),path=require('path');
const root=process.cwd();
function walk(dir,out=[]){if(!fs.existsSync(dir))return out;for(const e of fs.readdirSync(dir,{withFileTypes:true})){const p=path.join(dir,e.name);if(e.isDirectory())walk(p,out);else out.push(p)}return out}
const prod=walk('src').filter(f=>/\.(ts|tsx|css)$/.test(f));
const tests=walk('tests').filter(f=>/\.(cjs|js|ts)$/.test(f));
const lines=f=>fs.readFileSync(f,'utf8').split(/\r?\n/).length;
const pkg=JSON.parse(fs.readFileSync('package.json','utf8'));
const components=prod.filter(f=>f.split(path.sep).join('/').includes('/components/')&&f.endsWith('.tsx'));
const tooling=[...walk('scripts/code-guardian'),...walk('scripts/devin-hooks')].filter(f=>/\.(cjs|js)$/.test(f));
const result={generatedAt:new Date().toISOString(),productionSourceFiles:prod.length,productionSourceLines:prod.reduce((a,f)=>a+lines(f),0),cssBytes:fs.statSync('src/index.css').size,cssLines:lines('src/index.css'),componentFiles:components.length,runtimeDependencies:Object.keys(pkg.dependencies||{}).length,developmentDependencies:Object.keys(pkg.devDependencies||{}).length,testFiles:tests.length,testLines:tests.reduce((a,f)=>a+lines(f),0),guardrailFiles:tooling.length,guardrailLines:tooling.reduce((a,f)=>a+lines(f),0)};
if(fs.existsSync('dist/assets')){
 const assets=fs.readdirSync('dist/assets').filter(f=>f.endsWith('.js'));const zlib=require('zlib');
 result.bundles={jsRaw:0,jsGzip:0,chunks:assets.length,largest:[]};
 for(const f of assets){const b=fs.readFileSync(path.join('dist/assets',f));result.bundles.jsRaw+=b.length;result.bundles.jsGzip+=zlib.gzipSync(b).length;result.bundles.largest.push({file:f,raw:b.length,gzip:zlib.gzipSync(b).length})}
 result.bundles.largest.sort((a,b)=>b.raw-a.raw);result.bundles.largest=result.bundles.largest.slice(0,8);
}
process.stdout.write(JSON.stringify(result,null,2));
