import express from 'express';
import compression from 'compression';
import fs from 'fs';
import path from 'path';
import { handleForm } from './server/forms';
import { renderPage, renderRobots, renderSitemap } from './server/renderPage';

const PORT = Number(process.env.PORT) || 3000;
const app = express();
app.disable('x-powered-by');
app.set('trust proxy', 1);
app.use(compression());

app.get('/api/health', (_req, res) => { res.json({ status: 'ok' }); });
app.post('/api/forms/:kind', express.json({ limit: '20kb' }), handleForm);
app.use('/api', (_req, res) => { res.status(404).json({ error: 'Not found' }); });
app.get('/robots.txt', (_req, res) => { res.type('text/plain').send(renderRobots()); });
app.get('/sitemap.xml', (_req, res) => { res.type('application/xml').send(renderSitemap()); });

function servePages(loadTemplate: (url: string) => Promise<string>) {
  app.get('*all', async (req, res, next) => {
    try {
      const { pathname, search } = new URL(req.originalUrl, 'http://localhost');
      if (/\.\w+$/.test(pathname)) return res.status(404).type('text/plain').send('Not found');
      // One address per page: /events/ becomes /events
      if (pathname.length > 1 && pathname.endsWith('/')) return res.redirect(301, '/' + pathname.split('/').filter(Boolean).join('/') + search);
      const { status, html } = renderPage(await loadTemplate(req.originalUrl), pathname);
      res.status(status).set('Cache-Control', 'no-cache').type('html').send(html);
    } catch (err) {
      next(err);
    }
  });
}

async function start() {
  const isBundledServer = path.basename(process.argv[1] || '') === 'server.cjs';
  if (process.env.NODE_ENV !== 'production' && !isBundledServer) {
    const { createServer } = await import('vite');
    const vite = await createServer({ server: { middlewareMode: true }, appType: 'custom' });
    app.use(vite.middlewares);
    servePages(async (url) => vite.transformIndexHtml(url, fs.readFileSync(path.join(process.cwd(), 'index.html'), 'utf-8')));
  } else {
    const dist = path.join(process.cwd(), 'dist');
    const template = fs.readFileSync(path.join(dist, 'index.html'), 'utf-8');
    // Never hand out the server's own code
    app.get(/^\/server\.cjs/, (_req, res) => { res.status(404).type('text/plain').send('Not found'); });
    app.use(express.static(dist, {
      index: false,
      redirect: false,
      setHeaders: (res, file) => {
        const hashed = /[\\/]assets[\\/][^\\/]+-[\w-]{8}\.(js|css)$/.test(file);
        res.setHeader('Cache-Control', hashed ? 'public, max-age=31536000, immutable' : 'public, max-age=86400');
      },
    }));
    servePages(async () => template);
  }
  app.use((err: unknown, _req: express.Request, res: express.Response, _next: express.NextFunction) => {
    console.error('Server error:', err);
    if (!res.headersSent) res.status(500).type('text/plain').send('Something went wrong');
  });
  app.listen(PORT, '0.0.0.0', () => console.log(`Việt Well is running on http://0.0.0.0:${PORT}`));
}

start();
