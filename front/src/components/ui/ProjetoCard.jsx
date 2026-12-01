

function ProjetoCard({titulo, subtitulo, imagem, tecnologias = [], nome, slug, categoria}) {
    const linkSlug = slug || nome;
    return (
        <>
            <div className="destaque">
                <div className="card-image">
                    {categoria && (
                        <span className="badge-categoria">{categoria}</span>
                    )}
                    <img src={imagem} alt={titulo} />
                </div>
                <div className="title-card">
                    <h3>{titulo}</h3>
                    <p>{subtitulo}</p>
                </div>
                <div className="tech-projects">
                    {tecnologias.slice(0, 3).map((tech) => (
                        <span key={tech} className='project-tech'>
                            {tech}
                        </span>
                    ))}
                    {tecnologias.length > 3 && (
                        <span className='project-tech'>+{tecnologias.length - 3}</span>
                    )}
                </div>
                <div className="link-detalhe">
                    <a href={`/projetos/${linkSlug}`} target='_self'>
                        Ver detalhes <i className='fa-solid fa-arrow-right'></i>
                    </a>
                </div>
                
            </div>
        </>
    )
}
export default ProjetoCard