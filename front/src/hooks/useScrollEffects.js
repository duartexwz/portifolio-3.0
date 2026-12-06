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
          { seletor: '.image-contain', forca: 45 },
          { seletor: '.image-sobre', forca: 45 },
          { seletor: '.card-desenho', forca: 45 },
        ];

        // Blocos que ganham um parallax sutil e direto (sem conflito com
        // as animações de entrada, pois não aparecem no seletor de reveal).
        const camadasDiretas = [
          { seletor: '.title-servicos, .title-tecnologias, .title-projetos, .title-feedback', forca: 8 },
          { seletor: '.graphics, .graphics-projeto', forca: 10 },
          { seletor: '.card-avaliacao, .not-found-header', forca: 10 },
          { seletor: '.resumo-confianca', forca: 12 },
          { seletor: '.card-image-project', forca: 16 },
        ];

        function agendarRefresh() {
          window.clearTimeout(refreshTimer);
          refreshTimer = window.setTimeout(() => {
            if (ativo) ScrollTrigger.refresh();
          }, 120);
        }

        /**
         * Revela elementos quando entram na viewport, com stagger entre
         * itens do mesmo grupo. Limpa o transform no fim para não interferir
         * nos hovers definidos no CSS.
         */
        function animarReveal(elementos) {
          gsap.to(elementos, {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.65,
            ease: 'power2.out',
            stagger: 0.06,
            overwrite: true,
            onComplete: () => gsap.set(elementos, { clearProps: 'transform' }),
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
          const limite = window.innerHeight * 0.9;
          const naTela = [];
          const abaixo = [];

          novos.forEach((el) => {
            const topo = el.getBoundingClientRect().top;

            // Elementos acima da viewport (ex.: cards que chegaram do
            // Supabase depois de o usuário rolar) devem ficar visíveis,
            // não aguardar um onEnter que nunca aconteceria.
            if (topo < 0) return;

            if (topo < limite) naTela.push(el);
            else abaixo.push(el);
          });

          const paraEsconder = naTela.concat(abaixo);
          if (!paraEsconder.length) return true;

          gsap.set(paraEsconder, {
            opacity: 0,
            y: 32,
            scale: 0.98,
            transformOrigin: '50% 50%',
          });

          if (naTela.length) animarReveal(naTela);

          if (abaixo.length) {
            ScrollTrigger.batch(abaixo, {
              start: 'top 90%',
              once: true,
              onEnter: (batch) => animarReveal(batch),
            });
          }

          return true;
        }

        /**
         * Parallax das camadas decorativas (mantém a rotação/estilo do CSS).
         * A variável é animada no elemento pai; o CSS aplica os multiplicadores
         * de profundidade que já existiam.
         */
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
                    scrub: 0.6,
                    invalidateOnRefresh: true,
                  },
                }
              );

              criou = true;
            });
          });

          return criou;
        }

        /**
         * Parallax direto em blocos de conteúdo. Movimento discreto (8–16px)
         * para dar profundidade sem alterar o layout ou o design.
         */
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
                    scrub: 0.6,
                    invalidateOnRefresh: true,
                  },
                }
              );

              criou = true;
            });
          });

          return criou;
        }

        /**
         * Garante um novo cálculo do ScrollTrigger quando imagens que ainda
         * não carregaram mudarem a altura da página.
         */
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

        // O ScrollTrigger considera mudanças de altura em mobile (barra de
        // endereço) como resize; isso evita saltos indesejados.
        ScrollTrigger.config({ ignoreMobileResize: true });

        // Primeira passada da rota atual.
        sincronizarNovosElementos();
        ScrollTrigger.refresh();

        // Conteúdo assíncrono (feedbacks do Supabase, filtros, etc.).
        // O wrapper vinculado ao contexto do matchMedia garante que as
        // animações criadas depois também sejam revertidas corretamente.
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
          mutationTimer = window.setTimeout(atualizarComContexto, 120);
        });

        observer.observe(raiz, { childList: true, subtree: true });

        // Recalcula quando fontes/imagens terminam de carregar.
        const aoCarregarJanela = () => agendarRefresh();
        window.addEventListener('load', aoCarregarJanela, { once: true });

        if (document.fonts?.ready) {
          document.fonts.ready.then(() => {
            if (ativo) agendarRefresh();
          });
        }

        // O `context` do matchMedia é revertido automaticamente ao trocar de
        // rota/tema de movimento; ainda assim limpamos listeners e observer.
        return () => {
          ativo = false;
          window.clearTimeout(refreshTimer);
          window.clearTimeout(mutationTimer);
          observer?.disconnect();
          window.removeEventListener('load', aoCarregarJanela);
        };
      });

      return () => mm.revert();
    },
    { dependencies: [dependencia], revertOnUpdate: true }
  );
}
