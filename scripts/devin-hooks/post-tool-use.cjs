const fs=require('fs');const path=require('path');const {root,readStdin,out,context,rel,fileFromInput,logHook}=require('./lib.cjs');
const p=readStdin();logHook('PostToolUse',p);if(p.tool_response&&p.tool_response.success===false)process.exit(0);
const file=rel(fileFromInput(p.tool_input));const abs=path.join(root,file);const notes=[];
if(/^src\/.*\.(ts|tsx|js|jsx|css)$/.test(file)&&fs.existsSync(abs)){
 const s=fs.readFileSync(abs,'utf8');
 const unused=[];
 for(const m of s.matchAll(/^import\s+(?:type\s+)?(?:\{([^}]+)\}|([A-Za-z_$][\w$]*))/gm)){
  const names=(m[1]?m[1].split(',').map(x=>x.trim().split(/\s+as\s+/).pop()).filter(Boolean):[m[2]]).filter(Boolean);
  for(const n of names){if(s.split(n).length-1<=1)unused.push(n)}
 }
 if(unused.length)notes.push(`${file}: possible unused import(s) to review: ${unused.slice(0,6).join(', ')}.`);
 if(/!important/.test(s))notes.push(`${file}: contains !important; verify this is not a styling override hiding a root cause.`);
 const hex=[...new Set([...s.matchAll(/#[0-9a-fA-F]{3,8}\b/g)].map(x=>x[0]))].filter(x=>!x.startsWith('#000')&&!x.startsWith('#fff'));
 if(file.endsWith('.css')&&hex.length)notes.push(`${file}: raw hex color(s) ${hex.slice(0,5).join(', ')}; verify against approved design tokens.`);
}
if(file==='package.json')notes.push('package.json changed: dependency changes require a clear requirement and lockfile verification.');
if(notes.length)out(context('PostToolUse',notes.join('\n')));
