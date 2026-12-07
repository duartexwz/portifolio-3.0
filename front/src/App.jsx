import { useEffect } from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import NavBar from './components/layout/Navbar/Navbar.jsx';
import SobreMim from './components/sections/SobreMim/SobreMim.jsx';
import Services from './components/sections/Services/Services.jsx';
import Tecnologias from './components/sections/Tecnologias/Tecnologias.jsx';
import Destaques from './components/sections/Destaques/Destaques.jsx';
import Faq from './components/sections/Faq/Faq.jsx';
import Hero from './pages/Hero/Hero.jsx';
import Projetos from './pages/Projetos/Projetos.jsx';
import FeedBack from './components/sections/Feedback/Feedback.jsx';
import ProjetosDetalhes from './pages/ProjetosDetalhes/ProjetosDetalhes.jsx';
import '@fortawesome/fontawesome-free/css/all.min.css';
import ScrollToHash from './components/layout/ScrollToHash.jsx';
import FooterPage from './components/ui/Footer/Footer.jsx';
import FeedbackPage from './pages/FeedBacks/FeedBacks.jsx';
import ProjetoNaoEncontrado from './pages/NotFound/NotFound.jsx';
import PoliticaPrivacidade from './pages/PoliticaPrivacidade/PoliticaPrivacidade.jsx';
import TermosUso from './pages/TermosUso/TermosUso.jsx';
import CookieConsent from './components/ui/CookieConsent/CookieConsent.jsx';
import SeoManager from './components/seo/SeoManager.jsx';
import { useScrollEffects } from './hooks/useScrollEffects.js';
import ScrollToTop from './components/layout/ScrollToTop.jsx';
import { trackPageView } from './services/analytics.js';

function HomePage() {
  return (
    <>
      <Hero />
      <Services />
      <Tecnologias />
      <SobreMim />
      <Destaques />
      <Faq />
      <FeedBack />
      <FooterPage />
    </>
  );
}

function App() {
  const location = useLocation();
  const { pathname } = location;
  useScrollEffects(pathname);

  useEffect(() => {
    trackPageView(`${location.pathname}${location.search}${location.hash}`);
  }, [location.pathname, location.search, location.hash]);

  return (
    <>
      <SeoManager />
      <ScrollToHash />
      <ScrollToTop />
      <NavBar />
      <main id="page">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/home" element={<Navigate to="/" replace />} />
          <Route path="/sobre" element={<SobreMim level="h1" />} />
          <Route path="/tecnologias" element={<Tecnologias level="h1" />} />
          <Route path="/destaques" element={<Destaques level="h1" />} />
          <Route path="/projetos" element={<Projetos />} />
          <Route path="/contato" element={<FeedBack level="h1" />} />
          <Route path="/servicos" element={<Services level="h1" />} />
          <Route path="/projetos/:slug" element={<ProjetosDetalhes />} />
          <Route path="/feedbacks" element={<FeedbackPage />} />
          <Route path="/politica-de-privacidade" element={<PoliticaPrivacidade />} />
          <Route path="/termos-de-uso" element={<TermosUso />} />
          <Route path="*" element={<ProjetoNaoEncontrado />} />
        </Routes>
      </main>
      <CookieConsent />
    </>
  );
}

export default App;
