const {spawnSync,execSync}=require('child_process');const fs=require('fs');const path=require('path');
const root=process.cwd();const results=[];
function run(name,script,payload,expect){const r=spawnSync('node',[script],{input:JSON.stringify(payload),encoding:'utf8',cwd:root});let pass=r.status===0;const out=r.stdout.trim();if(expect==='context')pass=pass&&out.includes('additionalContext');if(expect==='silent')pass=pass&&out==='';results.push({name,status:r.status,pass,output:out.slice(0,180)});return {r,out}}
run('SessionStart loads project/branch and preserves existing-change awareness','scripts/devin-hooks/session-start.cjs',{hook_event_name:'SessionStart',source:'startup'},'context');
run('UserPromptSubmit injects short reuse reminder','scripts/devin-hooks/user-prompt-submit.cjs',{hook_event_name:'UserPromptSubmit',prompt:'change button color'},'context');
run('PreToolUse normal existing source edit does not block','scripts/devin-hooks/pre-tool-use.cjs',{hook_event_name:'PreToolUse',tool_name:'edit',tool_input:{file_path:path.join(root,'src/App.tsx')}},'silent');
run('PreToolUse warns on unexpected new implementation file','scripts/devin-hooks/pre-tool-use.cjs',{hook_event_name:'PreToolUse',tool_name:'write',tool_input:{file_path:path.join(root,'src/components/NewDuplicateButton.tsx')}},'context');
run('PostToolUse normal existing source edit completes fast','scripts/devin-hooks/post-tool-use.cjs',{hook_event_name:'PostToolUse',tool_name:'edit',tool_input:{file_path:path.join(root,'src/App.tsx')},tool_response:{success:true}},'silent');
run('Stop read-only/no-source-change task does not block or loop','scripts/devin-hooks/stop.cjs',{hook_event_name:'Stop',stop_hook_active:false},'silent');
// Isolated deliberately failing pre-commit fixture: a staged file containing conflict markers.
const fixture=path.join(root,'test-results/v1.9.3/hook-fixture');fs.rmSync(fixture,{recursive:true,force:true});fs.mkdirSync(fixture,{recursive:true});
execSync('git init -q',{cwd:fixture});fs.mkdirSync(path.join(fixture,'scripts/code-guardian'),{recursive:true});fs.copyFileSync(path.join(root,'scripts/code-guardian/pre-commit.cjs'),path.join(fixture,'scripts/code-guardian/pre-commit.cjs'));
fs.writeFileSync(path.join(fixture,'conflict.md'),'<<<<<<< HEAD\na\n=======\nb\n>>>>>>> other\n');execSync('git add conflict.md',{cwd:fixture});
const fail=spawnSync('node',['scripts/code-guardian/pre-commit.cjs'],{cwd:fixture,encoding:'utf8'});results.push({name:'Isolated pre-commit deliberately failing conflict-marker check',status:fail.status,pass:fail.status===1&&/Conflict marker/.test(fail.stderr),output:fail.stderr.slice(0,180)});
fs.rmSync(fixture,{recursive:true,force:true});
const failed=results.filter(r=>!r.pass);fs.writeFileSync('test-results/v1.9.3/hook-test-results.json',JSON.stringify({generatedAt:new Date().toISOString(),results},null,2));
console.log(JSON.stringify({total:results.length,failed:failed.length,results},null,2));if(failed.length)process.exit(1);
