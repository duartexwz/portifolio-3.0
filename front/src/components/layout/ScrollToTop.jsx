import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

function ScrollToTop() {
    const { pathname, hash } = useLocation();

    useEffect(() => {
        // Com hash a rolagem é responsabilidade do ScrollToHash; rolar para
        // o topo aqui competiria com a navegação para a seção.
        if (hash) return;

        window.scrollTo({
            top: 0,
            left: 0,
            behavior: 'instant',
        });
    }, [pathname, hash]);

    return null;
}

export default ScrollToTop;
