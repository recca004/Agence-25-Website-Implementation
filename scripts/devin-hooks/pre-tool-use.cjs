const fs=require('fs');const path=require('path');const {root,readStdin,out,context,rel,fileFromInput,logHook}=require('./lib.cjs');
const p=readStdin();logHook('PreToolUse',p);const file=rel(fileFromInput(p.tool_input));const notes=[];
const protectedFiles=new Set(['package.json','bun.lock','.github/workflows/preview-pages.yml','PRODUCT.md','DESIGN.md','docs/PRD.md','docs/DESIGN-SYSTEM.md']);
if(protectedFiles.has(file)) notes.push(`Protected/project-authority file ${file} is being edited; verify the change is explicitly in scope.`);
if(file && !fs.existsSync(path.join(root,file))) notes.push(`New file ${file}: confirm no existing component, utility, style or test can be reused before adding it.`);
if(/^(scripts|\.github|\.devin)\//.test(file)) notes.push(`Infrastructure file ${file}: keep the change lightweight and document install/remove behavior.`);
if(file.startsWith('../')) notes.push(`Path ${file} appears outside the project root; preserve user work and confirm scope.`);
if(notes.length) out(context('PreToolUse',notes.join('\n')));
