import Section from '../../layout/Section.jsx';
import { Link, useLocation } from 'react-router-dom'
import './Footer.css'


function FooterPage() {

    const { pathname, hash } = useLocation();

    const getLinkClasses = (targetHash) => {
        if (pathname != '/') return 'section-link '


        const isCurrent =
            hash === targetHash ||
            (targetHash === '#home' && (hash === '' || hash === '#home'));

        return isCurrent ? 'section-link active' : 'section-link'

    }

    return (
        <Section id="footerPage">
            <div className="container-footer">
                <div className="card-info-footer">
                    <Link to='/#home' className='name-nav-footer' style={{ textDecoration: 'none' }}>
                        <div className="card-name-footer">
                            <h4>MD</h4>
                        </div>
                        <div className="name-footer">
                            <h3>Mayckon Duarte</h3>
                            <p>Desenvolvedor Full-Stack</p>
                        </div>
                    </Link>
                    <p>Criando experiências digitais com design e tecnologia.</p>
                </div>
                <div className="card-navigation-footer">
                    <div className="navegation">
                        <ul className="sections">
                            <li className="section-footer ">
                                <Link to='/#home' className={getLinkClasses('#home')}>Home</Link>
                            </li>
                            <li className="section-footer">
                                <Link to='/#services' className={getLinkClasses('#services')}>Serviços</Link>
                            </li>
                            <li className="section-footer">
                                <Link to='/#tecnologias' className={getLinkClasses('#tecnologias')}>Tecnologias</Link>
                            </li>
                            <li className="section-footer">
                                <Link to='/#sobre' className={getLinkClasses('#sobre')}>Sobre</Link>
                            </li>
                            <li className="section-footer">
                                <Link to='/#projetosDestaques' className={getLinkClasses('#projetosDestaques')}>Destaques</Link>
                            </li>
                            <li className="section-footer">
                                <Link to='/#feedback' className={getLinkClasses('#feedback')}>FeedBack</Link>
                            </li>
                        </ul>
                    </div>
                </div>
                <div className="card-dev" id='cardDev'>
                    <span className="links-span">
                        <a href="https://github.com/duartexwz" target="_blank" rel="noopener noreferrer" className="github-link"><i className="fa-brands fa-github"></i></a>
                    </span>
                    <span className="links-span">
                        <a href="https://linkedin.com/in/mayckon-dev" target="_blank" rel="noopener noreferrer" className="linkedin-link"><i className="fa-brands fa-linkedin"></i></a>
                    </span>
                    <span className="links-span">
                        <a href="https://instagram.com/duarteexl._" target="_blank" rel="noopener noreferrer" className="insta-link"><i className="fa-brands fa-instagram"></i></a>
                    </span>
                </div>
            </div>
            <div className="footer-bottom">
                <p>© {new Date().getFullYear()} Mayckon Duarte. Todos os direitos reservados.</p>
                <nav className="footer-legal-links" aria-label="Links legais">
                    <Link to="/politica-de-privacidade">Política de Privacidade</Link>
                    <Link to="/termos-de-uso">Termos de Uso</Link>
                </nav>
            </div>
        </Section>
    )
}

export default FooterPage
