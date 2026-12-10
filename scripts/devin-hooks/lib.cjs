const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');
const crypto = require('crypto');
const root = process.env.DEVIN_PROJECT_DIR || process.cwd();
function readStdin() { let s=''; try { s=fs.readFileSync(0,'utf8'); } catch {} try { return s?JSON.parse(s):{}; } catch { return {}; } }
function out(obj) { if (obj) process.stdout.write(JSON.stringify(obj)); }
function context(event, text) { return { hookSpecificOutput: { hookEventName: event, additionalContext: text } }; }
function git(args) { try { return execSync(`git ${args}`, { cwd: root, encoding:'utf8', stdio:['ignore','pipe','ignore'] }).trimEnd(); } catch { return ''; } }

function safeId(id) { return String(id||'local').replace(/[^A-Za-z0-9_.-]/g,'_').slice(0,80)||'local'; }
function stateDir() { const d=path.join(root,'test-results','code-guardian'); try{fs.mkdirSync(d,{recursive:true})}catch{} return d; }
function sessionFile(id) { return path.join(stateDir(),`session-${safeId(id)}.json`); }
function logHook(event,payload={}) { try{fs.mkdirSync(stateDir(),{recursive:true});fs.appendFileSync(path.join(stateDir(),'hook-invocations.jsonl'),JSON.stringify({at:new Date().toISOString(),event,tool:payload.tool_name||'',session:payload.session_id||'',prompt:payload.prompt_id||''})+'\n')}catch{} }
function fileFingerprint(file) {
 try{
  const abs=path.join(root,file);const st=fs.statSync(abs);const out={mtimeMs:st.mtimeMs,size:st.size};
  if(st.isFile()&&st.size<5*1024*1024)out.sha1=crypto.createHash('sha1').update(fs.readFileSync(abs)).digest('hex');
  return out;
 }catch{return {mtimeMs:0,size:0,sha1:''}}
}
function rel(file) { return file ? path.relative(root, path.resolve(file)).split(path.sep).join('/') : ''; }
function fileFromInput(input={}) { return input.file_path || input.path || input.notebook_path || ''; }
module.exports={root,readStdin,out,context,git,rel,fileFromInput,safeId,stateDir,sessionFile,logHook,fileFingerprint};
