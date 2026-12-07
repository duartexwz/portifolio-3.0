import { useState } from 'react';
import SectionHeader from '../../ui/SectionHeader/SectionHeader.jsx';
import Section from '../../layout/Section.jsx';
import CardContato from '../../ui/CardContato/CardContato.jsx';
import logo from '/src/assets/perfil-site.jpg';
import './SobreMim.css';

function SobreMim({ level = 'h2' }) {
    const [modalAberta, setModalAberta] = useState(false);

    return (
        <Section id='sobre'>
            <div className="container-sobre">
                <div className="imagem-sobre">
                    <div className="image-sobre">
                        <div className="imagem">
                            <img
                                src={logo}
                                alt="Mayckon Duarte, desenvolvedor Full-Stack em Brasília"
                                width="320"
                                height="320"
                                loading="lazy"
                                decoding="async"
                            />
                        </div>
                    </div>
                </div>
                <div className="content-sobre">
                    <SectionHeader
                        level={level}
                        subtitle='SOBRE MIM'
                        title='Sou Mayckon, Desenvolvedor Full-Stack focado em soluções Reais e Escaláveis'
                        description='Desenvolvedor Full-Stack especializado em criar sistemas web escaláveis com Python, PostgreSQL, JavaScript, React e TypeScript. Atuo de ponta a ponta — do banco de dados ao deploy — com experiência em e-commerces, agendamentos e reservas, sempre priorizando segurança, testes automatizados e alta disponibilidade.'
                    />
                    <div className="aditional-informations">
                        <div className="detalhes">
                            <span>LOCALIZAÇÃO</span>
                            <p>Brasília, Brasil</p>
                        </div>
                        <div className="detalhes">
                            <span>DISPONIBILIDADE</span>
                            <p>Aberto a novos projetos</p>
                        </div>
                        <div className="detalhes">
                            <span>EMAIL</span>
                            <p>mayckonkennedy877@gmail.com</p>
                        </div>
                        <div className="detalhes">
                            <span>IDIOMAS</span>
                            <p>Português</p>
                        </div>
                    </div>
                    <div className="convite">
                        <button type="button" id="btnTrabalhar" onClick={() => setModalAberta(true)}>
                            Vamos trabalhar juntos <i className='fa-solid fa-arrow-right'></i>
                        </button>
                        <button type="button" id="cvSobre">
                            <a className='download-curriculo' href="/Curriculo-Mayckon-Duarte.pdf" download='Curriculo-Mayckon-Duarte.pdf'>
                                Baixar CV
                            </a>
                        </button>
                    </div>
                </div>
            </div>
            <CardContato open={modalAberta} onClose={() => setModalAberta(false)} />
        </Section>
    )
}

export default SobreMim
