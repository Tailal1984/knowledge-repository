const http=require('node:http');
const fs=require('node:fs');
const path=require('node:path');
const page=fs.readFileSync(path.join(__dirname,'index.html'));
const zlib=require('node:zlib');
const compressed=zlib.gzipSync(page);
const server=http.createServer((req,res)=>{
  const url=new URL(req.url,'http://localhost');
  if(url.pathname==='/health'){res.writeHead(200,{'Content-Type':'text/plain'});return res.end('OK');}
  if(url.pathname!=='/'&&url.pathname!=='/index.html'){res.writeHead(404,{'Content-Type':'text/plain'});return res.end('Not found');}
  if(!['GET','HEAD'].includes(req.method)){res.writeHead(405);return res.end();}
  const gzip=/\bgzip\b/i.test(req.headers['accept-encoding']||'');
  res.writeHead(200,{'Content-Type':'text/html; charset=utf-8','Cache-Control':'public, max-age=300','X-Content-Type-Options':'nosniff','Vary':'Accept-Encoding',...(gzip?{'Content-Encoding':'gzip'}:{})});
  res.end(req.method==='HEAD'?undefined:gzip?compressed:page);
});
server.listen(Number(process.env.PORT)||8080,'0.0.0.0',()=>console.log('Knowledge Hub ready'));
