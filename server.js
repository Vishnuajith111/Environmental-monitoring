import express from 'express';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const HOST = '0.0.0.0';

const distDir = path.join(__dirname, 'dist');
const distIndex = path.join(distDir, 'index.html');
const publicDir = path.join(__dirname, 'public');

const BLOCKED_FILES = new Set([
  '/server.js',
  '/package.json',
  '/package-lock.json',
  '/bun.lock',
  '/metadata.json',
  '/tsconfig.json',
  '/vite.config.ts',
  '/eslint.config.js',
  '/firebase-applet-config.json',
  '/firebase-blueprint.json',
  '/firestore.rules',
  '/firestore.rules.test.ts',
  '/security_spec.md',
]);

app.use((req, res, next) => {
  const reqPath = req.path.toLowerCase();
  if (
    BLOCKED_FILES.has(reqPath) ||
    reqPath.startsWith('/scripts/') ||
    reqPath.startsWith('/legacy/') ||
    reqPath.startsWith('/src/')
  ) {
    return res.status(404).end();
  }
  next();
});

if (fs.existsSync(distIndex)) {
  app.use(express.static(distDir, { dotfiles: 'ignore', index: 'index.html' }));
}
if (fs.existsSync(publicDir)) {
  app.use(express.static(publicDir, { dotfiles: 'ignore' }));
}

app.use((req, res) => {
  if ((req.method === 'GET' || req.method === 'HEAD') && fs.existsSync(distIndex)) {
    return res.sendFile(distIndex);
  }
  res.status(404).json({ error: 'Not found' });
});

app.listen(PORT, HOST, () => {
  console.log(`Server listening on http://${HOST}:${PORT}`);
});
