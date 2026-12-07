import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import {
  DEFAULT_ROBOTS,
  SITE,
  absoluteUrl,
  buildGlobalJsonLd,
  buildRouteJsonLd,
  getRouteMeta,
} from '../../seo/meta.js';

function setMeta(attribute, key, content) {
  const seletor = `meta[${attribute}="${key}"]`;
  let elemento = document.head.querySelector(seletor);

  if (!content) {
    elemento?.remove();
    return;
  }

  if (!elemento) {
    elemento = document.createElement('meta');
    elemento.setAttribute(attribute, key);
    document.head.appendChild(elemento);
  }

  elemento.setAttribute('content', content);
}

function setLink(selector, attributes) {
  let elemento = document.head.querySelector(selector);

  if (!attributes) {
    elemento?.remove();
    return;
  }

  if (!elemento) {
    elemento = document.createElement('link');
    document.head.appendChild(elemento);
  }

  Object.entries(attributes).forEach(([chave, valor]) => elemento.setAttribute(chave, valor));
}

function setJsonLd(valor) {
  let elemento = document.getElementById('seo-jsonld');

  if (!elemento) {
    elemento = document.createElement('script');
    elemento.type = 'application/ld+json';
    elemento.id = 'seo-jsonld';
    document.head.appendChild(elemento);
  }

  elemento.textContent = JSON.stringify(valor);
}

/**
 * Mantém título, descrição, canonical, Open Graph, Twitter Card e dados
 * estruturados sincronizados com a rota atual (navegação SPA).
 */
export default function SeoManager() {
  const { pathname } = useLocation();

  useEffect(() => {
    const meta = getRouteMeta(pathname);
    const origin = window.location.origin;
    const canonical = meta.canonicalPath ? absoluteUrl(origin, meta.canonicalPath) : null;
    const imagem = absoluteUrl(origin, meta.image || SITE.ogImage);

    document.title = meta.title;
    document.documentElement.lang = SITE.language;

    setMeta('name', 'description', meta.description);
    setMeta('name', 'robots', meta.robots || DEFAULT_ROBOTS);
    setMeta('name', 'author', SITE.name);
    setMeta('name', 'theme-color', SITE.themeColor);
    setMeta('name', 'application-name', SITE.brand);
    setMeta('name', 'geo.region', 'BR-DF');
    setMeta('name', 'geo.placename', SITE.city);

    setMeta('property', 'og:locale', SITE.locale);
    setMeta('property', 'og:type', meta.type || 'website');
    setMeta('property', 'og:site_name', SITE.brand);
    setMeta('property', 'og:title', meta.title);
    setMeta('property', 'og:description', meta.description);
    setMeta('property', 'og:url', canonical);
    setMeta('property', 'og:image', imagem);
    setMeta('property', 'og:image:width', meta.image ? null : '1200');
    setMeta('property', 'og:image:height', meta.image ? null : '630');
    setMeta('property', 'og:image:alt', meta.image ? meta.title : SITE.ogImageAlt);

    setMeta('name', 'twitter:card', 'summary_large_image');
    setMeta('name', 'twitter:title', meta.title);
    setMeta('name', 'twitter:description', meta.description);
    setMeta('name', 'twitter:image', imagem);
    setMeta('name', 'twitter:image:alt', meta.image ? meta.title : SITE.ogImageAlt);

    setLink('link[rel="canonical"]', canonical ? { rel: 'canonical', href: canonical } : null);
    setLink(
      'link[rel="alternate"][hreflang="pt-BR"]',
      canonical ? { rel: 'alternate', hreflang: 'pt-BR', href: canonical } : null,
    );
    setLink(
      'link[rel="alternate"][hreflang="x-default"]',
      canonical ? { rel: 'alternate', hreflang: 'x-default', href: canonical } : null,
    );

    setJsonLd([...buildGlobalJsonLd(origin), ...buildRouteJsonLd(meta, origin)]);
  }, [pathname]);

  return null;
}
