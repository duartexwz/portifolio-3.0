import { useState, useEffect } from 'react';
import Section from '../Section.jsx';
import { Link, useLocation } from 'react-router-dom';
import './Navbar.css';

const NAV_ITEMS = [
    { label: 'Home', to: '/#home', hash: '#home', icon: 'fa-solid fa-house' },
    { label: 'Serviços', to: '/#services', hash: '#services', icon: 'fa-solid fa-layer-group' },
    { label: 'Tecnologias', to: '/#tecnologias', hash: '#tecnologias', icon: 'fa-solid fa-code' },
    { label: 'Sobre', to: '/#sobre', hash: '#sobre', icon: 'fa-solid fa-user' },
    { label: 'Destaques', to: '/#projetosDestaques', hash: '#projetosDestaques', icon: 'fa-solid fa-star' },
    { label: 'Feedback', to: '/#feedback', hash: '#feedback', icon: 'fa-solid fa-comment-dots' },
];

function NavBar() {
    const { pathname, hash } = useLocation();
    const currentRoute = `${pathname}${hash}`;
    const [openRoute, setOpenRoute] = useState(null);
    const menuOpen = openRoute === currentRoute;

    const getLinkClasses = (targetHash) => {
        if (pathname !== '/') return 'section-link';

        const isCurrent =
            hash === targetHash ||
            (targetHash === '#home' && (hash === '' || hash === '#home'));

        return isCurrent ? 'section-link active' : 'section-link';
    };

    const isRouteActive = (targetPath) => pathname === targetPath || pathname.startsWith(`${targetPath}/`);

    useEffect(() => {
        if (!menuOpen) return;

        const handleKeyDown = (e) => {
            if (e.key === 'Escape') setOpenRoute(null);
        };

        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = 'hidden';
        window.addEventListener('keydown', handleKeyDown);

        return () => {
            document.body.style.overflow = previousOverflow;
            window.removeEventListener('keydown', handleKeyDown);
        };
    }, [menuOpen]);

    const closeMenu = () => setOpenRoute(null);
    const toggleMenu = () => setOpenRoute((prev) => (prev === currentRoute ? null : currentRoute));

    const [darkMode, setDarkMode] = useState(() => {
        if (typeof window === 'undefined') return false;

        const saved = localStorage.getItem("theme");
        if (saved) return saved === "dark";

        return window.matchMedia("(prefers-color-scheme: dark)").matches;
    });

    useEffect(() => {
        const theme = darkMode ? "dark" : "light";
        document.documentElement.setAttribute("data-theme", theme);
        localStorage.setItem("theme", theme);
    }, [darkMode]);

    return (
        <>
            <Section id="nav">
                <nav className="nav-bar" aria-label="Navegação principal">
                    <Link to="/#home" className="name-nav" style={{ textDecoration: 'none' }}>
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
                            {NAV_ITEMS.map((item) => (
                                <li className="section-item" key={item.hash}>
                                    <Link to={item.to} className={getLinkClasses(item.hash)}>
                                        {item.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div className="button-cv">
                        <a
                            className="btn-curriculo download-curriculo"
                            href="/Curriculo-Mayckon-Duarte.pdf"
                            download="Curriculo-Mayckon-Duarte.pdf"
                        >
                            Baixar CV
                        </a>
                        <button
                            type="button"
                            className="theme"
                            onClick={() => setDarkMode((prev) => !prev)}
                            aria-label={darkMode ? 'Ativar tema claro' : 'Ativar tema escuro'}
                            aria-pressed={darkMode}
                            title={darkMode ? 'Ativar tema claro' : 'Ativar tema escuro'}
                        >
                            <i
                                className={`fa-solid ${darkMode ? 'fa-sun' : 'fa-moon'}`}
                                aria-hidden="true"
                            ></i>
                        </button>
                    </div>

                    <button
                        type="button"
                        className={`mobile-menu-toggle ${menuOpen ? 'is-open' : ''}`}
                        onClick={toggleMenu}
                        aria-label={menuOpen ? 'Fechar menu de navegação' : 'Abrir menu de navegação'}
                        aria-expanded={menuOpen}
                        aria-controls="mobile-drawer"
                    >
                        <i className={menuOpen ? 'fa-solid fa-xmark' : 'fa-solid fa-bars'} aria-hidden="true"></i>
                    </button>
                </nav>
            </Section>

            <div
                className={`mobile-drawer-backdrop ${menuOpen ? 'is-open' : ''}`}
                onClick={closeMenu}
                aria-hidden="true"
            />

            <aside
                id="mobile-drawer"
                className={`mobile-drawer ${menuOpen ? 'is-open' : ''}`}
                aria-hidden={!menuOpen}
                aria-label="Menu lateral"
            >
                <div className="mobile-drawer-header">
                    <Link to="/#home" className="mobile-drawer-brand" onClick={closeMenu}>
                        <div className="card-name">
                            <h4>MD</h4>
                        </div>
                        <div className="name">
                            <h3>Mayckon Duarte</h3>
                            <p>Desenvolvedor Full-Stack</p>
                        </div>
                    </Link>
                    <button
                        type="button"
                        className="mobile-drawer-close"
                        onClick={closeMenu}
                        aria-label="Fechar menu lateral"
                    >
                        <i className="fa-solid fa-xmark" aria-hidden="true"></i>
                    </button>
                </div>

                <div className="mobile-drawer-body">
                    <p className="mobile-drawer-label">Navegação</p>
                    <nav aria-label="Links das seções">
                        <ul className="mobile-drawer-list">
                            {NAV_ITEMS.map((item) => {
                                const isActive =
                                    pathname === '/' &&
                                    (hash === item.hash || (item.hash === '#home' && (hash === '' || hash === '#home')));
                                return (
                                    <li key={item.hash}>
                                        <Link
                                            to={item.to}
                                            className={`mobile-drawer-link ${isActive ? 'active' : ''}`}
                                            onClick={closeMenu}
                                        >
                                            <i className={item.icon} aria-hidden="true"></i>
                                            <span>{item.label}</span>
                                        </Link>
                                    </li>
                                );
                            })}
                        </ul>
                    </nav>

                    <div className="mobile-drawer-divider" />

                    <p className="mobile-drawer-label">Explorar</p>
                    <nav aria-label="Páginas">
                        <ul className="mobile-drawer-list">
                            <li>
                                <Link
                                    to="/projetos"
                                    className={`mobile-drawer-link ${isRouteActive('/projetos') ? 'active' : ''}`}
                                    onClick={closeMenu}
                                >
                                    <i className="fa-solid fa-folder-open" aria-hidden="true"></i>
                                    <span>Todos os Projetos</span>
                                </Link>
                            </li>
                            <li>
                                <Link
                                    to="/feedbacks"
                                    className={`mobile-drawer-link ${isRouteActive('/feedbacks') ? 'active' : ''}`}
                                    onClick={closeMenu}
                                >
                                    <i className="fa-solid fa-comments" aria-hidden="true"></i>
                                    <span>Feedbacks de Clientes</span>
                                </Link>
                            </li>
                        </ul>
                    </nav>
                </div>

                <div className="mobile-drawer-footer">
                    <a
                        className="mobile-drawer-cv"
                        href="/Curriculo-Mayckon-Duarte.pdf"
                        download="Curriculo-Mayckon-Duarte.pdf"
                        onClick={closeMenu}
                    >
                        <i className="fa-solid fa-download" aria-hidden="true"></i>
                        <span>Baixar Currículo (PDF)</span>
                    </a>

                    <div className="mobile-drawer-socials">
                        <a
                            href="https://github.com/duartexwz"
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="GitHub"
                        >
                            <i className="fa-brands fa-github"></i>
                        </a>
                        <a
                            href="https://linkedin.com/in/mayckon-dev"
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="LinkedIn"
                        >
                            <i className="fa-brands fa-linkedin"></i>
                        </a>
                        <a
                            href="https://instagram.com/duarteexl._"
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="Instagram"
                        >
                            <i className="fa-brands fa-instagram"></i>
                        </a>
                    </div>
                </div>
            </aside>
        </>
    );
}

export default NavBar;
