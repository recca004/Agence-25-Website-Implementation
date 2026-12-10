const http=require('http');
const fs=require('fs');
const path=require('path');
const port=Number(process.env.PORT||3000);
const base=process.env.STATIC_BASE||'/Agence-25-Website-Implementation/';
const root=path.resolve(process.env.STATIC_ROOT||'dist');
const types={'.html':'text/html; charset=utf-8','.js':'text/javascript','.css':'text/css','.svg':'image/svg+xml','.png':'image/png','.webp':'image/webp','.woff2':'font/woff2','.json':'application/json'};
function send(res,file,status=200){
 const ext=path.extname(file);
 res.writeHead(status,{'Content-Type':types[ext]||'application/octet-stream'});
 fs.createReadStream(file).pipe(res);
}
http.createServer((req,res)=>{
 const url=new URL(req.url,'http://localhost');
 let p=decodeURIComponent(url.pathname);
 if(p.startsWith(base)) p=p.slice(base.length-1);
 if(!p.startsWith('/'))p='/'+p;
 if(p==='/')return send(res,path.join(root,'index.html'));
 const clean=p.replace(/^\/+/,'').replace(/\.\./g,'');
 const direct=path.join(root,clean);
 if(fs.existsSync(direct)&&fs.statSync(direct).isFile())return send(res,direct);
 const asIndex=path.join(root,clean,'index.html');
 if(fs.existsSync(asIndex))return send(res,asIndex);
 const notFound=path.join(root,'404.html');
 if(fs.existsSync(notFound))return send(res,notFound,404);
 res.writeHead(404);res.end('not found');
}).listen(port,()=>console.log(`static server ${port} base ${base}`));
