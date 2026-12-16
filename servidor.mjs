// Servidor local para ver o site: node servidor.mjs  (ou: npm run dev) e abra http://localhost:3000
import http from 'node:http';import fs from 'node:fs';import path from 'node:path';import { execSync } from 'node:child_process';
const raiz=path.dirname(new URL(import.meta.url).pathname);execSync('node build.mjs',{cwd:raiz,stdio:'inherit'});
const tipos={'.html':'text/html; charset=utf-8','.css':'text/css','.js':'text/javascript','.json':'application/json','.webp':'image/webp','.jpg':'image/jpeg','.png':'image/png','.woff2':'font/woff2','.xml':'application/xml','.txt':'text/plain'};
http.createServer((req,res)=>{let p=decodeURIComponent(req.url.split('?')[0]);if(p.endsWith('/'))p+='index.html';if(!path.extname(p))p+='.html';
  const f=path.join(raiz,'dist',p);if(!f.startsWith(path.join(raiz,'dist'))||!fs.existsSync(f)){res.writeHead(404);return res.end('Não encontrado')}
  res.writeHead(200,{'Content-Type':tipos[path.extname(f)]||'application/octet-stream'});fs.createReadStream(f).pipe(res)}).listen(3000,()=>console.log('Abra http://localhost:3000'));
