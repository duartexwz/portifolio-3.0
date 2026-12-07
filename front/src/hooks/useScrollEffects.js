import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * Efeitos globais de scroll (revelação + parallax) usando GSAP + ScrollTrigger.
 *
 * - Roda em todas as rotas (recebe o pathname como dependência).
 * - Respeita `prefers-reduced-motion`.
 * - Recalcula ao trocar de rota e quando conteúdo assíncrono entra no DOM
 *   (ex.: feedbacks vindos do Supabase).
 */
export function useScrollEffects(dependencia) {
  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add('(prefers-reduced-motion: no-preference)', (mediaContext) => {
        const raiz = document.getElementById('page') || document.body;

        // Elementos observados durante esta execução. Um WeakSet evita
        // duplicar animações sem deixar atributos no DOM (StrictMode/rotas).
        const revelados = new WeakSet();
        const comParallax = new WeakSet();
        const semParallaxDireto = new WeakSet();
        const imagensObservadas = new WeakSet();

        let ativo = true;
        let refreshTimer = 0;
        let observer;

        const seletorReveal = [
          '.section-header',
          '.service-card',
          '.tecnologia-card',
          '.destaque',
          '.card-feedback',
          '.card-principal',
          '.adicionar-feedback',
          '.study-block',
          '.entrega-item',
          '.processo-card',
          '.resultado-card',
          '.ponto-dor',
          '.tela-card',
          '.projeto-principal',
          '.cta-conversar',
          '.feedback-featured-card',
          '.feedback-form-card',
          '.sidebar-card',
          '.pagination-link',
          '.card-info-footer',
          '.not-found-sugestoes',
        ].join(', ');

        // Camadas que já possuem transform no CSS e recebem a variável
        // --parallax-y (mantém o visual/rotação exatamente como estava).
        const camadasComVariavel = [
          { seletor: '.image-contain', forca: 24 },
          { seletor: '.image-sobre', forca: 24 },
          { seletor: '.card-desenho', forca: 24 },
        ];

        // Blocos que ganham um parallax sutil e direto.
        const camadasDiretas = [
          { seletor: '.title-servicos, .title-tecnologias, .title-projetos, .title-feedback', forca: 6 },
          { seletor: '.graphics, .graphics-projeto', forca: 8 },
          { seletor: '.card-avaliacao, .not-found-header', forca: 8 },
          { seletor: '.resumo-confianca', forca: 10 },
          { seletor: '.card-image-project', forca: 12 },
        ];

        function agendarRefresh() {
          window.clearTimeout(refreshTimer);
          refreshTimer = window.setTimeout(() => {
            if (ativo) ScrollTrigger.refresh();
          }, 100);
        }

        /**
         * Revela elementos quando entram na viewport com fade-in leve,
         * desabilitando CSS transitions apenas durante a animação.
         */
        function animarReveal(elementos) {
          const lista = Array.isArray(elementos) ? elementos : [elementos];
          if (!lista.length) return;

          const finalizar = () => {
            lista.forEach((el) => el.classList.remove('is-revealing'));
            if (ativo) {
              gsap.set(lista, { clearProps: 'transform,opacity,willChange' });
            }
          };

          lista.forEach((el) => el.classList.add('is-revealing'));
          gsap.set(lista, { willChange: 'transform, opacity' });

          gsap.to(lista, {
            opacity: 1,
            y: 0,
            duration: 0.6,
            ease: 'power2.out',
            stagger:
              lista.length > 1
                ? { amount: Math.min(lista.length * 0.055, 0.22), from: 'start' }
                : 0,
            force3D: true,
            overwrite: 'auto',
            onComplete: finalizar,
            onInterrupt: finalizar,
          });
        }

        function iniciarReveals() {
          const novos = gsap
            .utils.toArray(seletorReveal, raiz)
            .filter((el) => !revelados.has(el));

          if (!novos.length) return false;

          novos.forEach((el) => revelados.add(el));

          // Mede antes de aplicar o estado inicial para não considerar o
          // deslocamento do próprio reveal.
          const alturaViewport = window.innerHeight;
          const abaixo = [];

          novos.forEach((el) => {
            const topo = el.getBoundingClientRect().top;

            // Tudo que já está visível na tela inicial (inclusive elementos
            // parcialmente acima do topo) permanece visível: o conteúdo above
            // the fold não pode depender de scroll nem de JavaScript para
            // aparecer (Googlebot, LCP e usuários com JS lento).
            if (topo <= alturaViewport) return;

            abaixo.push(el);
          });

          if (!abaixo.length) return true;

          abaixo.forEach((el) => el.classList.add('is-revealing'));

          gsap.set(abaixo, {
            opacity: 0,
            y: 10,
          });

          ScrollTrigger.batch(abaixo, {
            interval: 0.05,
            start: 'top 92%',
            once: true,
            onEnter: (batch) => animarReveal(batch),
          });

          return true;
        }

        function iniciarParallaxVariavel() {
          let criou = false;

          camadasComVariavel.forEach(({ seletor, forca }) => {
            gsap.utils.toArray(seletor, raiz).forEach((el) => {
              if (comParallax.has(el)) return;
              comParallax.add(el);

              gsap.fromTo(
                el,
                { '--parallax-y': `${forca}px` },
                {
                  '--parallax-y': `${-forca}px`,
                  ease: 'none',
                  scrollTrigger: {
                    trigger: el,
                    start: 'top bottom',
                    end: 'bottom top',
                    scrub: 0.65,
                    invalidateOnRefresh: true,
                  },
                }
              );

              criou = true;
            });
          });

          return criou;
        }

        function iniciarParallaxDireto() {
          let criou = false;

          camadasDiretas.forEach(({ seletor, forca }) => {
            gsap.utils.toArray(seletor, raiz).forEach((el) => {
              if (semParallaxDireto.has(el)) return;
              semParallaxDireto.add(el);

              gsap.fromTo(
                el,
                { y: forca },
                {
                  y: -forca,
                  ease: 'none',
                  force3D: true,
                  scrollTrigger: {
                    trigger: el,
                    start: 'top bottom',
                    end: 'bottom top',
                    scrub: 0.65,
                    invalidateOnRefresh: true,
                  },
                }
              );

              criou = true;
            });
          });

          return criou;
        }

        function observarImagens() {
          gsap.utils.toArray('img', raiz).forEach((img) => {
            if (imagensObservadas.has(img)) return;
            imagensObservadas.add(img);

            if (img.complete) return;

            const aoCarregar = () => agendarRefresh();
            img.addEventListener('load', aoCarregar, { once: true });
            img.addEventListener('error', aoCarregar, { once: true });
          });
        }

        function sincronizarNovosElementos(deveAgendarRefresh = true) {
          const revelou = iniciarReveals();
          const criouParallaxVariavel = iniciarParallaxVariavel();
          const criouParallaxDireto = iniciarParallaxDireto();

          observarImagens();

          if (deveAgendarRefresh && (revelou || criouParallaxVariavel || criouParallaxDireto)) {
            agendarRefresh();
          }
        }

        ScrollTrigger.config({ ignoreMobileResize: true });

        sincronizarNovosElementos(false);
        ScrollTrigger.refresh();

        const atualizarComContexto = mediaContext.add(null, () => {
          if (!ativo) return;
          sincronizarNovosElementos(true);
        });

        observer = new MutationObserver((mutacoes) => {
          const adicionouElementos = mutacoes.some(
            (mutacao) =>
              mutacao.addedNodes &&
              Array.from(mutacao.addedNodes).some((node) => node.nodeType === 1)
          );

          if (!adicionouElementos) return;

          atualizarComContexto();
        });

        observer.observe(raiz, { childList: true, subtree: true });

        const aoCarregarJanela = () => agendarRefresh();
        window.addEventListener('load', aoCarregarJanela, { once: true });

        if (document.fonts?.ready) {
          document.fonts.ready.then(() => {
            if (ativo) agendarRefresh();
          });
        }

        return () => {
          ativo = false;
          window.clearTimeout(refreshTimer);
          observer?.disconnect();
          window.removeEventListener('load', aoCarregarJanela);
          raiz.querySelectorAll('.is-revealing').forEach((el) => el.classList.remove('is-revealing'));
        };
      });

      return () => mm.revert();
    },
    { dependencies: [dependencia], revertOnUpdate: true }
  );
}
