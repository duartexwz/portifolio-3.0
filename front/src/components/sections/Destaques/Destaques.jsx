import SectionHeader from '../../ui/SectionHeader/SectionHeader.jsx';
import Section from '../../layout/Section.jsx';
import projetos from '/src/data/projetos.json';
import ProjetoCard from '../../ui/ProjetoCard/ProjetoCard.jsx';
import { Link } from 'react-router-dom';
import { useState } from 'react';
import './Destaques.css';


function Destaques({ level = 'h2' }) {
    const categoriaProjetos = ['Todas', ...new Set(projetos.map((p) => p.categoria))]
    const [categoriaProjetoAtiva, setCategoriaProjetoAtiva] = useState('Todas');

    const destaquesFiltrados = projetos
        .filter((p) => p.destaque === true)
        .filter((p) => p.categoria === categoriaProjetoAtiva || categoriaProjetoAtiva === 'Todas')
        .slice(0, 4);
    return (
        <Section id='projetosDestaques'>
            <div className="container-projetos">
                <div className="title-projetos">

                    <SectionHeader
                        level={level}
                        subtitle='PROJETOS'
                        title='Projetos em Destaque'
                        description='Uma seção com meus trabalhos mais recentes. Clique para ver o estudo de caso completo.'
                    />
                    <div className="right">
                        <Link id="verTodos" to='/projetos'>
                            Ver todos os projetos <i className='fa-solid fa-arrow-right'></i>
                        </Link>
                    </div>
                </div>
                <div className="filter-projetos">
                    {categoriaProjetos.map((categoriaProjeto) => (
                        <span
                            key={categoriaProjeto}
                            className={`filtro ${categoriaProjetoAtiva === categoriaProjeto ? 'active-filter' : ''}`}
                            onClick={() => setCategoriaProjetoAtiva(categoriaProjetoAtiva === categoriaProjeto ? 'Todas' : categoriaProjeto)}
                        >
                            {categoriaProjeto}
                        </span>
                    ))}
                </div>
                <div className="container-destaques">
                    {destaquesFiltrados.map((projeto) => (
                        <ProjetoCard
                            key={projeto.id}
                            titulo={projeto.titulo}
                            subtitulo={projeto.subtitulo}
                            imagem={projeto.imagem}
                            tecnologias={projeto.tecnologias}
                            status={projeto.status}
                            slug={projeto.slug}
                        />
                    ))}

                </div>
            </div>
        </Section>
    )
}

export default Destaques
