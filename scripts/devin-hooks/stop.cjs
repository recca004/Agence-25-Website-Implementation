const {readStdin,out,context,git}=require('./lib.cjs');const p=readStdin();
if(p.stop_hook_active)process.exit(0);
const changed=git('diff --name-only HEAD').split('\n').filter(Boolean);
const source=changed.filter(f=>/^(src|index\.html|package\.json|vite\.config\.ts)/.test(f));
if(!source.length)process.exit(0);
out(context('Stop',`Source-affecting files changed (${source.slice(0,8).join(', ')}). Before final delivery, review the diff and run the smallest relevant validation; report any unrun checks or blockers. This is a reminder, not an implementation loop.`));
