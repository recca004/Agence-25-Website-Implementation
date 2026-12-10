const {readStdin,out,context,logHook}=require('./lib.cjs');
const p=readStdin();logHook('UserPromptSubmit',p);
out(context('UserPromptSubmit','Inspect existing code before creating new code. Reuse, repair or simplify existing implementations when possible. Preserve working functionality and remain within the requested scope.'));
