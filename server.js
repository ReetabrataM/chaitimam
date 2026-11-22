const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = process.env.PORT || 3000;
const BASE_DIR = __dirname;

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.txt': 'text/plain; charset=utf-8',
  '.woff2': 'font/woff2',
  '.woff': 'font/woff'
};

const server = http.createServer((req, res) => {
  let urlPath = decodeURIComponent(req.url.split('?')[0]);
  if (urlPath === '/' || urlPath === '') {
    urlPath = '/index.html';
  }

  // Handle /admin without trailing slash or with it
  if (urlPath === '/admin' || urlPath === '/admin/') {
    urlPath = '/admin/index.html';
  }

  let filePath = path.join(BASE_DIR, urlPath);

  const tryResolve = (candidate) => {
    try {
      if (fs.existsSync(candidate)) {
        const stat = fs.statSync(candidate);
        if (stat.isDirectory()) {
          const indexHtml = path.join(candidate, 'index.html');
          if (fs.existsSync(indexHtml)) return indexHtml;
        } else {
          return candidate;
        }
      }
    } catch (e) {}
    return null;
  };

  let resolved = tryResolve(filePath);
  if (!resolved && !path.extname(filePath)) {
    resolved = tryResolve(filePath + '.html');
  }

  if (!resolved) {
    const notFound = path.join(BASE_DIR, '404.html');
    if (fs.existsSync(notFound)) {
      res.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8' });
      return fs.createReadStream(notFound).pipe(res);
    }
    res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
    return res.end('404 Not Found - The Public Affairs');
  }

  const ext = path.extname(resolved).toLowerCase();
  const contentType = MIME_TYPES[ext] || 'application/octet-stream';

  res.writeHead(200, {
    'Content-Type': contentType,
    'Access-Control-Allow-Origin': '*',
    'Cache-Control': 'no-cache'
  });
  fs.createReadStream(resolved).pipe(res);
});

server.listen(PORT, () => {
  console.log(`[The Public Affairs] Website active at http://localhost:${PORT}`);
  console.log(`[The Public Affairs] Admin control panel at http://localhost:${PORT}/admin`);
});
