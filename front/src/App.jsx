import { useEffect } from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import NavBar from './components/layout/Navbar/Navbar.jsx';
import SobreMim from './components/sections/SobreMim/SobreMim.jsx';
import Services from './components/sections/Services/Services.jsx';
import Tecnologias from './components/sections/Tecnologias/Tecnologias.jsx';
import Destaques from './components/sections/Destaques/Destaques.jsx';
import Hero from './pages/Hero/Hero.jsx';
import Projetos from './pages/Projetos/Projetos.jsx';
import FeedBack from './components/sections/Feedback/Feedback.jsx';
import ProjetosDetalhes from './pages/ProjetosDetalhes/ProjetosDetalhes.jsx';
import '@fortawesome/fontawesome-free/css/all.min.css';
import ScrollToHash from './components/layout/ScrollToHash.jsx';
import FooterPage from './components/ui/Footer/Footer.jsx';
import FeedbackPage from './pages/FeedBacks/FeedBacks.jsx';
import { useScrollEffects } from './hooks/useScrollEffects.js';
import ScrollToTop from './components/layout/ScrollToTop.jsx';
import { trackPageView } from './services/analytics.js';

function App() {
  const location = useLocation();
  const { pathname } = location;
  useScrollEffects(pathname);

  useEffect(() => {
    trackPageView(`${location.pathname}${location.search}${location.hash}`);
  }, [location.pathname, location.search, location.hash]);

  return (
    <>
      <ScrollToHash />
      <ScrollToTop />
      <NavBar />
      <main id="page">
        <Routes>
          <Route path="/" element={<Navigate to="/home" replace />} />

          <Route
            path="/home"
            element={
              <>
                <Hero />
                <Services />
                <Tecnologias />
                <SobreMim />
                <Destaques />
                <FeedBack />
                <FooterPage />
              </>
            }
          />
          <Route path="/sobre" element={<SobreMim />} />
          <Route path="/tecnologias" element={<Tecnologias />} />
          <Route path="/destaques" element={<Destaques />} />
          <Route path="/projetos" element={<Projetos />} />
          <Route path="/contato" element={<FeedBack />} />
          <Route path="/servicos" element={<Services />} />
          <Route path="/projetos/:slug" element={<ProjetosDetalhes />} />
          <Route path="/feedbacks" element={<FeedbackPage />} />
        </Routes>
      </main>
    </>
  );
}

export default App;
