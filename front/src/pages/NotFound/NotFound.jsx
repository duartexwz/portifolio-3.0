import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import projetos from '../../data/projetos.json';
import ProjetoCard from '../../components/ui/ProjetoCard/ProjetoCard.jsx';
import FooterPage from '../../components/ui/Footer/Footer.jsx';
import './NotFound.css';

function ProjetoNaoEncontrado({ slugBuscado }) {
    const [termo, setTermo] = useState('');
    const navigate = useNavigate();
    const paginaGenerica = !slugBuscado;
    const buscando = termo.trim().length > 0;

    const sugestoes = projetos
        .filter((item) => {
            if (!buscando) return item.destaque === true;
            const busca = termo.toLowerCase();
            return (
                item.titulo?.toLowerCase().includes(busca) ||
                item.categoria?.toLowerCase().includes(busca) ||
                item.tecnologias?.some((tech) => tech.toLowerCase().includes(busca))
            );
        })
        .slice(0, 3);

    return (
        <>
            <section className={`not-found-container ${buscando ? 'is-searching' : ''}`}>
                <div className={`not-found-header ${buscando ? 'is-searching' : ''}`}>
                    <span className="error-code">404 // ROTA_INVÁLIDA</span>
                    <h1>{paginaGenerica ? 'Página não encontrada' : 'Projeto não encontrado'}</h1>
                    <p>
                        {paginaGenerica ? (
                            <>
                                A página que você procura não existe ou foi movida. Volte para a
                                home ou explore os projetos abaixo.
                            </>
                        ) : (
                            <>
                                Não encontramos nenhum registro para{' '}
                                <code>/projetos/{slugBuscado}</code>. Ele pode ter sido movido,
                                renomeado ou o endereço foi digitado incorretamente.
                            </>
                        )}
                    </p>

                    <div className="not-found-actions">
                        <button onClick={() => navigate(-1)} className="btn-secundario">
                            <i className="fa-solid fa-arrow-left"></i> Voltar à página anterior
                        </button>
                        <Link to="/projetos" className="btn-primario">
                            Ver todos os projetos <i className="fa-solid fa-arrow-right"></i>
                        </Link>
                    </div>
                </div>

                <div className="not-found-search">
                    <label htmlFor="busca-rapida">Ou pesquise diretamente por nome ou tecnologia:</label>
                    <div className="search-input-wrapper">
                        <i className="fa-solid fa-magnifying-glass"></i>
                        <input
                            id="busca-rapida"
                            type="text"
                            placeholder="Ex: React, FastAPI, Agendamento..."
                            value={termo}
                            onChange={(e) => setTermo(e.target.value)}
                        />
                        {termo && (
                            <button
                                type="button"
                                className="clear-btn"
                                onClick={() => setTermo('')}
                                aria-label="Limpar busca"
                            >
                                <i className="fa-solid fa-xmark"></i>
                            </button>
                        )}
                    </div>
                </div>

                <div className="not-found-sugestoes">
                    <h3>
                        {termo.trim()
                            ? `Resultados para "${termo}" (${sugestoes.length})`
                            : 'Projetos em destaque'}
                    </h3>

                    {sugestoes.length > 0 ? (
                        <div className="sugestoes-grid">
                            {sugestoes.map((proj) => (
                                <ProjetoCard
                                    key={proj.id || proj.slug}
                                    titulo={proj.titulo}
                                    subtitulo={proj.subtitulo}
                                    imagem={proj.imagem}
                                    tecnologias={proj.tecnologias}
                                    slug={proj.slug}
                                    categoria={proj.categoria}
                                />
                            ))}
                        </div>
                    ) : (
                        <p className="sem-resultados">
                            Nenhum projeto corresponde a essa busca. Tente outra tecnologia.
                        </p>
                    )}
                </div>
            </section>
            <FooterPage />
        </>
    );
}

export default ProjetoNaoEncontrado;
