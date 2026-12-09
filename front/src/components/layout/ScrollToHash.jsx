import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';

// Quanto tempo esperar o conteúdo da home montar antes de desistir.
const MAX_WAIT_MS = 1500;
const FALLBACK_OFFSET = 80;
const TOLERANCE = 2;

/**
 * Posição do topo do alvo descontando a navbar fixa, para o título da
 * seção não ficar escondido atrás dela.
 */
function getTargetTop(id) {
    const element = document.getElementById(id);
    if (!element) return null;

    const nav = document.getElementById('nav');
    const offset = nav ? Math.round(nav.getBoundingClientRect().height) + 10 : FALLBACK_OFFSET;

    return Math.max(0, Math.round(element.getBoundingClientRect().top + window.scrollY - offset));
}

function scrollToTarget(id, behavior) {
    const top = getTargetTop(id);
    if (top === null) return false;

    window.scrollTo({ top, left: 0, behavior });
    return true;
}

function correctTarget(id) {
    const top = getTargetTop(id);
    if (top === null) return;
    if (Math.abs(window.scrollY - top) <= TOLERANCE) return;

    window.scrollTo({ top, left: 0, behavior: 'instant' });
}

export default function ScrollToHash() {
    const { pathname, hash, key } = useLocation();
    const previousPathname = useRef(pathname);

    useEffect(() => {
        const routeChanged = previousPathname.current !== pathname;
        previousPathname.current = pathname;

        if (!hash) return undefined;

        const targetId = decodeURIComponent(hash.slice(1));
        // Ao vir de outra página o conteúdo ainda está sendo montado/medido:
        // rola de forma instantânea e confirma a posição depois. Na mesma
        // página mantém a animação suave.
        const smooth = !routeChanged;
        const startedAt = window.performance.now();
        const timers = [];
        let frame = 0;
        let cancelled = false;

        const stop = () => {
            cancelled = true;
            window.cancelAnimationFrame(frame);
            timers.forEach((timer) => window.clearTimeout(timer));
            timers.length = 0;
            window.removeEventListener('wheel', stop);
            window.removeEventListener('touchstart', stop);
            window.removeEventListener('pointerdown', stop);
            window.removeEventListener('keydown', stop);
        };

        const waitForTarget = () => {
            if (cancelled) return;

            if (scrollToTarget(targetId, smooth ? 'smooth' : 'instant')) {
                if (!smooth) {
                    // Conteúdo assíncrono (feedbacks), imagens e o refresh do
                    // ScrollTrigger podem deslocar a seção depois da rolagem.
                    [120, 400, 900].forEach((delay) => {
                        timers.push(
                            window.setTimeout(() => {
                                if (cancelled) return;
                                correctTarget(targetId);
                            }, delay)
                        );
                    });
                }
                return;
            }

            // O elemento pode ainda não existir (ex.: vindo de /projetos ou
            // /feedbacks antes da home terminar de montar).
            if (window.performance.now() - startedAt < MAX_WAIT_MS) {
                frame = window.requestAnimationFrame(waitForTarget);
                return;
            }

            // Hash inválido ou conteúdo que não montou: pelo menos não deixa
            // a página na posição de rolagem da rota anterior.
            window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
        };

        // Tenta já no commit atual para evitar um frame na posição antiga;
        // se o elemento ainda não existir, continua tentando nos frames.
        waitForTarget();

        // Não brigar com o usuário se ele começar a rolar manualmente.
        window.addEventListener('wheel', stop, { passive: true });
        window.addEventListener('touchstart', stop, { passive: true });
        window.addEventListener('pointerdown', stop);
        window.addEventListener('keydown', stop);

        return stop;
    }, [pathname, hash, key]);

    return null;
}
