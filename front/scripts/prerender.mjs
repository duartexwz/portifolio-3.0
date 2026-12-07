import { mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { build } from 'vite';
import { SITE_URL } from '../seo.config.js';
import {
  buildRobots,
  buildSitemap,
  getPrerenderRoutes,
  getRouteMeta,
  renderHeadTags,
} from '../src/seo/meta.js';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const outDir = resolve(root, 'dist');
const ssrDir = resolve(root, '.prerender');

const SEO_BLOCK = /<!--\s*seo:start\s*-->[\s\S]*?<!--\s*seo:end\s*-->/;
const ROOT_MARKUP = /<div id="root"><\/div>/;

function inject(template, appHtml, headTags) {
  if (!SEO_BLOCK.test(template)) {
    throw new Error('Bloco <!-- seo:start --> ... <!-- seo:end --> não encontrado no index.html.');
  }

  if (!ROOT_MARKUP.test(template)) {
    throw new Error('Elemento <div id="root"></div> não encontrado no index.html.');
  }

  return template
    .replace(SEO_BLOCK, `<!-- seo:start -->\n    ${headTags}\n    <!-- seo:end -->`)
    .replace(ROOT_MARKUP, `<div id="root">${appHtml}</div>`);
}

function routeFile(route) {
  if (route === '/') return resolve(outDir, 'index.html');
  return resolve(outDir, route.replace(/^\//, ''), 'index.html');
}

async function run() {
  console.log('[seo] Gerando bundle de pré-renderização...');
  await build({
    root,
    logLevel: 'warn',
    build: {
      ssr: 'src/entry-server.jsx',
      outDir: '.prerender',
      emptyOutDir: true,
      minify: false,
      copyPublicDir: false,
    },
  });

  const entryUrl = pathToFileURL(resolve(ssrDir, 'entry-server.js')).href;
  const { render } = await import(`${entryUrl}?v=${Date.now()}`);

  const template = await readFile(resolve(outDir, 'index.html'), 'utf8');
  const routes = getPrerenderRoutes();
  let geradas = 0;

  for (const route of routes) {
    const meta = getRouteMeta(route);
    const html = inject(template, render(route), renderHeadTags(meta, SITE_URL));
    const file = routeFile(route);

    await mkdir(dirname(file), { recursive: true });
    await writeFile(file, html, 'utf8');
    geradas += 1;
  }

  // Página 404 estática: a Vercel a utiliza automaticamente para rotas inexistentes.
  const meta404 = getRouteMeta('/404');
  const html404 = inject(template, render('/404'), renderHeadTags(meta404, SITE_URL));
  await writeFile(resolve(outDir, '404.html'), html404, 'utf8');

  await writeFile(resolve(outDir, 'robots.txt'), buildRobots(SITE_URL), 'utf8');
  await writeFile(resolve(outDir, 'sitemap.xml'), buildSitemap(SITE_URL), 'utf8');

  // O bundle de SSR não é publicado.
  await rm(ssrDir, { recursive: true, force: true });

  console.log(
    `[seo] ${geradas} rotas pré-renderizadas + 404.html, robots.txt e sitemap.xml (${SITE_URL}).`,
  );
}

run().catch(async (error) => {
  console.error('[seo] Falha na pré-renderização:', error);
  await rm(ssrDir, { recursive: true, force: true }).catch(() => {});
  process.exitCode = 1;
});
