const fs=require('fs');
const {readStdin,out,context,git,sessionFile,logHook,fileFingerprint}=require('./lib.cjs');
const p=readStdin();logHook('SessionStart',p);
const branch=git('branch --show-current')||'(detached/unknown)';
const dirty=git('status --short');
const head=git('rev-parse HEAD');
const status=dirty.split(String.fromCharCode(10)).filter(Boolean).map(line=>{const file=line.slice(3).trim();return {line,path:file,...fileFingerprint(file)}});
const baseline={createdAt:new Date().toISOString(),sessionId:p.session_id||'local',branch,head,status};
try{fs.writeFileSync(sessionFile(p.session_id),JSON.stringify(baseline,null,2))}catch{}
const lines=[`Code Guardian session: project root ${process.env.DEVIN_PROJECT_DIR||process.cwd()}, branch ${branch}.`];
lines.push(dirty?`Existing uncommitted work is present; preserve unrelated user changes. First entries: ${dirty.split('\n').slice(0,6).join(' | ')}`:'Working tree is clean.');
lines.push('Load AGENTS.md and project authority documents before substantive work. Do not modify source automatically.');
out(context('SessionStart',lines.join('\n')));
