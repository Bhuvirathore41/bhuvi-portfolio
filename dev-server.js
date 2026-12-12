/**
 * Local Development Server for NexusStore (Static + Vercel /api/* + MongoDB Compass)
 * Run: npm run dev
 * Connects to MONGODB_URI from .env/environment or defaults to local MongoDB Compass (mongodb://127.0.0.1:27017/nexusstore).
 */
const http = require('http');
const fs = require('fs');
const path = require('path');
const { URL } = require('url');

// Load optional .env file from project root without external dotenv package
const envPath = path.join(__dirname, '.env');
if (fs.existsSync(envPath)) {
  const lines = fs.readFileSync(envPath, 'utf8').split(/\r?\n/);
  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#') || !trimmed.includes('=')) continue;
    const eqIdx = trimmed.indexOf('=');
    const key = trimmed.slice(0, eqIdx).trim();
    const val = trimmed.slice(eqIdx + 1).trim().replace(/^["']|["']$/g, '');
    if (key && !process.env[key]) process.env[key] = val;
  }
}

if (!process.env.MONGODB_URI) {
  process.env.MONGODB_URI = 'mongodb://127.0.0.1:27017/nexusstore';
}

const PORT = Number(process.env.PORT) || 8000;
const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.svg': 'image/svg+xml',
  '.pdf': 'application/pdf',
  '.ico': 'image/x-icon'
};

const API_ROUTES = {
  '/api/health': require('./api/health'),
  '/api/accounts': require('./api/accounts'),
  '/api/orders': require('./api/orders'),
  '/api/store-config': require('./api/store-config')
};

function createServer() {
  return http.createServer(async (req, res) => {
    const parsedUrl = new URL(req.url || '/', `http://localhost:${PORT}`);
    const pathname = parsedUrl.pathname;

    // 1. Handle /api/* serverless endpoints locally
    const apiHandler = API_ROUTES[pathname];
    if (apiHandler) {
      req.query = Object.fromEntries(parsedUrl.searchParams.entries());
      const wrappedRes = {
        setHeader: (k, v) => res.setHeader(k, v),
        status: (code) => {
          res.statusCode = code;
          return wrappedRes;
        },
        json: (obj) => {
          if (!res.headersSent) res.setHeader('Content-Type', 'application/json; charset=utf-8');
          res.end(JSON.stringify(obj));
          return wrappedRes;
        },
        end: (data) => {
          res.end(data);
          return wrappedRes;
        }
      };
      try {
        await apiHandler(req, wrappedRes);
      } catch (err) {
        res.statusCode = 500;
        res.setHeader('Content-Type', 'application/json; charset=utf-8');
        res.end(JSON.stringify({ ok: false, error: err.message || 'Server error' }));
      }
      return;
    }

    // 2. Serve static files (with Vercel cleanUrls support)
    let relPath = decodeURIComponent(pathname === '/' ? '/index.html' : pathname);
    let fullPath = path.join(__dirname, relPath);
    if (!fullPath.startsWith(__dirname)) {
      res.statusCode = 403;
      return res.end('Forbidden');
    }
    if (!fs.existsSync(fullPath) || fs.statSync(fullPath).isDirectory()) {
      const htmlCandidate = fullPath + '.html';
      if (fs.existsSync(htmlCandidate)) fullPath = htmlCandidate;
      else if (fs.existsSync(path.join(fullPath, 'index.html'))) fullPath = path.join(fullPath, 'index.html');
    }

    if (!fs.existsSync(fullPath) || fs.statSync(fullPath).isDirectory()) {
      res.statusCode = 404;
      return res.end('Not found');
    }

    const ext = path.extname(fullPath).toLowerCase();
    res.setHeader('Content-Type', MIME_TYPES[ext] || 'application/octet-stream');
    fs.createReadStream(fullPath).pipe(res);
  });
}

if (require.main === module) {
  const server = createServer();
  server.listen(PORT, () => {
    console.log(`NexusStore local server running at http://localhost:${PORT}`);
    console.log(`Storefront: http://localhost:${PORT}/ecommerce.html`);
    console.log(`Admin Panel: http://localhost:${PORT}/admin.html`);
    console.log(`MongoDB URI: ${process.env.MONGODB_URI}`);
  });
}

module.exports = { createServer };
