/**
 * Google Analytics (GA4) bootstrap.
 * Set VITE_GA_MEASUREMENT_ID in your .env to enable.
 */
const MEASUREMENT_ID = import.meta.env.VITE_GA_MEASUREMENT_ID;

let initialized = false;

export function initGoogleAnalytics() {
  if (initialized || !MEASUREMENT_ID || typeof window === 'undefined') return;
  if (window.gtag) {
    initialized = true;
    return;
  }

  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(MEASUREMENT_ID)}`;
  document.head.appendChild(script);

  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() {
    window.dataLayer.push(arguments);
  };
  window.gtag('js', new Date());
  window.gtag('config', MEASUREMENT_ID, {
    send_page_view: false, // SPA: page views are tracked on route changes
  });

  initialized = true;
}

export function trackPageView(path) {
  if (!MEASUREMENT_ID || typeof window.gtag !== 'function') return;
  window.gtag('event', 'page_view', {
    page_title: document.title,
    page_location: window.location.href,
    page_path: path,
  });
}

export function getMeasurementId() {
  return MEASUREMENT_ID;
}
