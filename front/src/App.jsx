import NavBar from './components/layout/Navbar.jsx';
import '@fortawesome/fontawesome-free/css/all.min.css';
import './App.css'
import SobreMim from './components/sections/SobreMim.jsx';
import Services from './components/sections/Services.jsx';
import Tecnologias from './components/sections/Tecnologias.jsx';
import Destaques from './components/sections/Destaques.jsx';
import Hero from './components/sections/Hero.jsx';
import FeedBack from './components/sections/Feedback.jsx';


function App() {


  return (
    <>

      <NavBar />

      <main id="page">
        <Hero />
        <Services />
        <Tecnologias />
        <SobreMim />
        <Destaques />
        <FeedBack />
      </main>
    </>
  )
}

export default App