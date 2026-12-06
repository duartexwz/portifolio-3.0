import Section from "../../layout/Section.jsx";
import SectionHeader from "../../ui/SectionHeader/SectionHeader.jsx";
import './Services.css';


function Services() {
    return (
        <Section id='services'>
            <div className="container-servicos">
                <div className="title-servicos">
                    <SectionHeader
                        subtitle="SERVIÇOS"
                        title="Soluções digitais que transformam ideias em resultados"
                    />
                </div>
                <div className="services-group" id="servicesGroup">
                    <div className="service-card">
                        <div className="top">
                            <div className="card-icon fixed">
                                <i className="fa-solid fa-window-maximize"></i>
                            </div>
                        </div>
                        <div className="center">
                            <h3>Sites & Landing Pages</h3>
                            <p>Páginas rápidas, responsivas e otimizadas para conversão, vendas e captura de clientes.</p>
                        </div>
                        <div className="bottom">
                            <a href="#" className="saiba-mais" id="saibaMaisServicos">Saiba mais <i className="fa-solid fa-arrow-right"></i></a>
                        </div>
                    </div>
                    <div className="service-card">
                        <div className="top">
                            <div className="card-icon fixed">
                                <i className="fa-solid fa-layer-group"></i>
                            </div>
                        </div>
                        <div className="center">
                            <h3>Sistemas Web Sob Medida</h3>
                            <p>Plataformas completas com painéis administrativos, agendamentos, banco de dados e controle de acesso.</p>
                        </div>
                        <div className="bottom">
                            <a href="#" className="saiba-mais" id="saibaMaisServicos">Saiba mais <i className="fa-solid fa-arrow-right"></i></a>
                        </div>
                    </div>
                    <div className="service-card">
                        <div className="top">
                            <div className="card-icon fixed">
                                <i className="fa-solid fa-server"></i>
                            </div>
                        </div>
                        <div className="center">
                            <h3>Desenvolvimento de APIs</h3>
                            <p>Back-ends seguros e integrações eficientes com bancos de dados, gateways de pagamento e sistemas externos.</p>
                        </div>
                        <div className="bottom">
                            <a href="#" className="saiba-mais" id="saibaMaisServicos">Saiba mais <i className="fa-solid fa-arrow-right"></i></a>
                        </div>
                    </div>
                    <div className="service-card">
                        <div className="top">
                            <div className="card-icon fixed">
                                <i className="fa-solid fa-robot"></i>
                            </div>
                        </div>
                        <div className="center">
                            <h3>Automações em Python</h3>
                            <p>Scripts inteligentes, coleta de dados e rotinas automáticas para eliminar tarefas manuais e ganhar escala.</p>
                        </div>
                        <div className="bottom">
                            <a href="#" className="saiba-mais" id="saibaMaisServicos">Saiba mais <i className="fa-solid fa-arrow-right"></i></a>
                        </div>
                    </div>
                </div>
            </div>
        </Section>
    )
}

export default Services
