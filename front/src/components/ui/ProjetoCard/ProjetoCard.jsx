import { Link } from 'react-router-dom';
import './ProjetoCard.css';

function ProjetoCard({ titulo, subtitulo, imagem, tecnologias = [], slug, categoria }) {
    return (
        <div className="destaque">
            <div className="card-image">
                {categoria && (
                    <span className="badge-categoria">{categoria}</span>
                )}
                <img
                    src={imagem}
                    alt={`${titulo} — projeto desenvolvido por Mayckon Duarte`}
                    loading="lazy"
                    decoding="async"
                />
            </div>
            <div className="title-card">
                <h3>{titulo}</h3>
                <p>{subtitulo}</p>
            </div>
            <div className="tech-projects">
                {tecnologias.slice(0, 3).map((tech) => (
                    <span key={tech} className="project-tech">
                        {tech}
                    </span>
                ))}
                {tecnologias.length > 3 && (
                    <span className="project-tech">+{tecnologias.length - 3}</span>
                )}
            </div>
            <div className="link-detalhe">
                <Link to={`/projetos/${slug}`}>
                    Ver detalhes <i className="fa-solid fa-arrow-right"></i>
                </Link>
            </div>
        </div>
    );
}

export default ProjetoCard;
