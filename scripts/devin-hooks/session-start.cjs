const {readStdin,out,context,git}=require('./lib.cjs');
readStdin();
const branch=git('branch --show-current')||'(detached/unknown)';
const dirty=git('status --short');
const lines=[`Code Guardian session: project root ${process.env.DEVIN_PROJECT_DIR||process.cwd()}, branch ${branch}.`];
lines.push(dirty?`Existing uncommitted work is present; preserve unrelated user changes. First entries: ${dirty.split('\n').slice(0,6).join(' | ')}`:'Working tree is clean.');
lines.push('Load AGENTS.md and project authority documents before substantive work. Do not modify source automatically.');
out(context('SessionStart',lines.join('\n')));
