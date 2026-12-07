import SectionHeader from '../../components/ui/SectionHeader/SectionHeader.jsx';
import Section from '../../components/layout/Section.jsx';
import projetos from '../../data/projetos.json';
import ProjetoCard from '../../components/ui/ProjetoCard/ProjetoCard.jsx';
import CardContato from '../../components/ui/CardContato/CardContato.jsx';
import Breadcrumb from '../../components/ui/Breadcrumb/Breadcrumb.jsx';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import FooterPage from '../../components/ui/Footer/Footer.jsx';
import './Projetos.css';

function Projetos() {
    const categoriaProjetos = ['Todas', ...new Set(projetos.map((p) => p.categoria))];
    const [categoriaProjetoAtiva, setCategoriaProjetoAtiva] = useState('Todas');
    const [busca, setBusca] = useState('');

    const projetosFiltrados = projetos.filter((project) => {
        const bateCategoria =
            categoriaProjetoAtiva === 'Todas' || project.categoria === categoriaProjetoAtiva;

        const termo = busca.toLowerCase().trim();
        const bateBusca =
            !termo ||
            project.titulo.toLowerCase().includes(termo) ||
            project.subtitulo.toLowerCase().includes(termo) ||
            project.tecnologias.some((tech) => tech.toLowerCase().includes(termo));

        return bateCategoria && bateBusca;
    });

    const mostrarPrincipal = categoriaProjetoAtiva === 'Todas' && busca.trim() === '';

    const projetoPrincipal = mostrarPrincipal ? projetosFiltrados.find((p) => p.principal === true) : null;

    const projetosGrade = mostrarPrincipal ? projetosFiltrados.filter((p) => p.id != projetoPrincipal.id) : projetosFiltrados;
    return (
        <>
            <Section id="projetos">
                <div className="container-projetos">
                    <div className="title-projetos">
                        <div className="left">
                            <Breadcrumb
                                items={[
                                    { label: 'Início', path: '/' },
                                    { label: 'Projetos' }
                                ]}
                            ></Breadcrumb>
                            <SectionHeader
                                level="h1"
                                subtitle='PROJETOS'
                                title='Projetos em Destaque'
                                description='Aplicativos, sites e sistemas que desenhei e desenvolvi, do primeiro wireframe até o produto no ar.'
                            />
                        </div>

                        <div className="right">
                            <div className="graphics">
                                <div id='graphic1' className='graphic'>
                                    <p>PROJETOS</p>
                                    <h5>{projetos.length}</h5>
                                </div>
                                <div id='graphic2' className='graphic'>
                                    <p>EM PRODUÇÃO</p>
                                    <h5>{projetos.filter((project) => project.status === 'Em produção').length}</h5>
                                </div>
                                <div id='graphic3' className='graphic'>
                                    <p>DESDE</p>
                                    <h5>2026</h5>
                                </div>
                                <div id='graphic4' className='graphic'>
                                    <p>ATUAÇÃO</p>
                                    <h5>UI/UX & Desenvolvimento Web</h5>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="search">
                        <div className="span-categorias">
                            {categoriaProjetos.map((categoria) => (
                                <span
                                    key={categoria}
                                    className={`filtro ${categoriaProjetoAtiva === categoria ? 'active-filter' : ''}`}
                                    onClick={() => setCategoriaProjetoAtiva(categoriaProjetoAtiva === categoria ? 'Todas' : categoria)}
                                >
                                    <p>{categoria}</p>
                                    <p className={`quantidade ${categoriaProjetoAtiva === categoria ? 'active-quantidade' : ''}`}>
                                        {categoria === 'Todas'
                                            ? projetos.length
                                            : projetos.filter((project) => project.categoria === categoria).length}
                                    </p>
                                </span>
                            ))}
                        </div>
                        <div className="search-bar">
                            <input
                                type="text"
                                className="search-input"
                                placeholder="Pesquisar projetos..."
                                value={busca}
                                onChange={(e) => setBusca(e.target.value)}
                            />
                            <button type="submit" className="search-button">
                                <i className="fa-solid fa-magnifying-glass"></i>
                            </button>
                        </div>
                    </div>
                    <div className="container-projeto-principal">
                        <p className="total-projetos">{projetosFiltrados.length} Projetos</p>
                        {projetoPrincipal && (
                            <div className="projeto-principal">
                                <div className="principal-imagem">
                                    <span className="badge-categoria">{projetoPrincipal.categoria}</span>
                                    <img
                                        src={projetoPrincipal.imagem}
                                        alt={`${projetoPrincipal.titulo} — projeto desenvolvido por Mayckon Duarte`}
                                        loading="eager"
                                        decoding="async"
                                    />
                                </div>

                                <div className="principal-info">
                                    <div>
                                        <h2>{projetoPrincipal.titulo}</h2>
                                        <p>{projetoPrincipal.subtitulo}</p>

                                        <div className="tech-projects">
                                            {projetoPrincipal.tecnologias.slice(0, 4).map((tech) => (
                                                <span key={tech} className="project-tech">{tech}</span>
                                            ))}
                                        </div>
                                    </div>

                                    <div className="principal-footer">
                                        <span className="status-projeto"><p id="circle">●</p>
                                            {projetoPrincipal.status}</span>
                                        <Link to={`/projetos/${projetoPrincipal.slug}`}>
                                            Ver projeto <i className="fa-solid fa-arrow-right"></i>
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                    <div className="content-projetos">

                        {projetosGrade.map((projeto) => (
                            <ProjetoCard
                                key={projeto.id}
                                titulo={projeto.titulo}
                                subtitulo={projeto.subtitulo}
                                imagem={projeto.imagem}
                                tecnologias={projeto.tecnologias}
                                status={projeto.status}
                                slug={projeto.slug}
                                categoria={projeto.categoria}
                            />
                        ))}
                    </div>
                    <CardContato />
                </div>
            </Section>
            <FooterPage />
        </>

    )
}

export default Projetos
