import SectionHeader from '../../components/ui/SectionHeader/SectionHeader.jsx';
import logo from '/src/assets/perfil-site.jpg'
import Section from '../../components/layout/Section.jsx';
import { Link } from 'react-router-dom';
import { useState } from 'react';
import CardContato from '../../components/ui/CardContato/CardContato.jsx';
import './Hero.css';

function Hero() {
  const [modalAberta, setModalAberta] = useState(false);

    return (
        <>
            <Section id="home">
                <div className="home-contain">
                    <div className="informations-home">
                        <SectionHeader
                            level="h1"
                            subtitle="DESENVOLVEDOR FULL STACK"
                            title="Modernidade por fora, eficiência por dentro: A evolução que o seu negócio precisa."
                            description="Foco na experiência do usuário, sistemas seguros e performance - a tecnologia certa para transformar processos manuais em sistemas que rodam sozinhos."
                        />
                        <div className="information-button">
                            <Link to="/#projetosDestaques" className="projetos">Ver meus projetos <i className="fa-solid fa-arrow-right"></i></Link>
                            <button type="button" className="contato" onClick={() => setModalAberta(true)}>
                                Fale comigo
                            </button>
                        </div>
                    </div>
                    <div className="image-home">
                        <div className="image-contain">
                            <div className="imagem">
                                <img
                                    src={logo}
                                    alt="Mayckon Duarte, desenvolvedor Full-Stack"
                                    width="320"
                                    height="320"
                                    loading="eager"
                                    fetchPriority="high"
                                    decoding="async"
                                />
                            </div>
                        </div>
                    </div>
                </div>
                <CardContato open={modalAberta} onClose={() => setModalAberta(false)} />
            </Section>
        </>
    )
}

export default Hero
