// Injects the server-rendered app, JSON-LD, sitemap.xml and llms.txt into the client build in docs/.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = path.dirname(fileURLToPath(import.meta.url));
const outDir = path.join(root, 'docs');
const ssrDir = path.join(root, 'dist-ssr');

const { render, buildStructuredData, buildLlmsTxt, SITE_URL } = await import(
  pathToFileURL(path.join(ssrDir, 'entry-server.js')).href
);

const today = new Date().toISOString().slice(0, 10);
const indexPath = path.join(outDir, 'index.html');
const template = fs.readFileSync(indexPath, 'utf-8');

const jsonLd = JSON.stringify(buildStructuredData(today), null, 2).replace(/</g, '\\u003c');
const html = template
  .replace('<!--app-html-->', render())
  .replace('<!--structured-data-->', `<script type="application/ld+json">\n${jsonLd}\n    </script>`);

if (html.includes('<!--app-html-->') || html.includes('<!--structured-data-->')) {
  throw new Error('Prerender placeholders were not replaced in docs/index.html');
}

fs.writeFileSync(indexPath, html);
fs.writeFileSync(path.join(outDir, 'llms.txt'), buildLlmsTxt());
fs.writeFileSync(
  path.join(outDir, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>${SITE_URL}</loc>
    <lastmod>${today}</lastmod>
  </url>
</urlset>
`,
);
fs.rmSync(ssrDir, { recursive: true, force: true });

console.log('Prerendered docs/index.html and wrote docs/sitemap.xml, docs/llms.txt');
