import Section from "../../layout/Section.jsx";
import SectionHeader from "../../ui/SectionHeader/SectionHeader.jsx";
import './Services.css';

const WHATSAPP_NUMBER = '61984092729';

const SERVICOS = [
    {
        titulo: 'Sites & Landing Pages',
        descricao: 'Páginas rápidas, responsivas e otimizadas para conversão, vendas e captura de clientes.',
        icone: 'fa-solid fa-window-maximize',
    },
    {
        titulo: 'Sistemas Web Sob Medida',
        descricao: 'Plataformas completas com painéis administrativos, agendamentos, banco de dados e controle de acesso.',
        icone: 'fa-solid fa-layer-group',
    },
    {
        titulo: 'Desenvolvimento de APIs',
        descricao: 'Back-ends seguros e integrações eficientes com bancos de dados, gateways de pagamento e sistemas externos.',
        icone: 'fa-solid fa-server',
    },
    {
        titulo: 'Automações em Python',
        descricao: 'Scripts inteligentes, coleta de dados e rotinas automáticas para eliminar tarefas manuais e ganhar escala.',
        icone: 'fa-solid fa-robot',
    },
];

function getWhatsappLink(servico) {
    const mensagem = `Olá Mayckon! Vi seu portfólio e gostaria de saber mais sobre ${servico}.`;
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(mensagem)}`;
}

function Services({ level = 'h2' }) {
    return (
        <Section id='services'>
            <div className="container-servicos">
                <div className="title-servicos">
                    <SectionHeader
                        level={level}
                        subtitle="SERVIÇOS"
                        title="Soluções digitais que transformam ideias em resultados"
                        description="Do site institucional ao sistema sob medida: soluções que unem performance, design e conversão para o seu negócio."
                    />
                </div>
                <div className="services-group" id="servicesGroup">
                    {SERVICOS.map((servico) => (
                        <div className="service-card" key={servico.titulo}>
                            <div className="top">
                                <div className="card-icon fixed">
                                    <i className={servico.icone}></i>
                                </div>
                            </div>
                            <div className="center">
                                <h3>{servico.titulo}</h3>
                                <p>{servico.descricao}</p>
                            </div>
                            <div className="bottom">
                                <a
                                    href={getWhatsappLink(servico.titulo)}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="saiba-mais"
                                >
                                    Saiba mais <i className="fa-solid fa-arrow-right"></i>
                                </a>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </Section>
    )
}

export default Services
