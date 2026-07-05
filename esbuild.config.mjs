import { context, build } from 'esbuild';
import { sassPlugin } from 'esbuild-sass-plugin';
import { cpSync, existsSync, mkdirSync } from 'fs';
import { argv } from 'process';

const isWatch = argv.includes('--watch');

const BUILD_PATH = '/A-Wire-to/website/';
const baseDefine = isWatch ? '"/"' : `"${BUILD_PATH}"`;

const buildOptions = {
  entryPoints: ['src/index.tsx'],
  bundle: true,
  outfile: 'dist/app.js',
  format: 'esm',
  platform: 'browser',
  target: 'es2020',
  jsx: 'automatic',
  minify: !isWatch,
  sourcemap: isWatch,
  define: {
    'process.env.BASE_PATH': baseDefine,
  },
  plugins: [
    sassPlugin({
      outfile: 'dist/app.css',
      style: 'compressed',
      loadPaths: ['node_modules'],
    }),
  ],
};

function copyAssets() {
  if (!existsSync('dist')) {
    mkdirSync('dist', { recursive: true });
  }
  cpSync('index.html', 'dist/index.html');
  cpSync('index.html', 'dist/404.html');
  cpSync('public', 'dist/public', { recursive: true });
  if (existsSync('src/data')) {
    cpSync('src/data', 'dist/data', { recursive: true });
  }
}

if (isWatch) {
  copyAssets();
  const ctx = await context(buildOptions);
  await ctx.watch();
  console.log('Watching for changes...');

  const { createServer } = await import('http');
  const { readFile } = await import('fs/promises');
  const { join, extname } = await import('path');

  const MIME = {
    '.html': 'text/html',
    '.js': 'application/javascript',
    '.css': 'text/css',
    '.json': 'application/json',
    '.png': 'image/png',
    '.svg': 'image/svg+xml',
    '.ico': 'image/x-icon',
  };

  const server = createServer(async (req, res) => {
    let filePath = join(process.cwd(), 'dist', req.url === '/' ? 'index.html' : req.url);
    const ext = extname(filePath);
    if (!ext) filePath = join(process.cwd(), 'dist', 'index.html');

    try {
      const data = await readFile(filePath);
      res.writeHead(200, { 'Content-Type': MIME[ext] || 'application/octet-stream' });
      res.end(data);
    } catch {
      const fallback = await readFile(join(process.cwd(), 'dist', 'index.html'));
      res.writeHead(200, { 'Content-Type': 'text/html' });
      res.end(fallback);
    }
  });

  server.listen(3000, () => {
    console.log('Dev server running at http://localhost:3000');
  });
} else {
  await build(buildOptions);
  copyAssets();
  console.log('Build complete → dist/');
}
