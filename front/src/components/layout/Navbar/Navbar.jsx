import Section from '../Section.jsx';
import { Link, useLocation } from 'react-router-dom';
import './Navbar.css';

function NavBar() {

    const { pathname, hash } = useLocation();

    const getLinkClasses = (targetHash) => {
        if (pathname !== '/home') return 'section-link';

        const isCurrent =
            hash === targetHash ||
            (targetHash === '#home' && (hash === '' || hash === '#home'));

        return isCurrent ? 'section-link active' : 'section-link';
    };
    return (
        <>
            <Section id="nav">
                <nav className="nav-bar">
                    <Link to='/#home' className='name-nav' style={{ textDecoration: 'none' }}>
                        <div className="card-name">
                            <h4>MD</h4>
                        </div>
                        <div className="name">
                            <h3>Mayckon Duarte</h3>
                            <p>Desenvolvedor Full-Stack</p>
                        </div>
                    </Link>

                    <div className="navegation">
                        <ul className="sections">
                            <li className="section-item ">
                                <Link to='/home#home' className={getLinkClasses('#home')}>Home</Link>
                            </li>
                            <li className="section-item">
                                <Link to='/home#services' className={getLinkClasses('#services')}>Serviços</Link>
                            </li>
                            <li className="section-item">
                                <Link to='/home#tecnologias' className={getLinkClasses('#tecnologias')}>Tecnologias</Link>
                            </li>
                            <li className="section-item">
                                <Link to='/home#sobre' className={getLinkClasses('#sobre')}>Sobre</Link>
                            </li>
                            <li className="section-item">
                                <Link to='/home#projetosDestaques' className={getLinkClasses('#projetosDestaques')}>Detaques</Link>
                            </li>
                            <li className="section-item">
                                <Link to='/home#feedback' className={getLinkClasses('#feedback')}>FeedBack</Link>
                            </li>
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
