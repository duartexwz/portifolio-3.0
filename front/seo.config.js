import process from 'node:process';

/**
 * Resolve a URL pública do site em tempo de build.
 *
 * Ordem de prioridade:
 * 1. VITE_SITE_URL (definida manualmente na Vercel ou no .env de build)
 * 2. VERCEL_PROJECT_PRODUCTION_URL (injetada automaticamente pela Vercel)
 * 3. VERCEL_URL (preview deployments)
 * 4. fallback com o domínio de produção atual do projeto
 */
const FALLBACK_URL = 'https://portifolio-3-0-iota.vercel.app';

export function resolveSiteUrl(env = process.env) {
  const explicita = env.VITE_SITE_URL || env.SITE_URL;
  if (explicita) return normalize(explicita);

  if (env.VERCEL_PROJECT_PRODUCTION_URL) {
    return `https://${env.VERCEL_PROJECT_PRODUCTION_URL}`;
  }

  if (env.VERCEL_URL) {
    return `https://${env.VERCEL_URL}`;
  }

  return FALLBACK_URL;
}

export const SITE_URL = resolveSiteUrl();

function normalize(url) {
  const comProtocolo = /^https?:\/\//i.test(url) ? url : `https://${url}`;
  return comProtocolo.replace(/\/+$/, '');
}
