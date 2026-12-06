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
        let mutationTimer = 0;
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
          { seletor: '.image-contain', forca: 32 },
          { seletor: '.image-sobre', forca: 32 },
          { seletor: '.card-desenho', forca: 32 },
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
          }, 40);
        }

        /**
         * Revela elementos quando entram na viewport, desabilitando
         * temporariamente CSS transitions para evitar lag/conflito com GSAP.
         */
        function animarReveal(elementos) {
          const lista = Array.isArray(elementos) ? elementos : [elementos];
          lista.forEach((el) => el.classList.add('is-revealing'));

          gsap.to(lista, {
            opacity: 1,
            y: 0,
            duration: 0.42,
            ease: 'power3.out',
            stagger: { amount: 0.14, from: 'start' },
            force3D: true,
            overwrite: 'auto',
            onComplete: () => {
              lista.forEach((el) => el.classList.remove('is-revealing'));
              gsap.set(lista, { clearProps: 'transform,opacity,willChange' });
            },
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
          const limite = window.innerHeight * 0.96;
          const naTela = [];
          const abaixo = [];

          novos.forEach((el) => {
            const topo = el.getBoundingClientRect().top;

            if (topo < 0) return;

            if (topo < limite) naTela.push(el);
            else abaixo.push(el);
          });

          const paraEsconder = naTela.concat(abaixo);
          if (!paraEsconder.length) return true;

          paraEsconder.forEach((el) => el.classList.add('is-revealing'));

          gsap.set(paraEsconder, {
            opacity: 0,
            y: 16,
            willChange: 'transform, opacity',
          });

          if (naTela.length) animarReveal(naTela);

          if (abaixo.length) {
            ScrollTrigger.batch(abaixo, {
              start: 'top 96%',
              once: true,
              onEnter: (batch) => animarReveal(batch),
            });
          }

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
                    scrub: 0.25,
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
                  scrollTrigger: {
                    trigger: el,
                    start: 'top bottom',
                    end: 'bottom top',
                    scrub: 0.25,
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

        function sincronizarNovosElementos() {
          const revelou = iniciarReveals();
          const criouParallaxVariavel = iniciarParallaxVariavel();
          const criouParallaxDireto = iniciarParallaxDireto();

          observarImagens();

          if (revelou || criouParallaxVariavel || criouParallaxDireto) {
            agendarRefresh();
          }
        }

        ScrollTrigger.config({ ignoreMobileResize: true });

        sincronizarNovosElementos();
        ScrollTrigger.refresh();

        const atualizarComContexto = mediaContext.add(null, () => {
          if (!ativo) return;
          sincronizarNovosElementos();
        });

        observer = new MutationObserver((mutacoes) => {
          const adicionouNos = mutacoes.some(
            (mutacao) => mutacao.addedNodes && mutacao.addedNodes.length > 0
          );

          if (!adicionouNos) return;

          window.clearTimeout(mutationTimer);
          mutationTimer = window.setTimeout(atualizarComContexto, 30);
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
          window.clearTimeout(mutationTimer);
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
