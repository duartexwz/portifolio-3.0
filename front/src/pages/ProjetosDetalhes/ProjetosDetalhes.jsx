import Breadcrumb from "../../components/ui/Breadcrumb/Breadcrumb.jsx";
import CardContato from "../../components/ui/CardContato/CardContato.jsx";
import Section from "../../components/layout/Section.jsx";
import SectionHeader from "../../components/ui/SectionHeader/SectionHeader.jsx";
import ProjetoCard from "../../components/ui/ProjetoCard/ProjetoCard.jsx";
import projetos from '../../data/projetos.json';
import { useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import ProjetoNaoEncontrado from '../NotFound/NotFound.jsx';
import './ProjetosDetalhes.css';

function ProjetosDetalhes() {
    const { slug } = useParams();

    useEffect(() => {
        window.scrollTo(0, 0);
    }, [slug]);

    const currentIndex = projetos.findIndex((item) => item.slug === slug);
    const projeto = currentIndex !== -1 ? projetos[currentIndex] : null;

    if (!projeto) {
        return <ProjetoNaoEncontrado slugBuscado={slug} />;
    }

    const projetoAnterior = currentIndex > 0 ? projetos[currentIndex - 1] : null;
    const proximoProjeto = currentIndex < projetos.length - 1 ? projetos[currentIndex + 1] : null;

    const outrosProjetos = projetos
        .filter((item) => item.slug !== slug)
        .slice(0, 3);

    const pontosDor = Array.isArray(projeto.problema?.pontosDor)
        ? projeto.problema.pontosDor
        : projeto.problema?.pontosDor
            ? [projeto.problema.pontosDor]
            : [];

    const entregas = Array.isArray(projeto.solucao?.entregas)
        ? projeto.solucao.entregas
        : projeto.solucao?.entregas
            ? [projeto.solucao.entregas]
            : [];

    const linkProducao = projeto.links?.producao || projeto.producao || '';
    const linkGithub =
        projeto.links?.repositorio ||
        projeto.links?.github ||
        projeto.repositorio ||
        projeto.github ||
        '';
    const linkFigma = projeto.links?.figma || projeto.figma || '';

    return (
        <Section id="projetosDetalhes">
            <div className="container-projetos">
                <div className="title-projetos-detalhes">
                    <Breadcrumb
                        items={[
                            { label: 'Início', path: '/' },
                            { label: 'Projetos', path: '/projetos' },
                            { label: projeto.titulo }
                        ]}
                    />
                    {projeto.categoria && (
                        <span className="badge-categoria" id="badgeCategoriaProjetos">
                            {projeto.categoria}
                        </span>
                    )}
                    <SectionHeader
                        level="h1"
                        subtitle="DETALHES DO PROJETO"
                        title={projeto.titulo}
                        description={projeto.resumo || projeto.subtitulo}
                    />
                </div>

                {(linkProducao || linkGithub || linkFigma) && (
                    <div className="links-button">
                        {linkProducao && (
                            <a
                                href={linkProducao}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="producao"
                            >
                                Ver em produção
                                <i className="fa-solid fa-arrow-right"></i>
                            </a>
                        )}
                        {linkGithub && (
                            <a
                                href={linkGithub}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="github"
                            >
                                Código no GitHub
                                <i className="fa-brands fa-github"></i>
                            </a>
                        )}
                        {linkFigma && (
                            <a
                                href={linkFigma}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="figma"
                            >
                                Protótipo no Figma
                                <i className="fa-brands fa-figma"></i>
                            </a>
                        )}
                    </div>
                )}

                <div className="graphics-projeto">
                    <div id="graphicProjeto1" className="graphic-projeto">
                        <div className="graphic-card">
                            <p>CLIENTE</p>
                            <h5>{projeto.cliente || 'Projeto Autoral'}</h5>
                        </div>
                    </div>
                    <div id="graphicProjeto2" className="graphic-projeto">
                        <div className="graphic-card">
                            <p>ANO</p>
                            <h5>{projeto.ano || '2026'}</h5>
                        </div>
                    </div>
                    <div id="graphicProjeto3" className="graphic-projeto">
                        <div className="graphic-card">
                            <p>DURAÇÃO</p>
                            <h5>{projeto.duracao || '—'}</h5>
                        </div>
                    </div>
                    <div id="graphicProjeto4" className="graphic-projeto">
                        <div className="graphic-card" id="right4">
                            <p>MEU PAPEL</p>
                            <h5>{projeto.papel || 'Full Stack'}</h5>
                        </div>
                    </div>
                </div>
            </div>

            <div className="card-image-project">
                <div className="imagem-card">
                    <img
                        src={projeto.imagem}
                        alt={`${projeto.titulo} — capa do estudo de caso`}
                        className="image-capa"
                        fetchPriority="high"
                        decoding="async"
                    />
                </div>
            </div>

            <div className="content-projetos-detalhes">
                <div className="informations">
                    {projeto.problema && (
                        <div className="study-block">
                            <div className="content-informations-project">
                                <div className="title-informations">
                                    <p id="subtitle">01</p>
                                    <h3>O problema</h3>
                                    <p>{projeto.problema.descricao}</p>
                                </div>
                            </div>

                            {pontosDor.length > 0 && (
                                <div className="pontos-dor">
                                    {pontosDor.map((ponto, index) => (
                                        <div key={index} className="ponto-dor">
                                            <i className="fa-solid fa-circle-exclamation"></i>
                                            <h5>{ponto}</h5>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    )}
                    {projeto.solucao && (
                        <div className="study-block">
                            <div className="title-informations">
                                <p id="subtitle">02</p>
                                <h3>A solução</h3>
                                <p>{projeto.solucao.descricao}</p>
                            </div>

                            {entregas.length > 0 && (
                                <div className="pontos-entrega">
                                    <ul className="entregas-grid">
                                        {entregas.map((entrega, index) => (
                                            <li key={index} className="entrega-item">
                                                <span className="check-icon">
                                                    <i className="fa-solid fa-check"></i>
                                                </span>
                                                <span>{entrega}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            )}
                        </div>
                    )}

                    {projeto.processo?.length > 0 && (
                        <div className="study-block">
                            <div className="title-informations">
                                <p id="subtitle">03</p>
                                <h3>Processo de desenvolvimento</h3>
                                {projeto.processoDescricao && (
                                    <p>{projeto.processoDescricao}</p>
                                )}
                            </div>

                            <div className="processo-grid">
                                {projeto.processo.map((etapa, index) => (
                                    <div key={index} className="processo-card">
                                        <span className="processo-step">0{index + 1}</span>
                                        <h5>{etapa.titulo || etapa}</h5>
                                        {etapa.descricao && <p>{etapa.descricao}</p>}
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {projeto.telas?.length > 0 && (
                        <div className="study-block">
                            <div className="title-informations">
                                <p id="subtitle">04</p>
                                <h3>Telas e interfaces</h3>
                                {projeto.telasDescricao && (
                                    <p>{projeto.telasDescricao}</p>
                                )}
                            </div>

                            <div className="telas-grid">
                                {projeto.telas.map((tela, index) => (
                                    <figure key={index} className="tela-card">
                                        <img
                                            src={tela.imagem || tela}
                                            alt={tela.legenda || `${projeto.titulo} — tela ${index + 1}`}
                                            loading="lazy"
                                            decoding="async"
                                        />
                                        {tela.legenda && (
                                            <figcaption>{tela.legenda}</figcaption>
                                        )}
                                    </figure>
                                ))}
                            </div>

                            {linkFigma && (
                                <a
                                    href={linkFigma}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="link-figma-full"
                                >
                                    Abrir protótipo completo no Figma
                                    <i className="fa-solid fa-arrow-right"></i>
                                </a>
                            )}
                        </div>
                    )}

                    {projeto.resultados?.length > 0 && (
                        <div className="study-block">
                            <div className="title-informations">
                                <p id="subtitle">05</p>
                                <h3>Resultados</h3>
                            </div>

                            <div className="resultados-grid">
                                {projeto.resultados.map((res, index) => (
                                    <div key={index} className="resultado-card">
                                        <h4>{res.valor}</h4>
                                        <p>{res.label}</p>
                                    </div>
                                ))}
                            </div>

                            {projeto.depoimento && (
                                <blockquote className="projeto-depoimento">
                                    <p>"{projeto.depoimento.texto}"</p>
                                    <footer>
                                        <strong>{projeto.depoimento.autor}</strong>
                                        {projeto.depoimento.cargo && (
                                            <span> — {projeto.depoimento.cargo}</span>
                                        )}
                                    </footer>
                                </blockquote>
                            )}
                        </div>
                    )}
                </div>

                <aside className="sidebar-detalhes">
                    {projeto.tecnologias?.length > 0 && (
                        <div className="sidebar-card">
                            <h4>Tecnologias usadas</h4>
                            <div className="sidebar-techs">
                                {projeto.tecnologias.map((tech) => (
                                    <span key={tech} className="project-tech">
                                        {tech}
                                    </span>
                                ))}
                            </div>
                        </div>
                    )}

                    {(linkProducao || linkGithub || linkFigma) && (
                        <div className="sidebar-card">
                            <h4>Links do projeto</h4>
                            <ul className="sidebar-links">
                                {linkProducao && (
                                    <li>
                                        <a href={linkProducao} target="_blank" rel="noopener noreferrer">
                                            <span><i className="fa-solid fa-globe"></i> Site em produção</span>
                                            <i className="fa-solid fa-arrow-up-right-from-square"></i>
                                        </a>
                                    </li>
                                )}
                                {linkGithub && (
                                    <li>
                                        <a href={linkGithub} target="_blank" rel="noopener noreferrer">
                                            <span><i className="fa-brands fa-github"></i> Repositório</span>
                                            <i className="fa-solid fa-arrow-up-right-from-square"></i>
                                        </a>
                                    </li>
                                )}
                                {linkFigma && (
                                    <li>
                                        <a href={linkFigma} target="_blank" rel="noopener noreferrer">
                                            <span><i className="fa-brands fa-figma"></i> Protótipo Figma</span>
                                            <i className="fa-solid fa-arrow-up-right-from-square"></i>
                                        </a>
                                    </li>
                                )}
                            </ul>
                        </div>
                    )}

                    <div className="sidebar-card">
                        <h4>Informações</h4>
                        <dl className="sidebar-info-list">
                            <div>
                                <dt>Status</dt>
                                <dd className="status-badge">
                                    <span className="status-dot"></span>
                                    {projeto.status || 'Em produção'}
                                </dd>
                            </div>
                            {projeto.plataforma && (
                                <div>
                                    <dt>Plataforma</dt>
                                    <dd>{projeto.plataforma}</dd>
                                </div>
                            )}
                            {projeto.equipe && (
                                <div>
                                    <dt>Equipe</dt>
                                    <dd>{projeto.equipe}</dd>
                                </div>
                            )}
                            {projeto.metodologia && (
                                <div>
                                    <dt>Metodologia</dt>
                                    <dd>{projeto.metodologia}</dd>
                                </div>
                            )}
                        </dl>
                    </div>
                </aside>
            </div>

            <CardContato />

            {outrosProjetos.length > 0 && (
                <div className="outros-projetos-section">
                    <div className="outros-projetos-header">
                        <h3>Outros projetos</h3>
                        <Link to="/projetos" className="ver-todos-link">
                            Ver todos <i className="fa-solid fa-arrow-right"></i>
                        </Link>
                    </div>

                    <div className="outros-projetos-grid">
                        {outrosProjetos.map((item) => (
                            <ProjetoCard
                                key={item.id || item.slug}
                                titulo={item.titulo}
                                subtitulo={item.subtitulo}
                                imagem={item.imagem}
                                tecnologias={item.tecnologias}
                                slug={item.slug}
                                categoria={item.categoria}
                            />
                        ))}
                    </div>
                </div>
            )}

            <nav className="projeto-pagination" aria-label="Navegação entre projetos">
                {projetoAnterior ? (
                    <Link to={`/projetos/${projetoAnterior.slug}`} className="pagination-link prev">
                        <i className="fa-solid fa-arrow-left"></i>
                        <div>
                            <span>Projeto anterior</span>
                            <strong>{projetoAnterior.titulo}</strong>
                        </div>
                    </Link>
                ) : (
                    <div />
                )}

                {proximoProjeto && (
                    <Link to={`/projetos/${proximoProjeto.slug}`} className="pagination-link next">
                        <div>
                            <span>Próximo projeto</span>
                            <strong>{proximoProjeto.titulo}</strong>
                        </div>
                        <i className="fa-solid fa-arrow-right"></i>
                    </Link>
                )}
            </nav>
        </Section >
    );
}

export default ProjetosDetalhes;
