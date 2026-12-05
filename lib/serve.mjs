/* Tiny static file server for local preview (not used in production). */
import http from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import path from 'node:path';

const TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.woff2': 'font/woff2',
  '.png': 'image/png',
  '.ico': 'image/x-icon',
  '.txt': 'text/plain; charset=utf-8'
};

export function serve(root, port = 4173) {
  const server = http.createServer(async (req, res) => {
    try {
      const url = new URL(req.url, 'http://localhost');
      let p = path.normalize(path.join(root, decodeURIComponent(url.pathname)));
      if (!p.startsWith(path.normalize(root))) throw new Error('outside root');
      let s = await stat(p).catch(() => null);
      if (s && s.isDirectory()) {
        if (!url.pathname.endsWith('/')) {
          res.writeHead(301, { Location: url.pathname + '/' + url.search });
          return res.end();
        }
        p = path.join(p, 'index.html');
        s = await stat(p).catch(() => null);
      }
      if (!s) {
        res.writeHead(404, { 'Content-Type': 'text/plain' });
        return res.end('Not found');
      }
      res.writeHead(200, { 'Content-Type': TYPES[path.extname(p)] || 'application/octet-stream', 'Cache-Control': 'no-store' });
      res.end(await readFile(p));
    } catch {
      res.writeHead(400);
      res.end('Bad request');
    }
  });
  server.listen(port, () => console.log(`Serving ${root} at http://localhost:${port}/`));
  return server;
}
