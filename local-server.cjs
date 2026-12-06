const http = require('http');
const fs = require('fs');
const path = require('path');
const root = path.resolve(__dirname, 'dist');
const types = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.gif': 'image/gif', '.xml': 'application/xml', '.txt': 'text/plain' };
const leads = new Map();
const devFiles = () => fs.readdirSync(root).map(name => path.join(root, name)).filter(file => fs.statSync(file).isFile());
const devVersion = () => Math.max(...devFiles().map(file => fs.statSync(file).mtimeMs));
http.createServer((req, res) => {
  const pathname = decodeURIComponent(new URL(req.url, 'http://localhost').pathname);
  if (pathname === '/__dev_timestamp') {
    res.writeHead(200, { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' }).end(JSON.stringify({ version: devVersion() })); return;
  }
  if (pathname === '/api/contact') {
    let data = ''; req.on('data', chunk => { data += chunk; if (data.length > 20000) req.destroy(); });
    req.on('end', () => {
      try {
        const body = JSON.parse(data);
        if (req.method === 'POST' && body.name && body.email && body.message && body.requestId) {
          if (!leads.has(body.requestId)) leads.set(body.requestId, { id: `rec${leads.size + 1}`, ...body });
          const lead = leads.get(body.requestId);
          res.writeHead(201, { 'Content-Type': 'application/json' }).end(JSON.stringify({ ok: true, recordId: lead.id, proof: 'local-mock' })); return;
        }
        if (req.method === 'PATCH' && body.proof === 'local-mock') {
          const lead = [...leads.values()].find(item => item.id === body.recordId);
          if (lead) { Object.assign(lead, { scope: body.scope, budget: body.budget, timeline: body.timeline }); res.writeHead(200, { 'Content-Type': 'application/json' }).end('{"ok":true}'); return; }
        }
      } catch {}
      res.writeHead(400, { 'Content-Type': 'application/json' }).end('{"error":"Invalid request"}');
    }); return;
  }
  const file = path.resolve(root, '.' + (pathname === '/' ? '/index.html' : pathname === '/sobre-mi' ? '/sobre-mi.html' : pathname));
  if (!file.startsWith(root + path.sep)) { res.writeHead(403).end(); return; }
  fs.readFile(file, (err, data) => {
    if (err) { res.writeHead(404).end(); return; }
    if (path.extname(file) === '.html') {
      const liveReload = `<script>(async()=>{let v;setInterval(async()=>{try{const r=await fetch('/__dev_timestamp',{cache:'no-store'});const n=(await r.json()).version;if(v&&n!==v)location.reload();v=n}catch{}} ,700)})();</script>`;
      data = Buffer.from(data.toString().replace('</body>', `${liveReload}</body>`));
    }
    res.writeHead(200, { 'Content-Type': types[path.extname(file)] || 'application/octet-stream', 'X-Robots-Tag': 'noindex, nofollow' }).end(data);
  });
}).listen(Number(process.env.PORT || 3000), process.env.HOST || '0.0.0.0', () => console.log(`Vista local con formulario simulado: http://127.0.0.1:${process.env.PORT || 3000}`));
