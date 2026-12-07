import { useState, useSyncExternalStore } from 'react';
import { Link } from 'react-router-dom';
import { getAnalyticsConsent, setAnalyticsConsent } from '../../../services/analytics.js';
import './CookieConsent.css';

function subscribe(callback) {
  window.addEventListener('analytics-consent-change', callback);
  window.addEventListener('storage', callback);
  return () => {
    window.removeEventListener('analytics-consent-change', callback);
    window.removeEventListener('storage', callback);
  };
}

function getSnapshot() {
  const consent = getAnalyticsConsent();
  return consent?.status ?? 'unset';
}

function getServerSnapshot() {
  return 'unset';
}

function CookieConsent() {
  const status = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const [openSettings, setOpenSettings] = useState(false);

  if (status !== 'unset' && !openSettings) return null;

  const handleAccept = () => {
    setAnalyticsConsent('accepted');
    setOpenSettings(false);
  };

  const handleReject = () => {
    setAnalyticsConsent('rejected');
    setOpenSettings(false);
  };

  return (
    <div className="cookie-consent" role="dialog" aria-live="polite" aria-label="Preferências de privacidade">
      <div className="cookie-consent-inner">
        <div className="cookie-consent-content">
          <p className="cookie-consent-title">
            <i className="fa-solid fa-shield-halved" aria-hidden="true"></i>
            Sua privacidade
          </p>
          <p className="cookie-consent-text">
            Uso cookies essenciais para o funcionamento do site e, com sua permissão, cookies de
            análise (Google Analytics) para entender como o portfólio é acessado e melhorar a
            experiência. Você pode aceitar ou recusar os cookies de análise.
          </p>
          <p className="cookie-consent-links">
            <Link to="/politica-de-privacidade">Política de Privacidade</Link>
            <span aria-hidden="true">·</span>
            <Link to="/termos-de-uso">Termos de Uso</Link>
          </p>
        </div>
        <div className="cookie-consent-actions">
          <button type="button" className="cookie-btn cookie-btn-secondary" onClick={handleReject}>
            Recusar
          </button>
          <button type="button" className="cookie-btn cookie-btn-primary" onClick={handleAccept}>
            Aceitar
          </button>
        </div>
      </div>
    </div>
  );
}

export default CookieConsent;
