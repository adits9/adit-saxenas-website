const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = process.env.PORT || 3000;
const HOST = process.env.HOST || '127.0.0.1';
const ROOT = __dirname;
const DATA_DIR = path.join(ROOT, '.data');
const ANALYTICS_LOG = path.join(DATA_DIR, 'analytics.log');

if(!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });

const mime = {
  '.html':'text/html; charset=utf-8',
  '.css':'text/css; charset=utf-8',
  '.js':'application/javascript; charset=utf-8',
  '.svg':'image/svg+xml',
  '.png':'image/png',
  '.jpg':'image/jpeg',
  '.jpeg':'image/jpeg',
  '.gif':'image/gif',
  '.webp':'image/webp',
  '.pdf':'application/pdf'
};

function serveFile(req, res, filePath){
  fs.readFile(filePath, (err, content)=>{
    if(err){ res.writeHead(404); res.end('Not found'); return; }
    const ext = path.extname(filePath).toLowerCase();
    res.writeHead(200, { 'Content-Type': mime[ext] || 'application/octet-stream' });
    res.end(content);
  });
}

function handleAnalytics(req, res){
  let body='';
  req.on('data', chunk => { body += chunk; if(body.length>1e6) req.connection.destroy(); });
  req.on('end', ()=>{
    let payload;
    try { payload = JSON.parse(body || '{}'); } catch(_){ payload = {}; }
    const entry = {
      t: new Date().toISOString(),
      ip: req.socket.remoteAddress,
      ua: req.headers['user-agent'] || '',
      ref: req.headers['referer'] || '',
      path: payload.path || req.url,
      event: payload.event || 'unknown',
      data: payload.data || null
    };
    fs.appendFile(ANALYTICS_LOG, JSON.stringify(entry) + '\n', ()=>{});
    res.writeHead(204); res.end();
  });
}

const server = http.createServer((req, res)=>{
  if(req.method==='POST' && req.url==='/analytics'){
    return handleAnalytics(req, res);
  }

  // default static
  let reqPath = decodeURIComponent(req.url.split('?')[0]);
  if(reqPath === '/') reqPath = '/index.html';
  const filePath = path.join(ROOT, reqPath);

  // prevent path traversal
  if(!filePath.startsWith(ROOT)) { res.writeHead(400); res.end('Bad Request'); return; }

  fs.stat(filePath, (err, stat)=>{
    if(!err && stat.isFile()) return serveFile(req, res, filePath);
    // try assets dir
    const assetPath = path.join(ROOT, 'assets', reqPath.replace(/^\/+/, ''));
    fs.stat(assetPath, (err2, stat2)=>{
      if(!err2 && stat2.isFile()) return serveFile(req, res, assetPath);
      res.writeHead(404); res.end('Not found');
    });
  });
});

server.listen(PORT, HOST, ()=>{
  console.log(`Server running on http://${HOST}:${PORT}`);
});


