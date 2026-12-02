import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

export default function ScrollToHash() {
    const { pathname, hash } = useLocation();

    useEffect(() => {
        if (hash) {
            const targetId = hash.replace('#', '');
            const timer = setTimeout(() => {
                const element = document.getElementById(targetId);
                if (element) {
                    element.scrollIntoView({ behavior: 'smooth' });
                }
            }, 50);

            return () => clearTimeout(timer);
        }

        window.scrollTo({ top: 100, left: 0, behavior: 'smooth' });
    }, [pathname, hash]);

    return null;
}