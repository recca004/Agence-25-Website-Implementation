const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');
const root = process.env.DEVIN_PROJECT_DIR || process.cwd();
function readStdin() { let s=''; try { s=fs.readFileSync(0,'utf8'); } catch {} try { return s?JSON.parse(s):{}; } catch { return {}; } }
function out(obj) { if (obj) process.stdout.write(JSON.stringify(obj)); }
function context(event, text) { return { hookSpecificOutput: { hookEventName: event, additionalContext: text } }; }
function git(args) { try { return execSync(`git ${args}`, { cwd: root, encoding:'utf8', stdio:['ignore','pipe','ignore'] }).trim(); } catch { return ''; } }
function rel(file) { return file ? path.relative(root, path.resolve(file)).split(path.sep).join('/') : ''; }
function fileFromInput(input={}) { return input.file_path || input.path || input.notebook_path || ''; }
module.exports={root,readStdin,out,context,git,rel,fileFromInput};
