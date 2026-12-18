import { file, Glob, serve } from 'bun';
import { existsSync } from 'node:fs';
import { parseArgs } from 'node:util';
import index from '../index.html';

const preview = process.argv[2] === 'preview';
const { values } = parseArgs({
  args: process.argv.slice(3),
  options: {
    host: { type: 'string', default: '0.0.0.0' },
    port: { type: 'string', default: preview ? '4173' : '5173' },
  },
});

function previewRoutes() {
  // Only serve the production build, including the exact HTML uploaded to the CDN.
  if (!existsSync('dist/index.html')) throw new Error('Run bun run build before previewing');
  const routes: Record<string, Response> = {};
  for (const path of new Glob('**/*').scanSync('dist')) {
    routes['/' + path] = new Response(file('dist/' + path));
  }
  routes['/'] = routes['/index.html'];
  return routes;
}

const server = serve({
  hostname: values.host,
  port: Number(values.port),
  development: !preview,
  routes: preview ? previewRoutes() : { '/': index, '/index.html': index },
});
console.log(server.url.href);
