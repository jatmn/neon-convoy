import { build, file, write } from 'bun';
import { rm } from 'node:fs/promises';

// Only current, hashed assets should be uploaded by the deployment script.
await rm('dist', { recursive: true, force: true });
await build({
  entrypoints: ['index.html'],
  outdir: 'dist',
  minify: true,
  publicPath: './',
  naming: { chunk: 'assets/[name]-[hash].[ext]', asset: 'assets/[name]-[hash].[ext]' },
});

// Keep a double-clickable copy in the repository for offline play.
// Bun moves linked assets into the head, leaving indented empty lines.
let html = (await file('dist/index.html').text()).replace(/^[ \t]+$/gm, '');
// Embed LF line endings so the output matches the committed artifact on any working-tree EOL.
const license = (await file('LICENSE').text()).replace(/\r\n?/g, '\n');
html = html.replace('<head>', () => `<head>\n<!--\n${license}-->`);
await write('dist/index.html', html);
const cssPath = html.match(/<link[^>]+rel="stylesheet"[^>]+href="([^"]+)"[^>]*>/)?.[1];
if (!cssPath) throw new Error('Expected a single CSS bundle');
const css = await file(`dist/${cssPath.replace(/^\.\//, '')}`).text();
const favicon = await file('favicon.svg').text();

let inlinedScript = false;
html = await new HTMLRewriter()
  .on('script[type="module"][src]', {
    async element(script) {
      const src = script.getAttribute('src');
      if (!src || inlinedScript) throw new Error('Expected a single JS bundle');
      inlinedScript = true;
      const js = await file(`dist/${src.replace(/^\.\//, '')}`).text();
      script.replace(`<script type="module">${js.replace(/<\/script/gi, '<\\/script')}</script>`, {
        html: true,
      });
    },
  })
  .transform(new Response(html))
  .text();
if (!inlinedScript) throw new Error('Expected a single JS bundle');

html = html.replace(/<link[^>]+rel="stylesheet"[^>]+href="[^"]+"[^>]*>/, () => `<style>${css}</style>`);
html = html.replace(
  /(<link[^>]+rel="icon"[^>]+href=")[^"]+("[^>]*>)/,
  (_: string, a: string, b: string) => a + `data:image/svg+xml,${encodeURIComponent(favicon)}` + b,
);
await write('play.html', html);
console.log('Created play.html — download and open in a browser to play.');
