import SectionHeader from '../../ui/SectionHeader/SectionHeader.jsx';
import tecnologias from '/src/data/tecnologias.json';
import Section from '../../layout/Section.jsx';
import { useState } from 'react';
import './Tecnologias.css';

function Tecnologias({ level = 'h2' }) {
    const categorias = ['Todas', ...new Set(tecnologias.map((t) => t.categoria))]
    const [categoriaAtiva, setCategoriaAtiva] = useState('Todas');

    const tecnologiasFiltradas = categoriaAtiva === 'Todas'
        ? tecnologias
        : tecnologias.filter((tech) => tech.categoria === categoriaAtiva)

    return (
        <Section id="tecnologias" >
            <div className="container-tecnologias">
                <div className="title-tecnologias">
                    <SectionHeader
                        level={level}
                        subtitle='TECNOLOGIAS'
                        title='Ferramentas que uso no dia a dia'
                        description='Stack que domino na prática, de interfaces em React a APIs em Python e bancos de dados PostgreSQL.'
                    />
                </div>
                <div className="filtros-tecnologias">
                    {categorias.map((categoria) => (
                        <span
                            key={categoria}
                            className={`filtro ${categoriaAtiva === categoria ? 'active-filter' : ''}`}
                            onClick={() => setCategoriaAtiva(categoria)}
                        >
                            {categoria}
                        </span>
                    ))}
                </div>
                <div className="tecnologias" id="tecnologiasGrid">
                    <div className="tech-card">
                        {tecnologiasFiltradas.map((tech) => (
                            <div className="tecnologia-card" key={tech.id}>
                                <div className="name-tech">
                                    <div className="name-sigla">
                                        <span id='initialTech'>{tech.sigla}</span>
                                    </div>
                                    <div className="name-title">
                                        <h4>{tech.nome}</h4>
                                        <p>{tech.categoria}</p>
                                    </div>
                                </div>
                                <div className="load-experience">
                                    <div className="barra">
                                        <div
                                            className="load-fill"
                                            style={{ width: `${tech.porcentagem}%` }}
                                        ></div>
                                    </div>
                                    <span>{tech.porcentagem}%</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </Section>
    )
}

export default Tecnologias
