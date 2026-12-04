import { Routes, Route, Navigate } from 'react-router-dom';
import NavBar from './components/layout/Navbar.jsx';
import SobreMim from './components/sections/SobreMim.jsx';
import Services from './components/sections/Services.jsx';
import Tecnologias from './components/sections/Tecnologias.jsx';
import Destaques from './components/sections/Destaques.jsx';
import Hero from './pages/Hero.jsx';
import Projetos from './pages/Projetos.jsx';
import FeedBack from './components/sections/Feedback.jsx';
import ProjetosDetalhes from './pages/ProjetosDetalhes.jsx';
import '@fortawesome/fontawesome-free/css/all.min.css';
import './App.css';
import ScrollToHash from './components/layout/ScrollToHash.jsx';
import FooterPage from './components/ui/Footer.jsx';
import FeedbackPage from './pages/FeedBacks.jsx'


function App() {
  return (
    <>
      <ScrollToHash />
      <NavBar />
      <main id="page">
        <Routes>
          <Route path="/" element={<Navigate to="/home" replace />} />

          <Route path="/home" element={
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
          <Route path='/feedbacks' element={<FeedbackPage />} />
        </Routes>
      </main>
    </>
  );
}

export default App;