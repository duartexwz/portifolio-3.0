import Section from './Section.jsx';
function NavBar() {
    return (
        <>
            <Section id="nav">
                <nav className="nav-bar">
                    <div className="name-nav">
                        <div className="card-name">
                            <h4>MD</h4>
                        </div>
                        <div className="name">
                            <h3>Mayckon Duarte</h3>
                            <p>Desenvolvedor Full-Stack</p>
                        </div>
                    </div>
                    <div className="navegation">
                        <ul className="sections">
                            <li className="section-item "> <a href="#home" className='section-link active'>Home</a></li>
                            <li className="section-item"> <a href="#sobre" className='section-link'>Sobre mim</a></li>
                            <li className="section-item"> <a href="#tecnologias" className='section-link'>Tecnologias</a></li>
                            <li className="section-item"> <a href="#projetosDestaques" className='section-link'>Projetos</a></li>
                            <li className="section-item"> <a href="#contato" className='section-link'>Contato</a></li>
                        </ul>
                    </div>
                    <div className="button-cv">
                        <button className="btn-curriculo"> <a className='download-curriculo' href="/Curriculo-Mayckon-Duarte.pdf" download='Curriculo-Mayckon-Duarte.pdf'>Baixar CV</a></button>
                    </div>
                </nav>
            </Section>

        </>
    )
}

export default NavBar