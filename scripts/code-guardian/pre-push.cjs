const {spawnSync,spawn}=require('child_process');
const fs=require('fs'),os=require('os'),path=require('path'),http=require('http'),net=require('net');
function result(cmd,args,opts={}){return spawnSync(cmd,args,{encoding:'utf8',stdio:['ignore','pipe','pipe'],shell:process.platform==='win32',...opts})}
function run(cmd,args,opts={}){const r=result(cmd,args,{...opts,stdio:'inherit'});if(r.error||r.status!==0)throw new Error(`${cmd} ${args.join(' ')} failed${r.error?`: ${r.error.message}`:r.status==null?' (missing exit status)':` with exit ${r.status}`}`)}
function git(args,opts={}){return result('git',args,{...opts,shell:false})}
function once(url){return new Promise(resolve=>{const req=http.get(url,res=>{res.resume();resolve(res.statusCode===200)});req.on('error',()=>resolve(false));req.setTimeout(1000,()=>{req.destroy();resolve(false)})})}
async function wait(url,ms){const end=Date.now()+ms;while(Date.now()<end){if(await once(url))return true;await new Promise(r=>setTimeout(r,150))}return false}
function freePort(){return new Promise((resolve,reject)=>{const s=net.createServer();s.once('error',reject);s.listen(0,'127.0.0.1',()=>{const p=s.address().port;s.close(()=>resolve(p))})})}
function cleanupDir(dir){try{fs.rmSync(dir,{recursive:true,force:true})}catch{}}
function linkDeps(snapshot){const nm=path.join(process.cwd(),'node_modules');if(!fs.existsSync(nm))throw new Error('node_modules is not installed');fs.symlinkSync(nm,path.join(snapshot,'node_modules'),process.platform==='win32'?'junction':'dir')}
async function validateRevision(sha){
 const tmp=fs.mkdtempSync(path.join(os.tmpdir(),'agence25-push-'));
 let server=null,cleaned=false;
 const cleanup=()=>{if(server){try{server.kill()}catch{}}if(!cleaned){cleaned=true;cleanupDir(tmp)}};
 process.once('exit',cleanup);
 try{
  run('git',['clone','-q','--no-checkout','.',tmp],{stdio:'inherit',shell:false});
  const co=git(['-C',tmp,'checkout','-q',sha]);if(co.error||co.status!==0)throw new Error(`unable to check out outgoing revision ${sha}: ${co.stderr||co.error||'missing exit status'}`);
  linkDeps(tmp);
  run('npm',['run','lint'],{cwd:tmp,stdio:'inherit'});
  run('npm',['run','build:gh-pages'],{cwd:tmp,stdio:'inherit'});
  const port=await freePort();
  server=spawn(process.execPath,['tests/v1.9.2/static-server.cjs'],{cwd:tmp,env:{...process.env,PORT:String(port)},stdio:'ignore'});
  let exited=false;server.once('exit',()=>{exited=true});
  const base=`http://localhost:${port}/Agence-25-Website-Implementation/`;
  const ready=await wait(base,10000);
  if(!ready||exited)throw new Error('isolated pre-push static server did not become ready');
  const rt=result('npm',['run','test:requests'],{cwd:tmp,stdio:'inherit'});
  if(rt.error||rt.status!==0)throw new Error(`backend request tests failed for outgoing revision ${sha}${rt.error?`: ${rt.error.message}`:rt.status==null?' (missing exit status)':''}`);
  const r=result('npm',['run','test:acceptance'],{cwd:tmp,stdio:'inherit',env:{...process.env,GATE_BASE_URL:base}});
  if(r.error||r.status!==0)throw new Error(`acceptance gate failed for outgoing revision ${sha}${r.error?`: ${r.error.message}`:r.status==null?' (missing exit status)':''}`);
  console.log(`pre-push validation passed for ${sha}`);
 }finally{cleanup()}
}
(async()=>{
 let input='';try{input=fs.readFileSync(0,'utf8')}catch{}
 const refs=input.split(/\r?\n/).map(x=>x.trim().split(/\s+/)).filter(x=>x.length>=4).map(x=>({localRef:x[0],sha:x[1],remoteRef:x[2],remoteSha:x[3]}));
 const shas=[...new Set(refs.map(x=>x.sha).filter(x=>x&&!/^0+$/.test(x)))];
 if(!shas.length){console.error('pre-push could not read a nonzero outgoing revision from Git hook stdin');process.exit(1)}
 try{for(const sha of shas)await validateRevision(sha)}catch(e){console.error(e.message||e);process.exit(1)}
})();
process.on('SIGINT',()=>process.exit(1));process.on('SIGTERM',()=>process.exit(1));
