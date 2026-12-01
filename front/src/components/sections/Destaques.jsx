import SectionHeader from '../ui/SectionHeader.jsx';
import Section from '../layout/Section.jsx';
import projetos from '/src/data/projetos.json';
import { useState } from 'react'


function Destaques() {
    const categoriaProjetos = ['Todas', ...new Set(projetos.map((p) => p.categoria))]
    const [categoriaProjetoAtiva, setCategoriaProjetoAtiva] = useState('Todas');

    const projetosDestaques = projetos.filter((project) => project.destaque === true)
    const destaquesFiltrados = categoriaProjetoAtiva === 'Todas'
        ? projetos
        : projetos.filter((project) => project.categoria === categoriaProjetoAtiva)
    return (
        <Section id='projetosDestaques'>
            <div className="container-projetos">
                <div className="title-projetos">

                    <SectionHeader
                        subtitle='PROJETOS'
                        title='Projetos em Destaque'
                        description='Uma sesão com meus trabalhos mais recentes. Clique para ver o estudo do caso completo.'
                    />
                    <div className="right">
                        <a id="verTodos" href='#' target='_self'>
                            Ver todos os projetos <i className='fa-solid fa-arrow-right'></i>
                        </a>
                    </div>
                </div>
                <div className="filter-projetos">
                    {categoriaProjetos.map((categoriaProjeto) => (
                        <span
                            key={categoriaProjeto}
                            className={`filtro ${categoriaProjetoAtiva === categoriaProjeto ? 'active-filter' : ''}`}
                            onClick={() => setCategoriaProjetoAtiva(categoriaProjeto)}
                        >
                            {categoriaProjeto}
                        </span>
                    ))}
                </div>
                <div className="container-destaques">
                    {destaquesFiltrados.slice(0, 4).map((projects) => (
                        <div className="destaque" key={projects.id}>
                            <div className="card-image">
                                <img src={projects.imagem} alt={`Capa do projeto ${projects.titulo}`} />
                            </div>

                            <div className="title-card">
                                <h3>{projects.titulo}</h3>
                                <p>{projects.subtitulo}</p>
                            </div>

                            <div className="tech-projects">
                                {projects.tecnologias.slice(0, 3).map((tech) => (
                                    <span key={tech} className="project-tech">
                                        {tech}
                                    </span>
                                ))}
                                {projects.tecnologias.length > 3 && (
                                    <span className="project-tech">+{projects.tecnologias.length - 3}</span>
                                )}
                            </div>

                            <div className="link-detalhe">
                                <a href={`https://mayckondev.vercel.app/${projects.nome}`}>
                                    Ver estudo de caso <i className="fa-solid fa-arrow-right"></i>
                                </a>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </Section>
    )
}

export default Destaques