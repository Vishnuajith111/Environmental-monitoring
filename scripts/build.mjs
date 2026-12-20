import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';

const root = process.cwd();
const serverPath = path.join(root, 'server.js');
const indexPath = path.join(root, 'index.html');
const distDir = path.join(root, 'dist');
const distIndexPath = path.join(distDir, 'index.html');

if (!fs.existsSync(serverPath)) {
  throw new Error('Missing server.js');
}
if (!fs.existsSync(indexPath)) {
  throw new Error('Missing index.html');
}

// Syntax-check server.js using Node directly
execFileSync(process.execPath, ['--check', serverPath], { stdio: 'pipe' });

// Validate inline <script> blocks inside index.html
const html = fs.readFileSync(indexPath, 'utf8');
const scriptRe = /<script(?:\s[^>]*)?>([\s\S]*?)<\/script>/gi;
let match;
let scriptIndex = 0;
while ((match = scriptRe.exec(html)) !== null) {
  const code = match[1];
  if (code.trim()) {
    new vm.Script(code, { filename: `index.html#script-${scriptIndex}` });
  }
  scriptIndex += 1;
}

// Ensure dist/ exists and copy index.html (preserving existing dist assets like favicon.ico)
fs.mkdirSync(distDir, { recursive: true });
fs.copyFileSync(indexPath, distIndexPath);

const publicDir = path.join(root, 'public');
if (fs.existsSync(publicDir)) {
  fs.cpSync(publicDir, path.join(distDir, 'public'), { recursive: true, force: true });
}
