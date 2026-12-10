const {execSync}=require('child_process');
const fs=require('fs');
function git(args){return execSync(`git ${args}`,{encoding:'utf8',stdio:['ignore','pipe','pipe']}).trim()}
let failures=[];
try{
 const diff=git('diff --cached --check'); if(diff) failures.push('Git whitespace errors:\n'+diff);
}catch(e){failures.push('Git whitespace errors:\n'+(e.stdout||e.message))}
const staged=git('diff --cached --name-only').split('\n').filter(Boolean);
for(const f of staged){
 if(/^(dist|node_modules|test-results)\//.test(f)) failures.push(`Generated/local artifact should not be committed: ${f}`);
 if(fs.existsSync(f)&&/\.(ts|tsx|js|jsx|css|json|md)$/.test(f)){
  const s=fs.readFileSync(f,'utf8');
  if(/^(<{7}|={7}|>{7})/m.test(s)) failures.push(`Conflict marker in ${f}`);
 }
}
if(staged.includes('package.json')!==staged.includes('bun.lock')) console.error('warning: package.json and bun.lock are not both staged; verify dependency consistency.');
if(staged.some(f=>/^src\//.test(f)||f==='index.html'||f==='vite.config.ts')){
 try{execSync('npm run lint',{stdio:'inherit',shell:process.platform==='win32'})}catch{failures.push('TypeScript validation failed')}
}
if(failures.length){console.error(failures.join('\n\n'));process.exit(1)}
