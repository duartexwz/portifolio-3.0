import SectionHeader from '../ui/SectionHeader.jsx';
import logo from '/src/assets/perfil-site.jpg'
import Section from '../layout/Section.jsx';

function Hero() {
    return (
        <>
            <Section id="home">
                <div className="home-contain">
                    <div className="informations-home">
                        <SectionHeader
                            subtitle="DESENVOLVEDOR FULL STACK"
                            title="Modernidade por fora, eficiência por dentro: A evolução que o seu negócio precisa."
                            description="Foco na experiência do usuário, sistemas seguros e performance - a tecnologia certa para transformar processos manuais em sistemas que rodam sozinhos."
                        />
                        <div className="information-button">
                            <button className="projetos">
                                Ver meus projetos <i className="fa-solid fa-arrow-right"></i>
                            </button>
                            <button className="contato">
                                Fale comigo
                            </button>
                        </div>
                    </div>
                    <div className="image-home">
                        <div className="image-contain">
                            <div className="imagem">
                                <img src={logo} alt="Imagem de perfil do Dev" />
                            </div>
                        </div>
                    </div>
                </div>
            </Section>
        </>
    )
}

export default Hero