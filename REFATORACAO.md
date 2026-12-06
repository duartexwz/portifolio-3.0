# Refatoração — Portfólio 3.0

Documento gerado a partir da árvore final do projeto. Contém a estrutura completa de `src/`, o `index.css` integral e os pares CSS+JSX agrupados por pasta.

## Árvore de `src/`

```text
src/
├── assets/
│   └── perfil-site.jpg
├── components/
│   ├── layout/
│   │   ├── Navbar/
│   │   │   ├── Navbar.css
│   │   │   └── Navbar.jsx
│   │   ├── ScrollToHash.jsx
│   │   ├── ScrollToTop.jsx
│   │   └── Section.jsx
│   ├── sections/
│   │   ├── Destaques/
│   │   │   ├── Destaques.css
│   │   │   └── Destaques.jsx
│   │   ├── Feedback/
│   │   │   ├── Feedback.css
│   │   │   └── Feedback.jsx
│   │   ├── Services/
│   │   │   ├── Services.css
│   │   │   └── Services.jsx
│   │   ├── SobreMim/
│   │   │   ├── SobreMim.css
│   │   │   └── SobreMim.jsx
│   │   └── Tecnologias/
│   │       ├── Tecnologias.css
│   │       └── Tecnologias.jsx
│   └── ui/
│       ├── Breadcrumb/
│       │   ├── Breadcrumb.css
│       │   └── Breadcrumb.jsx
│       ├── CardContato/
│       │   ├── CardContato.css
│       │   └── CardContato.jsx
│       ├── CardFeedback/
│       │   ├── CardFeedback.css
│       │   └── CardFeedback.jsx
│       ├── Footer/
│       │   ├── Footer.css
│       │   └── Footer.jsx
│       ├── ProjetoCard/
│       │   ├── ProjetoCard.css
│       │   └── ProjetoCard.jsx
│       ├── QuoteCard/
│       │   ├── QuoteCard.css
│       │   └── QuoteCard.jsx
│       ├── SectionHeader/
│       │   ├── SectionHeader.css
│       │   └── SectionHeader.jsx
│       └── TelefoneCard/
│           ├── TelefoneCard.css
│           └── TelefoneCard.jsx
├── data/
│   ├── projetos.json
│   └── tecnologias.json
├── hooks/
│   ├── useFeedbacks.js
│   └── useScrollEffects.js
├── pages/
│   ├── FeedBacks/
│   │   ├── FeedBacks.css
│   │   └── FeedBacks.jsx
│   ├── Hero/
│   │   ├── Hero.css
│   │   └── Hero.jsx
│   ├── NotFound/
│   │   ├── NotFound.css
│   │   └── NotFound.jsx
│   ├── Projetos/
│   │   ├── Projetos.css
│   │   └── Projetos.jsx
│   └── ProjetosDetalhes/
│       ├── ProjetosDetalhes.css
│       └── ProjetosDetalhes.jsx
├── services/
│   └── supabase.js
├── App.jsx
├── index.css
└── main.jsx
```

## `src/index.css`

```css
/* ==========================================================================
   TOKENS GLOBAIS
   ========================================================================== */
:root {
  /* ===== CORES ===== */
  --color-primary:       #E11D26;
  --color-primary-dark:  #B3101A;
  --color-primary-soft:  #FDECEE;
  --color-ink:           #12141A;
  --color-gray:          #6B7078;
  --color-muted:         #cfcfcf;
  --color-bg:            #F5F5F7;
  --color-surface:       #FFFFFF;
  --color-surface-dark:  #1A1D24;
  --color-border:        #E6E7EB;
  --color-border-strong: #D5D7DD;
  --color-dark:          #0D0F14;
  --star-avaliation:      #f59e0b;

  /* ===== BACKGROUNDS ===== */
  --bg-page:          var(--color-surface);
  --bg-section:       var(--color-bg);
  --bg-card:          var(--color-surface);
  --bg-soft:          var(--color-primary-soft);
  --bg-accent:        var(--color-primary);
  --bg-dark:          var(--color-dark);
  --bg-dark-surface:  var(--color-surface-dark);
  --bg-input:         var(--color-bg);
  --bg-darl:          var(--color-ink);

  /* ===== TEXTO ===== */
  --text-primary:      var(--color-ink);
  --text-secondary:    var(--color-gray);
  --text-accent:       var(--color-primary);
  --text-accent-hover: var(--color-primary-dark);

  /* ===== BOTOES ===== */
  --btn-primary-bg:              var(--color-primary);
  --btn-primary-text:            var(--color-surface);
  --btn-primary-border:          var(--color-primary);
  --btn-primary-hover-bg:        var(--color-primary-dark);
  --btn-primary-hover-border:    var(--color-primary-dark);

  --btn-secondary-bg:            var(--color-surface);
  --btn-secondary-text:          var(--color-ink);
  --btn-secondary-border:        var(--color-border-strong);
  --btn-secondary-hover-bg:      var(--color-primary-soft);
  --btn-secondary-hover-text:    var(--color-primary);
  --btn-secondary-hover-border:  var(--color-primary);

  --btn-tertiary-bg:             var(--color-ink);
  --btn-tertiary-text:           var(--color-surface);
  --btn-tertiary-border:         var(--color-ink);
  --btn-tertiary-hover-bg:       var(--color-primary);
  --btn-tertiary-hover-border:   var(--color-primary);

  --btn-light-bg:                var(--color-surface);
  --btn-light-text:              var(--color-ink);
  --btn-light-hover-bg:          var(--color-primary-soft);

  /* ===== TOKENS ===== */
  --radius-sm:    8px;
  --radius-md:    14px;
  --radius-lg:    20px;
  --radius-pill:  999px;
  --font-heading: 'Poppins', 'Inter', sans-serif;
  --font-body:    'Inter', sans-serif;
  --container:    1120px;
  --transition:   0.2s ease;
  --lift:         translateY(-3px);
  --ease:         0.3s ease-in-out;

  /* ===== ESPAÇAMENTOS ===== */
  --padding-xs:        5px;
  --padding-sm:        10px;
  --padding-sm-button: 15px;
  --padding-md:        25px;
  --padding-lg:        35px;
  --padding-xl:        45px;

  /* ===== SOMBRAS ===== */
  --shadow-xs: 0 1px 2px rgba(18, 20, 26, 0.06);
  --shadow-sm: 0 2px 8px rgba(18, 20, 26, 0.08);
  --shadow-md: 0 8px 24px rgba(18, 20, 26, 0.12);

  /* ===== TAMANHOS DE TEXTO ===== */
  --text-xs:       0.75rem;
  --text-sm:       0.875rem;
  --text-md:       1rem;
  --text-lg:       1.125rem;
  --text-xl:       1.5rem;
  --text-title-xs: 1.5rem;
  --text-title-sm: 2.25rem;
  --text-title-md: 2.4rem;
  --text-title-lg: 4rem;
}

/* ==========================================================================
   RESET E BASE
   ========================================================================== */
* { padding: 0; margin: 0; box-sizing: border-box; }
body { background-color: var(--bg-page); width: 100%; min-height: 100vh; }
body, p { font-family: var(--font-body); }
p { font-size: var(--text-sm); color: var(--text-secondary); }
h1, h2, h3, h4, h5 { font-family: var(--font-heading); }
section { width: 100%; height: auto; }
html { scroll-behavior: smooth; scroll-padding-top: 80px; }
.container-section { max-width: var(--container); width: 100%; margin: 0 auto; }
#page { gap: 30px; display: flex; flex-direction: column; }
#home #services, #tecnologias, #projetos, #feedbacks, #contato { top: 20%; }

/* ==========================================================================
   UTILITÁRIOS E ESTRUTURA BASE
   ========================================================================== */
.nav-bar, .section-header, .information-button, .container-servicos, .title-servicos,
.services-group, .top, .center, .bottom, .container-tecnologias, .title-tecnologias,
.filtros-tecnologias, .filter-projetos, .tech-card, .name-tech, .load-experience, .barra,
.container-sobre, .title-sobre, .aditional-informations, .convite, .container-projetos,
.title-projetos, .container-destaques, .card-image, .title-card, .tech-projects,
.link-detalhe, .container-feedback, .title-feedback, .content-feedback, .card-feedback,
.profile-client, .feedback-metrics, .cta-conversar, .container-projeto-principal,
.content-projetos, .sugestoes-grid, .feedback-contain, .container-avaliacao,
.numero-avaliacao, .estrelas, .content-feedback-page, .quote-card-container,
.grid-feedbacks, .deixar-feedback, .grid-avaliacao-comentario, .container-footer {
  width: 100%; position: relative;
}

.navegation, .image-home, .image-contain, .image-sobre, .card-name, .card-icon,
.name-sigla span, .circle-profile, .card-image, .check-icon, .card-name-footer,
.links-span, .inicial, .search-input-wrapper .clear-btn {
  display: flex; align-items: center; justify-content: center;
}

.service-card, .tecnologia-card, .destaque, .card-feedback, .feedback-form-card,
.feedback-metrics, .sidebar-card, .pagination-link, .card-avaliacao, .resumo-confianca,
.adicionar-feedback, .modal-container {
  border: 1px solid var(--btn-secondary-border); border-radius: var(--radius-md);
}

.tecnologia-card, .destaque, .card-feedback, .feedback-form-card, .feedback-metrics,
.sidebar-card, .projeto-principal, .adicionar-feedback, .modal-container {
  background-color: var(--bg-card);
}

.section-item, .btn-curriculo, .projetos, .contato, .bottom a, .filtro, .tecnologia-card,
#btnTrabalhar, #cvSobre, #verTodos, .link-detalhe a, .btn-feedbacks a, .card-feedback,
.btn-cta-contato, .btn-primario, .btn-secundario, .links-button a, .pagination-link,
.filtro-feedback, .marca-tag, .btn-enviar, .btn-enviar-feedback, .chip-btn, .btn-whatsapp {
  transition: var(--ease);
}

.section-link:hover, .btn-primario:hover, .btn-secundario:hover,
.links-button a:hover, .pagination-link:hover, .links-span:hover { transform: var(--lift); }

/* Elementos compartilhados entre Navbar e Footer */
.card-name, .card-name-footer {
  width: 45px; height: 45px; border-radius: var(--radius-md);
  color: var(--btn-primary-text); background-color: var(--bg-accent); font-size: var(--text-md);
}
.name h3, .name-footer h3 { font-size: var(--text-xl); }
.name p, .name-footer p { font-size: var(--text-xs); }
.navegation ul { display: flex; gap: 30px; font-size: var(--text-sm); }
.navegation li { list-style: none; cursor: pointer; }
.section-link {
  display: inline-block; text-decoration: none; color: var(--text-primary);
  font-weight: 500; transition: color 0.3s ease; padding-bottom: 6px;
}
.section-link:hover, .active { color: var(--text-accent); }
.section-link.active { border-bottom: 2px solid var(--bg-accent); }

.fixed { width: 50px; }
.content { line-height: 1.5; }

/* ==========================================================================
   TIPOGRAFIA COMPARTILHADA
   ========================================================================== */
#subtitle, .subtitle, .cta-subtitle {
  color: var(--text-accent); font-size: var(--text-xs); font-weight: 600;
}

.title-servicos h2, .title-tecnologias h2, .title-sobre h2,
.left h2, .title-feedback .section-header h2, .not-found-header h1,
.cta-left h2, .numero-avaliacao h2 {
  font-size: var(--text-title-sm); color: var(--text-primary);
}

.title-servicos h2, .title-tecnologias h2 { width: 30ch; }
.title-servicos { padding: var(--padding-sm) 0; line-height: 1.5; }
.title-tecnologias, .title-sobre, .title-projetos, .title-feedback, .container-feedback {
  padding: var(--padding-md) 0;
}
.title-tecnologias { line-height: 1.5; }
.title-sobre { line-height: 1.6; }

/* ==========================================================================
   FUNDOS DE SEÇÃO
   ========================================================================== */
#home, #tecnologias, #projetosDestaques, #feedbackSectionTop, .feedback-hero,
.feedback-form-section, #deixarFeedback, .feedback-introducao {
  background-color: var(--bg-section);
}
#servicos, #depoimentos, #feedback, #sectionContentFeedback { background-color: var(--bg-page); }
#depoimentos, #feedback { padding: var(--padding-md) 0; }

/* ==========================================================================
   BOTÕES GLOBAIS
   ========================================================================== */
.btn-primario, .links-button a.producao, .projetos, #btnTrabalhar,
.btn-curriculo, .btn-enviar, .btn-enviar-feedback, .btn-whatsapp {
  background-color: var(--btn-primary-bg); color: var(--btn-primary-text);
  border: 1px solid var(--btn-primary-border); text-decoration: none;
}
.projetos a, .btn-curriculo a { text-decoration: none; color: var(--btn-primary-text); }

.btn-primario:hover, .links-button a.producao:hover, .projetos:hover,
#btnTrabalhar:hover, .btn-enviar:hover, .btn-enviar-feedback:hover, .btn-whatsapp:hover {
  background-color: var(--btn-primary-hover-bg); border-color: var(--btn-primary-hover-border);
  box-shadow: var(--shadow-sm);
}

.btn-secundario, .links-button a:is(.github, .figma), .contato, #cvSobre,
.search-button, .btn-cta-contato, .marca-tag {
  background-color: var(--btn-secondary-bg); color: var(--btn-secondary-text);
  border: 1px solid var(--btn-secondary-border);
}
#cvSobre a { text-decoration: none; color: var(--btn-secondary-text); }

.btn-secundario:hover, .links-button a:is(.github, .figma):hover, .contato:hover,
#cvSobre:hover, .search-button:hover, .btn-curriculo:hover, .btn-cta-contato:hover,
.marca-tag:hover {
  background-color: var(--btn-secondary-hover-bg); color: var(--btn-secondary-hover-text);
  border-color: var(--btn-secondary-hover-border);
}
#cvSobre:hover a, .btn-curriculo:hover a { color: var(--btn-secondary-hover-text); }

.btn-primario, .btn-secundario {
  display: inline-flex; align-items: center; gap: 8px; padding: 12px 24px; border-radius: var(--radius-pill);
  font-family: var(--font-heading); font-size: var(--text-sm); font-weight: 600; text-decoration: none; cursor: pointer;
}

/* ==========================================================================
   FILTROS, BUSCA E BADGES COMPARTILHADOS
   ========================================================================== */
.container-projetos {
  max-width: var(--container); margin: 0 auto; padding: var(--padding-md) 0;
  display: flex; flex-direction: column; gap: 24px;
}
.title-projetos { display: flex; justify-content: space-between; align-items: center; }
.left { width: 40%; display: flex; flex-direction: column; gap: 10px; }
.left p { font-size: var(--text-md); }
.right { width: 40%; padding: var(--padding-md) 0; display: flex; justify-content: flex-end; }

#verTodos, .btn-feedbacks a, .ver-todos-link, .link-figma-full {
  text-decoration: none; display: inline-flex; align-items: center; gap: 8px;
  font-size: var(--text-md); color: var(--text-accent); font-weight: 600;
}
#verTodos { font-size: var(--text-lg); }
#verTodos:hover, .btn-feedbacks a:hover, .link-detalhe a:hover,
.ver-todos-link:hover, .link-figma-full:hover { color: var(--text-accent-hover); }

.filtros-tecnologias, .filter-projetos { display: flex; gap: 20px; padding: var(--padding-xs) 0; }
.filtro, .filtro-feedback {
  border: 1px solid var(--btn-secondary-border); border-radius: var(--radius-pill);
  background-color: var(--bg-card); color: var(--text-primary); font-weight: 500;
  cursor: pointer; display: flex; align-items: center; justify-content: center; gap: 8px;
}
.filtro { padding: var(--padding-sm) var(--padding-lg); font-size: var(--text-sm); }
.filtro-feedback { padding: var(--padding-sm) var(--padding-md); font-size: var(--text-xs); }
.filtro p, .filtro-feedback p { color: var(--text-primary); font-weight: 500; }
.filtro:hover, .filtro-feedback:hover {
  background-color: var(--btn-secondary-hover-bg); color: var(--btn-secondary-hover-text);
  border-color: var(--btn-secondary-hover-border);
}
.active-filter, .active-filter:hover, .active-filter-feed, .active-filter-feed:hover {
  background-color: var(--bg-accent); color: var(--btn-primary-text); border-color: transparent;
}
.active-filter p, .active-filter:hover p, .active-filter-feed p, .active-filter-feed:hover p { color: var(--btn-primary-text); }
.active-filter:hover, .active-filter-feed:hover { background-color: var(--btn-primary-hover-bg); }
#quantidadeCategoria { color: var(--text-secondary); }

.badge-categoria, .categoria-feedback {
  background-color: var(--bg-soft); color: var(--text-accent);
  padding: 4px 12px; border-radius: var(--radius-pill); font-size: var(--text-xs); font-weight: 600;
}
.badge-categoria { position: absolute; top: 6px; left: 10px; }

.project-tech {
  border: 1px solid var(--btn-secondary-border); border-radius: var(--radius-pill);
  padding: 2px var(--padding-sm); font-size: var(--text-xs);
  color: var(--text-secondary); background-color: var(--bg-section);
}

.search {
  width: 100%; padding: var(--padding-md) 0; display: flex; align-items: center;
  justify-content: space-between; gap: 10px; border-bottom: 1px solid var(--btn-secondary-border);
}
.search-bar { width: 40%; display: flex; align-items: center; gap: 10px; }
.span-categorias, .span-categoria-feedbacks {
  color: var(--text-secondary); font-weight: 600; display: flex; align-items: center; gap: 10px;
}
.span-categorias { font-size: var(--text-sm); }
.span-categoria-feedbacks { font-size: var(--text-xs); }
.span-categorias span, .span-categoria-feedbacks span { font-size: var(--text-xs); color: var(--text-accent); }
.search-input {
  width: 100%; max-width: 400px; padding: var(--padding-sm); border-radius: var(--radius-pill);
  border: 1px solid var(--btn-secondary-border); background-color: var(--bg-input);
  color: var(--text-primary); font-size: var(--text-sm); outline: none;
}
.search-button {
  padding: var(--padding-sm) var(--padding-md); border-radius: var(--radius-pill);
  font-size: var(--text-sm); font-weight: 600; cursor: pointer;
  display: flex; align-items: center; justify-content: center; gap: 10px;
}

/* ==========================================================================
   IMAGENS COMPARTILHADAS (HERO / SOBRE / CARDS)
   ========================================================================== */
.image-contain, .image-sobre { position: relative; width: 500px; height: 500px; }
.image-contain::before, .image-sobre::before { content: ""; position: absolute; inset: 0; border-radius: 50%; z-index: 1; }
.image-contain::before { background-color: var(--color-border); }
.image-contain::after, .image-sobre::after {
  content: ""; position: absolute; top: 14%; left: 12%; width: 310px; height: 310px;
  background-color: var(--bg-accent); border-radius: 65px 100px 65px 80px;
  transform: rotate(-12deg) translateY(var(--parallax-y, 0px)); z-index: 2;
}
.imagem {
  position: relative; width: 320px; height: 320px; border-radius: 50%;
  overflow: hidden; z-index: 3; box-shadow: var(--shadow-md);
}
.imagem img, .card-image img, .principal-imagem img { width: 100%; height: 100%; object-fit: cover; }
.imagem img { object-position: center top; }

/* ==========================================================================
   SCROLL REVEAL E PARALLAX (COMPATÍVEL COM FIREFOX)
   ========================================================================== */
.scroll-reveal {
  opacity: 0;
  transform: translateY(32px) scale(0.98);
  transition: opacity 0.6s ease-out, transform 0.6s ease-out;
}
.scroll-reveal.is-visible {
  opacity: 1;
  transform: translateY(0) scale(1);
}

/* Camada de trás (forma vermelha): move na direção oposta ao scroll.
   A variável é animada pelo GSAP/ScrollTrigger; sem transition no transform
   para o scrub acompanhar o scroll sem atraso. */
.image-contain::after,
.image-sobre::after {
  will-change: transform;
}

/* Camada da frente (foto): move suavemente no sentido contrário para dar profundidade */
.imagem {
  transform: translateY(calc(var(--parallax-y, 0px) * -0.45));
  will-change: transform;
}

/* Card flutuante na página de feedbacks */
.card-desenho {
  transform: translateY(calc(var(--parallax-y, 0px) * 0.75));
  will-change: transform;
}

/* Hover global legado (mantém o "lift" de todos os elementos interativos) */
.section-link:hover,
.btn-curriculo:hover,
.projetos:hover,
.contato:hover,
.bottom a:hover,
.filtro:hover,
.filtro-feedback:hover,
.tecnologia-card:hover,
#btnTrabalhar:hover,
#cvSobre:hover,
#verTodos:hover,
.link-detalhe a:hover,
.btn-feedbacks a:hover,
.card-feedback:hover,
.btn-cta-contato:hover,
.btn-enviar-feedback:hover,
.search-button:hover,
.destaque:hover,
.service-card:hover,
.btn-primario:hover,
.btn-secundario:hover,
.links-button a:hover,
.pagination-link:hover,
.marca-tag:hover:hover,
.estrela-btn:hover,
.btn-enviar:hover{
  transform: var(--lift);
  transition: var(--transition);
}

@media (prefers-reduced-motion: reduce) {
  .scroll-reveal {
    opacity: 1 !important;
    transform: none !important;
    transition: none !important;
  }
  .image-contain::after,
  .image-sobre::after,
  .imagem,
  .card-desenho {
    transform: none !important;
  }
}

/* ==========================================================================
   REGRAS GLOBAIS E COMPARTILHADAS EXTRAÍDAS DE App.css
   ========================================================================== */

.title-servicos, .top, .title-tecnologias, .filtros-tecnologias, .filter-projetos, .title-sobre, .container-projetos, .title-projetos {
  width: 100%; position: relative;
}

.image-contain, .image-sobre, .card-name, .card-name-footer {
  display: flex; align-items: center; justify-content: center;
}

.section-item, .filtro, #btnTrabalhar, #cvSobre, #verTodos, .btn-feedbacks a, .btn-primario, .btn-secundario, .filtro-feedback {
  transition: var(--ease);
}

.section-link:hover, .btn-primario:hover, .btn-secundario:hover, .links-button a:hover { transform: var(--lift); }

#subtitle, .subtitle {
  color: var(--text-accent); font-size: var(--text-xs); font-weight: 600;
}

.title-servicos h2, .title-tecnologias h2, .title-sobre h2, .left h2, .title-feedback .section-header h2, .numero-avaliacao h2 {
  font-size: var(--text-title-sm); color: var(--text-primary);
}

.title-servicos h2, .title-tecnologias h2 { width: 30ch; }

.title-servicos { padding: var(--padding-sm) 0; line-height: 1.5; }

.title-tecnologias, .title-sobre, .title-projetos {
  padding: var(--padding-md) 0;
}

.title-tecnologias { line-height: 1.5; }

.title-sobre { line-height: 1.6; }

#home, #tecnologias, #projetosDestaques, .feedback-hero, .feedback-form-section, #deixarFeedback, .feedback-introducao { background-color: var(--bg-section); }

#servicos, #depoimentos, #feedback { background-color: var(--bg-page); }

#depoimentos, #feedback { padding: var(--padding-md) 0; }

.btn-primario, .links-button a.producao, #btnTrabalhar {
  background-color: var(--btn-primary-bg); color: var(--btn-primary-text);
  border: 1px solid var(--btn-primary-border); text-decoration: none;
}

.projetos a, .btn-curriculo a { text-decoration: none; color: var(--btn-primary-text); }

.btn-primario:hover, .links-button a.producao:hover, .projetos:hover, #btnTrabalhar:hover, .btn-enviar:hover, .btn-enviar-feedback:hover, .btn-whatsapp:hover {
  background-color: var(--btn-primary-hover-bg); border-color: var(--btn-primary-hover-border);
  box-shadow: var(--shadow-sm);
}

.btn-secundario, .links-button a:is(.github, .figma), #cvSobre, .search-button {
  background-color: var(--btn-secondary-bg); color: var(--btn-secondary-text);
  border: 1px solid var(--btn-secondary-border);
}

#cvSobre a { text-decoration: none; color: var(--btn-secondary-text); }

.btn-secundario:hover, .links-button a:is(.github, .figma):hover, .contato:hover, #cvSobre:hover, .search-button:hover, .btn-curriculo:hover, .btn-cta-contato:hover, .marca-tag:hover {
  background-color: var(--btn-secondary-hover-bg); color: var(--btn-secondary-hover-text);
  border-color: var(--btn-secondary-hover-border);
}

#cvSobre:hover a, .btn-curriculo:hover a { color: var(--btn-secondary-hover-text); }

.card-name, .card-name-footer {
  width: 45px; height: 45px; border-radius: var(--radius-md);
  color: var(--btn-primary-text); background-color: var(--bg-accent); font-size: var(--text-md);
}

.name h3 { font-size: var(--text-xl); }

.name p, .name-footer p { font-size: var(--text-xs); }

.navegation li { list-style: none; cursor: pointer; }

.section-link:hover, .active { color: var(--text-accent); }

.image-contain, .image-sobre { position: relative; width: 500px; height: 500px; }

.image-contain::before, .image-sobre::before { content: ""; position: absolute; inset: 0; border-radius: 50%; z-index: 1; }

.image-contain::before { background-color: var(--color-border); }

.image-contain::after, .image-sobre::after {
  content: ""; position: absolute; top: 14%; left: 12%; width: 310px; height: 310px;
  background-color: var(--bg-accent); border-radius: 65px 100px 65px 80px;
  transform: rotate(-12deg) translateY(var(--parallax-y, 0px)); z-index: 2;
}

.imagem {
  position: relative; width: 320px; height: 320px; border-radius: 50%;
  overflow: hidden; z-index: 3; box-shadow: var(--shadow-md);
}

.imagem img, .card-image img, .principal-imagem img { width: 100%; height: 100%; object-fit: cover; }

.imagem img { object-position: center top; }

.filtros-tecnologias, .filter-projetos { display: flex; gap: 20px; padding: var(--padding-xs) 0; }

.filtro, .filtro-feedback {
  border: 1px solid var(--btn-secondary-border); border-radius: var(--radius-pill);
  background-color: var(--bg-card); color: var(--text-primary); font-weight: 500;
  cursor: pointer; display: flex; align-items: center; justify-content: center; gap: 8px;
}

.filtro { padding: var(--padding-sm) var(--padding-lg); font-size: var(--text-sm); }

.filtro-feedback { padding: var(--padding-sm) var(--padding-md); font-size: var(--text-xs); }

.filtro p, .filtro-feedback p { color: var(--text-primary); font-weight: 500; }

.filtro:hover, .filtro-feedback:hover {
  background-color: var(--btn-secondary-hover-bg); color: var(--btn-secondary-hover-text);
  border-color: var(--btn-secondary-hover-border);
}

.active-filter, .active-filter:hover, .active-filter-feed, .active-filter-feed:hover {
  background-color: var(--bg-accent); color: var(--btn-primary-text); border-color: transparent;
}

.active-filter p, .active-filter:hover p, .active-filter-feed p, .active-filter-feed:hover p { color: var(--btn-primary-text); }

.active-filter:hover, .active-filter-feed:hover { background-color: var(--btn-primary-hover-bg); }

#quantidadeCategoria { color: var(--text-secondary); }

.container-projetos {
  max-width: var(--container); margin: 0 auto; padding: var(--padding-md) 0;
  display: flex; flex-direction: column; gap: 24px;
}

.title-projetos { display: flex; justify-content: space-between; align-items: center; }

.left { width: 40%; display: flex; flex-direction: column; gap: 10px; }

.left p { font-size: var(--text-md); }

.right { width: 40%; padding: var(--padding-md) 0; display: flex; justify-content: flex-end; }

#verTodos, .btn-feedbacks a, .ver-todos-link, .link-figma-full {
  text-decoration: none; display: inline-flex; align-items: center; gap: 8px;
  font-size: var(--text-md); color: var(--text-accent); font-weight: 600;
}

#verTodos { font-size: var(--text-lg); }

#verTodos:hover, .btn-feedbacks a:hover, .link-detalhe a:hover, .ver-todos-link:hover, .link-figma-full:hover { color: var(--text-accent-hover); }

.project-tech {
  border: 1px solid var(--btn-secondary-border); border-radius: var(--radius-pill);
  padding: 2px var(--padding-sm); font-size: var(--text-xs);
  color: var(--text-secondary); background-color: var(--bg-section);
}

.search {
  width: 100%; padding: var(--padding-md) 0; display: flex; align-items: center;
  justify-content: space-between; gap: 10px; border-bottom: 1px solid var(--btn-secondary-border);
}

.search-bar { width: 40%; display: flex; align-items: center; gap: 10px; }

.span-categorias, .span-categoria-feedbacks {
  color: var(--text-secondary); font-weight: 600; display: flex; align-items: center; gap: 10px;
}

.span-categorias { font-size: var(--text-sm); }

.span-categoria-feedbacks { font-size: var(--text-xs); }

.span-categorias span, .span-categoria-feedbacks span { font-size: var(--text-xs); color: var(--text-accent); }

.search-input {
  width: 100%; max-width: 400px; padding: var(--padding-sm); border-radius: var(--radius-pill);
  border: 1px solid var(--btn-secondary-border); background-color: var(--bg-input);
  color: var(--text-primary); font-size: var(--text-sm); outline: none;
}

.search-button {
  padding: var(--padding-sm) var(--padding-md); border-radius: var(--radius-pill);
  font-size: var(--text-sm); font-weight: 600; cursor: pointer;
  display: flex; align-items: center; justify-content: center; gap: 10px;
}

.badge-categoria, .categoria-feedback {
  background-color: var(--bg-soft); color: var(--text-accent);
  padding: 4px 12px; border-radius: var(--radius-pill); font-size: var(--text-xs); font-weight: 600;
}

.badge-categoria { position: absolute; top: 6px; left: 10px; }

.fixed { width: 50px; }

.btn-primario, .btn-secundario {
  display: inline-flex; align-items: center; gap: 8px; padding: 12px 24px; border-radius: var(--radius-pill);
  font-family: var(--font-heading); font-size: var(--text-sm); font-weight: 600; text-decoration: none; cursor: pointer;
}

@keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }

@keyframes slideUp { from { opacity: 0; transform: translateY(12px); } to { opacity: 1; transform: translateY(0); } }

@media (max-width: 1280px) {

  .container-section, .container-projetos {
      padding-inline: 24px;
    }

  :is(.name-nav, .navegation, .button-cv) {
      width: auto;
    }

  .image-contain, .image-sobre {
      width: 400px;
      height: 400px;
    }

  .image-contain::after, .image-sobre::after {
      width: 250px;
      height: 250px;
    }

  .imagem {
      width: 260px;
      height: 260px;
    }

}

@media (max-width: 1024px) {

  :is( .title-servicos h2, .title-tecnologias h2, .title-sobre h2, .left h2, .title-feedback .section-header h2, .not-found-header h1, .cta-left h2, .numero-avaliacao h2 ) {
      font-size: 1.8rem;
      line-height: 1.25;
      width: 100%;
      max-width: 28ch;
    }

  .image-contain, .image-sobre {
      width: 340px;
      height: 340px;
    }

  .image-contain::after, .image-sobre::after {
      width: 215px;
      height: 215px;
    }

  .imagem {
      width: 225px;
      height: 225px;
    }

  :is(.content-sobre, .title-feedback-page, .card-avaliacao, .sua-opiniao, .adicionar-feedback) {
      width: 100%;
    }

  .left {
      width: 60%;
    }

  .right {
      width: 35%;
    }

  .graphic-projeto:nth-child(2) {
      border-right: none;
    }

  .graphic-projeto:nth-child(-n+2) {
      border-bottom: 1px solid var(--color-border);
    }

  :is(.content-comentario-principal, .comentario-card, .card-desenho) {
      width: 100%;
      min-width: 0;
    }

}

@media (max-width: 768px) {

  :root {
      --text-title-sm: 1.55rem;
      --text-title-md: 1.85rem;
      --padding-md: 20px;
      --padding-lg: 24px;
      --padding-xl: 32px;
    }

  html {
      scroll-padding-top: 114px;
      -webkit-tap-highlight-color: transparent;
    }

  body {
      overflow-x: hidden;
    }

  #page {
      gap: 16px;
    }

  .container-section, .container-projetos {
      padding-inline: 16px;
    }

  :is( .title-servicos h2, .title-tecnologias h2, .title-sobre h2, .left h2, .title-feedback .section-header h2, .not-found-header h1, .cta-left h2, .numero-avaliacao h2 ) {
      font-size: 1.5rem;
      line-height: 1.28;
      letter-spacing: -0.015em;
    }

  :is(.section-header p, .title-sobre p, .content, .left p) {
      font-size: 0.9375rem; /* 15px: conforto ideal de leitura em telas pequenas */
      line-height: 1.6;
    }

  :is( .projetos, .contato, .convite button, .btn-cta-contato, .btn-enviar, .btn-enviar-feedback, .btn-whatsapp, .btn-primario, .btn-secundario, .links-button a ) {
      min-height: 48px;
      padding: 12px 20px;
      font-size: 0.9375rem;
      justify-content: center;
    }

  :is( .search-input, .search-input-wrapper input, .feedback-form-card input, .feedback-form-card select, .feedback-form-card textarea, .cliente input, .cargo input, .projeto-slug input, .comentario textarea, .categoria-adicionar select, .form-group input, .form-group textarea ) {
      max-width: 100%;
      font-size: 1rem;
      min-height: 48px;
      padding: 12px 14px;
    }

  .search {
      flex-direction: column;
      align-items: stretch;
      gap: 12px;
    }

  .search-bar {
      width: 100%;
    }

  .search-button {
      min-width: 48px;
      min-height: 48px;
    }

  :is(.filtros-tecnologias, .filter-projetos, .span-categorias, .span-categoria-feedbacks) {
      width: 100%;
      flex-wrap: nowrap;
      overflow-x: auto;
      padding-bottom: 4px;
      gap: 8px;
      scroll-snap-type: x mandatory;
      -webkit-overflow-scrolling: touch;
      scrollbar-width: none;
    }

  :is(.filtros-tecnologias, .filter-projetos, .span-categorias, .span-categoria-feedbacks)::-webkit-scrollbar {
      display: none;
    }

  :is(.filtro, .filtro-feedback) {
      flex-shrink: 0;
      min-height: 40px;
      padding: 8px 16px;
      scroll-snap-align: start;
    }

  .information-button :is(.projetos, .contato) {
      width: 100%;
    }

  .image-contain, .image-sobre {
      width: 260px;
      height: 260px;
      margin-inline: auto;
    }

  .image-contain::after, .image-sobre::after {
      width: 165px;
      height: 165px;
      top: 16%;
      left: 14%;
    }

  .imagem {
      width: 175px;
      height: 175px;
    }

  :is(.title-projetos, .title-feedback) {
      flex-direction: column;
      align-items: flex-start;
      gap: 10px;
    }

  :is(.left, .right, .btn-feedbacks) {
      width: 100%;
      justify-content: flex-start;
      padding: 0;
    }

  :is( .services-group, .tech-card, .content-feedback, .grid-feedbacks, .aditional-informations, .sidebar-detalhes, .feedback-form-grid, .grid-adicionar-feedback ) {
      grid-template-columns: 1fr;
      gap: 14px;
    }

  :is(#graphic1, #graphic3, .graphic-projeto) {
      border-right: none;
      border-bottom: 1px solid var(--color-border);
    }

  :is(.outros-projetos-header, .projeto-pagination) {
      flex-direction: column;
      align-items: stretch;
    }

  :is(.card-info-footer, .card-navigation-footer, #cardDev) {
      width: 100%;
    }

  :is( .service-card, .tecnologia-card, .destaque, .card-feedback, .filtro, .filtro-feedback, .chip-btn ):active {
      transform: scale(0.985);
    }

}

@media (max-width: 380px) {

  :is(.name h3, .name-footer h3) {
      font-size: var(--text-lg);
    }

  :is(.card-name, .card-name-footer) {
      width: 38px;
      height: 38px;
      font-size: var(--text-sm);
    }

  :is(.image-contain, .image-sobre) {
      width: 220px;
      height: 220px;
    }

  :is(.image-contain::after, .image-sobre::after) {
      width: 140px;
      height: 140px;
    }

  .imagem {
      width: 150px;
      height: 150px;
    }

  :is(.feedback-metrics, .resumo-numeros) {
      grid-template-columns: 1fr;
    }

}

@keyframes slideUpSheet {
  from {
    transform: translateY(100%);
  }
  to {
    transform: translateY(0);
  }
}
```

## layout

### `src/components/layout/Navbar/Navbar.css`

```css
/* ================= NAVBAR ================= */

.nav-bar {
  width: 100%; position: relative;
}

.navegation {
  display: flex; align-items: center; justify-content: center;
}

.btn-curriculo {
  transition: var(--ease);
}

.btn-curriculo {
  background-color: var(--btn-primary-bg); color: var(--btn-primary-text);
  border: 1px solid var(--btn-primary-border); text-decoration: none;
}

#nav {
  border-bottom: 1px solid var(--btn-secondary-border);
  position: sticky; top: 0; z-index: 9999; background-color: var(--bg-page);
}

.nav-bar { height: 70px; display: flex; gap: 20px; justify-content: space-between; padding: var(--padding-xs); }

.name-nav, .navegation, .button-cv { height: 95%; }

.name-nav, .button-cv { display: flex; align-items: center; }

.name-nav { width: 30%; gap: 10px; color: var(--text-primary); }

.navegation { width: 40%; }

.button-cv { width: 15%; justify-content: flex-end; }

.navegation ul { display: flex; gap: 30px; font-size: var(--text-sm); }

.section-link {
  display: inline-block; text-decoration: none; color: var(--text-primary);
  font-weight: 500; transition: color 0.3s ease; padding-bottom: 6px;
}

.section-link.active { border-bottom: 2px solid var(--bg-accent); }

.btn-curriculo { padding: var(--padding-sm) var(--padding-lg); font-size: var(--text-xs); border-radius: var(--radius-pill); cursor: pointer; }

@media (max-width: 1280px) {

  .nav-bar {
      padding-inline: 24px;
    }

  .navegation ul {
      gap: 18px;
    }

}

@media (max-width: 768px) {

  #nav {
      background-color: rgba(255, 255, 255, 0.94);
      backdrop-filter: blur(12px);
      -webkit-backdrop-filter: blur(12px);
    }

  .nav-bar {
      height: auto;
      flex-wrap: wrap;
      gap: 10px;
      padding: 10px 16px;
    }

  .name-nav {
      order: 1;
    }

  .button-cv {
      order: 2;
    }

  .navegation {
      width: 100%;
      order: 3;
      border-top: 1px solid var(--color-border);
      padding-top: 8px;
      justify-content: flex-start;
      overflow-x: auto;
      scroll-snap-type: x proximity;
      -webkit-overflow-scrolling: touch;
      scrollbar-width: none;
      mask-image: linear-gradient(to right, #000 88%, transparent 100%);
      -webkit-mask-image: linear-gradient(to right, #000 88%, transparent 100%);
    }

  .navegation::-webkit-scrollbar {
      display: none;
    }

  .navegation ul {
      gap: 6px;
      white-space: nowrap;
      padding-right: 24px;
    }

  .section-link {
      padding: 8px 12px;
      border-radius: var(--radius-pill);
      font-size: var(--text-xs);
      scroll-snap-align: start;
    }

  .section-link.active {
      border-bottom: none;
      background-color: var(--bg-soft);
      color: var(--text-accent);
      font-weight: 600;
    }

  .btn-curriculo {
      min-height: 40px;
      padding: 8px 14px;
      display: inline-flex;
      align-items: center;
      justify-content: center;
    }

}
```

### `src/components/layout/Navbar/Navbar.jsx`

```jsx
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
```

### `src/components/layout/ScrollToHash.jsx`

```jsx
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
```

### `src/components/layout/ScrollToTop.jsx`

```jsx
import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

function ScrollToTop() {
    const { pathname } = useLocation();

    useEffect(() => {
        window.scrollTo({
            top: 0,
            left: 0,
            behavior: 'instant',
        });
    }, [pathname]);

    return null;
}

export default ScrollToTop;
```

### `src/components/layout/Section.jsx`

```jsx


function Section({id, className = '', children}){
    return (
        <section id={id} className={className || undefined}>
            <div className="container-section">
                {children}
            </div>
        </section>
    )
}

export default Section
```

## sections

### `src/components/sections/Destaques/Destaques.css`

```css
/* ================= DESTAQUES ================= */

.container-destaques {
  width: 100%; position: relative;
}

.container-destaques {
  display: flex; justify-content: center; align-items: center; flex-wrap: wrap;
  overflow: hidden; gap: 25px; padding: var(--padding-sm) 0;
}
```

### `src/components/sections/Destaques/Destaques.jsx`

```jsx
import SectionHeader from '../../ui/SectionHeader/SectionHeader.jsx';
import Section from '../../layout/Section.jsx';
import projetos from '/src/data/projetos.json';
import ProjetoCard from '../../ui/ProjetoCard/ProjetoCard.jsx';
import { Link } from 'react-router-dom';
import { useState } from 'react';
import './Destaques.css';


function Destaques() {
    const categoriaProjetos = ['Todas', ...new Set(projetos.map((p) => p.categoria))]
    const [categoriaProjetoAtiva, setCategoriaProjetoAtiva] = useState('Todas');

    const destaquesFiltrados = projetos
        .filter((p) => p.destaque === true)
        .filter((p) => p.categoria === categoriaProjetoAtiva || categoriaProjetoAtiva === 'Todas')
        .slice(0, 4);
    return (
        <Section id='projetosDestaques'>
            <div className="container-projetos">
                <div className="title-projetos">

                    <SectionHeader
                        subtitle='PROJETOS'
                        title='Projetos em Destaque'
                        description='Uma sesão com meus trabalhos mais recentes. Clique para ver o estudo do caso completo.'
                    />
                    <div className="right">
                        <Link id="verTodos" to='/projetos'>
                            Ver todos os projetos <i className='fa-solid fa-arrow-right'></i>
                        </Link>
                    </div>
                </div>
                <div className="filter-projetos">
                    {categoriaProjetos.map((categoriaProjeto) => (
                        <span
                            key={categoriaProjeto}
                            className={`filtro ${categoriaProjetoAtiva === categoriaProjeto ? 'active-filter' : ''}`}
                            onClick={() => setCategoriaProjetoAtiva(categoriaProjetoAtiva === categoriaProjeto ? 'Todas' : categoriaProjeto)}
                        >
                            {categoriaProjeto}
                        </span>
                    ))}
                </div>
                <div className="container-destaques">
                    {destaquesFiltrados.map((projeto) => (
                        <ProjetoCard
                            key={projeto.id}
                            titulo={projeto.titulo}
                            subtitulo={projeto.subtitulo}
                            imagem={projeto.imagem}
                            tecnologias={projeto.tecnologias}
                            status={projeto.status}
                            slug={projeto.slug}
                        />
                    ))}

                </div>
            </div>
        </Section>
    )
}

export default Destaques
```

### `src/components/sections/Feedback/Feedback.css`

```css
/* ================= FEEDBACK ================= */

.container-feedback, .title-feedback, .content-feedback, .cta-conversar {
  width: 100%; position: relative;
}

.btn-cta-contato {
  transition: var(--ease);
}

.cta-subtitle {
  color: var(--text-accent); font-size: var(--text-xs); font-weight: 600;
}

.cta-left h2 {
  font-size: var(--text-title-sm); color: var(--text-primary);
}

.title-feedback, .container-feedback {
  padding: var(--padding-md) 0;
}

.btn-cta-contato {
  background-color: var(--btn-secondary-bg); color: var(--btn-secondary-text);
  border: 1px solid var(--btn-secondary-border);
}

.container-feedback { display: flex; flex-direction: column; gap: 25px; }

.title-feedback { display: flex; align-items: flex-end; justify-content: space-between; }

.btn-feedbacks { width: 40%; display: flex; justify-content: flex-end; gap: 5px; }

.content-feedback { display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px; padding: var(--padding-sm) 0; }

.feedback-featured-card, .cta-conversar {
  background-color: var(--bg-dark); color: var(--btn-primary-text); border-radius: var(--radius-md);
  position: relative; overflow: hidden;
}

.feedback-featured-card { padding: var(--padding-lg); display: flex; flex-direction: column; gap: 20px; }

.feedback-featured-card::after, .cta-conversar::after { content: ""; position: absolute; background-color: var(--bg-accent); z-index: 1; }

.feedback-featured-card::after { bottom: -40px; right: -30px; width: 180px; height: 180px; border-radius: 40px; transform: rotate(-15deg); }

.feedback-featured-card > *, .cta-left, .cta-right { position: relative; z-index: 2; }

.feedback-featured-card p, .cta-left p { color: var(--color-muted); font-size: var(--text-md); line-height: 1.6; }

.cta-conversar { margin-top: 30px; padding: 45px 50px; display: flex; align-items: center; justify-content: space-between; gap: 24px; }

.cta-conversar::after { right: 12%; bottom: -55px; width: 220px; height: 220px; border-radius: 50px; transform: rotate(-18deg); opacity: 0.9; }

.cta-left { display: flex; flex-direction: column; gap: 10px; }

.cta-subtitle { letter-spacing: 1px; }

.cta-left h2 { color: var(--btn-primary-text); line-height: 1.2; }

.btn-cta-contato {
  padding: var(--padding-sm-button) var(--padding-lg); border-radius: var(--radius-pill); font-size: var(--text-sm);
  font-weight: 600; text-decoration: none; display: inline-flex; align-items: center; gap: 10px; white-space: nowrap;
}

.btn-cta-contato i { color: var(--btn-secondary-hover-text); }

@media (max-width: 1024px) {

  .content-feedback {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 18px;
    }

}

@media (max-width: 768px) {

  .cta-conversar {
      flex-direction: column;
      align-items: stretch;
      padding: 24px 20px;
    }

  .cta-conversar::after {
      right: -40px;
      bottom: -70px;
      width: 150px;
      height: 150px;
      opacity: 0.3;
    }

}
```

### `src/components/sections/Feedback/Feedback.jsx`

```jsx
import SectionHeader from "../../ui/SectionHeader/SectionHeader.jsx";
import Section from "../../layout/Section.jsx";
import CardContato from "../../ui/CardContato/CardContato.jsx";
import FeedBackCard from "../../ui/CardFeedback/CardFeedback.jsx";
import { Link } from 'react-router-dom';
import { useFeedbacks } from '../../../hooks/useFeedbacks.js';
import './Feedback.css';

function FeedBack() {

    const { feedbacks, loading } = useFeedbacks();

    if (loading) {
        return <p>Carregando depoimentos...</p>;
    }

    const destaquesFiltrados = feedbacks
        .filter((f) => f.destaque === true)
        .slice(0, 3)
    return (
        <Section id="feedback">
            <div className="title-feedback">
                <SectionHeader
                    subtitle='DEPOIMENTOS'
                    title='O que dizem sobre meu trabalho'
                />
                <div className="btn-feedbacks">
                    <Link id="verTodosFeedbacks" to='/feedbacks'>
                        Ver todos os Feedbacks <i className='fa-solid fa-arrow-right'></i>
                    </Link>
                </div>
            </div>
            <div className="content-feedback">
                {destaquesFiltrados.map((feedbacks) => (
                    <FeedBackCard
                        key={feedbacks.id}
                        avaliacao={feedbacks.avaliacao}
                        comentario={feedbacks.comentario}
                        iniciais={feedbacks.iniciais}
                        cliente={feedbacks.cliente}
                        cargo={feedbacks.cargo}
                        categoria={feedbacks.categoria}
                    />
                ))}
            </div>
            <CardContato />

        </Section>
    )
}

export default FeedBack
```

### `src/components/sections/Services/Services.css`

```css
/* ================= SERVICES ================= */

.container-servicos, .services-group, .center, .bottom {
  width: 100%; position: relative;
}

.card-icon {
  display: flex; align-items: center; justify-content: center;
}

.service-card {
  border: 1px solid var(--btn-secondary-border); border-radius: var(--radius-md);
}

.bottom a {
  transition: var(--ease);
}

.container-servicos { display: flex; flex-direction: column; gap: 20px; padding: var(--padding-sm); }

.services-group { display: flex; gap: 15px; }

.service-card { width: 300px; padding: var(--padding-md); display: flex; flex-direction: column; gap: 20px; }

.card-icon {
  width: 70px; height: 70px; background-color: var(--bg-soft);
  border-radius: var(--radius-md); color: var(--text-accent); font-size: var(--text-xl);
}

.center { height: 120px; display: flex; flex-direction: column; line-height: 1.2; gap: 10px; }

.center h3 { font-size: var(--text-md); color: var(--text-primary); }

.center p { font-size: var(--text-xs); line-height: 1.5; width: 30ch; }

.bottom { display: flex; }

.bottom a {
  display: flex; align-items: center; gap: 5px; text-decoration: none;
  color: var(--text-accent); font-size: var(--text-xs); font-weight: 600;
}

.bottom a:hover { color: var(--text-accent-hover); }

@media (max-width: 1024px) {

  .services-group {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 18px;
    }

  .service-card {
      width: 100%;
    }

  .center {
      height: auto;
    }

  .center p {
      width: 100%;
    }

}
```

### `src/components/sections/Services/Services.jsx`

```jsx
import Section from "../../layout/Section.jsx";
import SectionHeader from "../../ui/SectionHeader/SectionHeader.jsx";
import './Services.css';


function Services() {
    return (
        <Section id='services'>
            <div className="container-servicos">
                <div className="title-servicos">
                    <SectionHeader
                        subtitle="SERVIÇOS"
                        title="Soluções digitais que transformam ideias em resultados"
                    />
                </div>
                <div className="services-group" id="servicesGroup">
                    <div className="service-card">
                        <div className="top">
                            <div className="card-icon fixed">
                                <i className="fa-solid fa-window-maximize"></i>
                            </div>
                        </div>
                        <div className="center">
                            <h3>Sites & Landing Pages</h3>
                            <p>Páginas rápidas, responsivas e otimizadas para conversão, vendas e captura de clientes.</p>
                        </div>
                        <div className="bottom">
                            <a href="#" className="saiba-mais" id="saibaMaisServicos">Saiba mais <i className="fa-solid fa-arrow-right"></i></a>
                        </div>
                    </div>
                    <div className="service-card">
                        <div className="top">
                            <div className="card-icon fixed">
                                <i className="fa-solid fa-layer-group"></i>
                            </div>
                        </div>
                        <div className="center">
                            <h3>Sistemas Web Sob Medida</h3>
                            <p>Plataformas completas com painéis administrativos, agendamentos, banco de dados e controle de acesso.</p>
                        </div>
                        <div className="bottom">
                            <a href="#" className="saiba-mais" id="saibaMaisServicos">Saiba mais <i className="fa-solid fa-arrow-right"></i></a>
                        </div>
                    </div>
                    <div className="service-card">
                        <div className="top">
                            <div className="card-icon fixed">
                                <i className="fa-solid fa-server"></i>
                            </div>
                        </div>
                        <div className="center">
                            <h3>Desenvolvimento de APIs</h3>
                            <p>Back-ends seguros e integrações eficientes com bancos de dados, gateways de pagamento e sistemas externos.</p>
                        </div>
                        <div className="bottom">
                            <a href="#" className="saiba-mais" id="saibaMaisServicos">Saiba mais <i className="fa-solid fa-arrow-right"></i></a>
                        </div>
                    </div>
                    <div className="service-card">
                        <div className="top">
                            <div className="card-icon fixed">
                                <i className="fa-solid fa-robot"></i>
                            </div>
                        </div>
                        <div className="center">
                            <h3>Automações em Python</h3>
                            <p>Scripts inteligentes, coleta de dados e rotinas automáticas para eliminar tarefas manuais e ganhar escala.</p>
                        </div>
                        <div className="bottom">
                            <a href="#" className="saiba-mais" id="saibaMaisServicos">Saiba mais <i className="fa-solid fa-arrow-right"></i></a>
                        </div>
                    </div>
                </div>
            </div>
        </Section>
    )
}

export default Services
```

### `src/components/sections/SobreMim/SobreMim.css`

```css
/* ================= SOBREMIM ================= */

.container-sobre, .aditional-informations, .convite {
  width: 100%; position: relative;
}

.container-sobre { display: flex; overflow-wrap: break-word; gap: 10px; }

.content-sobre { width: 50%; min-width: 0; display: flex; flex-direction: column; padding: var(--padding-sm); gap: 5px; }

.title-sobre p, .content { font-size: var(--text-md); }

.content { line-height: 1.5; }

.aditional-informations {
  display: grid; grid-template-columns: repeat(2, 1fr); gap: 50px;
  border-bottom: 1px solid var(--btn-secondary-border); padding: var(--padding-lg) 0;
}

.detalhes span { font-size: var(--text-xs); font-weight: 600; color: var(--text-secondary); }

.detalhes p { font-size: var(--text-md); color: var(--text-primary); font-weight: 550; }

.convite { height: 80px; display: flex; align-items: center; gap: 20px; padding: var(--padding-sm) 0; }

.convite button {
  padding: var(--padding-sm) var(--padding-md); border-radius: var(--radius-pill);
  display: flex; align-items: center; gap: 10px; font-size: var(--text-md); cursor: pointer;
  font-weight: 600; font-family: var(--font-body);
}

@media (max-width: 1024px) {

  .container-sobre {
      flex-direction: column;
      align-items: stretch;
    }

}

@media (max-width: 768px) {

  .convite {
      flex-direction: column;
      height: auto;
      gap: 10px;
    }

  .convite button {
      width: 100%;
    }

}
```

### `src/components/sections/SobreMim/SobreMim.jsx`

```jsx
import SectionHeader from '../../ui/SectionHeader/SectionHeader.jsx';
import Section from '../../layout/Section.jsx';
import logo from '/src/assets/perfil-site.jpg';
import './SobreMim.css';

function SobreMim() {
    return (
        <Section id='sobre'>
            <div className="container-sobre">
                <div className="imagem-sobre">
                    <div className="image-sobre">
                        <div className="imagem">
                            <img src={logo} alt="Imagem de perfil do Dev" />
                        </div>
                    </div>
                </div>
                <div className="content-sobre">
                    <SectionHeader
                        subtitle='SOBRE MIM'
                        title='Sou Mayckon, Desenvolvedor Full-Stack focado em soluções Reais e Escaláveis '
                        description='Desenvolvedor Full-Stack especializado em criar sistemas web escaláveis com Python, PostgreSQL, JavaScript, React e TypeScript. Atuo de ponta a ponta — do banco de dados ao deploy — com experiência em e-commerces, agendamentos e reservas, sempre priorizando segurança, testes automatizados e alta disponibilidade.'
                    />
                    <div className="aditional-informations">
                        <div className="detalhes">
                            <span>LOCALIZAÇÃO</span>
                            <p>Brasília, Brasil</p>
                        </div>
                        <div className="detalhes">
                            <span>DISPONIBILIDADE</span>
                            <p>Aberto a novos projetos</p>
                        </div>
                        <div className="detalhes">
                            <span>EMAIL</span>
                            <p>mayckonkennedy877@gmail.com</p>
                        </div>
                        <div className="detalhes">
                            <span>IDIOMAS</span>
                            <p>Português</p>
                        </div>
                    </div>
                    <div className="convite">
                        <button id="btnTrabalhar">Vamos trabalhar juntos <i className='fa-solid fa-arrow-right'></i></button>
                        <button id="cvSobre"> <a className='download-curriculo' href="/Curriculo-Mayckon-Duarte.pdf" download='Curriculo-Mayckon-Duarte.pdf'>Baixar CV</a></button>
                    </div>
                </div>
            </div>
        </Section>
    )
}

export default SobreMim
```

### `src/components/sections/Tecnologias/Tecnologias.css`

```css
/* ================= TECNOLOGIAS ================= */

.container-tecnologias, .tech-card, .name-tech, .load-experience, .barra {
  width: 100%; position: relative;
}

.name-sigla span {
  display: flex; align-items: center; justify-content: center;
}

.tecnologia-card {
  border: 1px solid var(--btn-secondary-border); border-radius: var(--radius-md);
}

.tecnologia-card {
  background-color: var(--bg-card);
}

.tecnologia-card {
  transition: var(--ease);
}

.container-tecnologias { display: flex; flex-direction: column; gap: 20px; padding: var(--padding-sm); }

.tech-card { display: flex; flex-wrap: wrap; gap: 20px; padding: var(--padding-sm); }

.tecnologia-card {
  min-width: 250px; padding: var(--padding-md); display: flex;
  flex-direction: column; align-items: center; gap: 25px; cursor: pointer;
}

.tecnologia-card:hover { border-color: var(--btn-secondary-hover-border); box-shadow: var(--shadow-md); }

.tecnologia-card:hover #initialTech { background-color: var(--bg-accent); }

.name-tech { display: flex; align-items: center; gap: 10px; }

.name-sigla span {
  width: 50px; height: 50px; background-color: var(--bg-dark); border-radius: var(--radius-md);
  color: var(--btn-primary-text); font-family: var(--font-heading); font-weight: 550;
}

.name-tech h4 { font-size: var(--text-lg); display: inline-block; color: var(--text-primary); }

.load-experience { height: 8px; display: flex; align-items: center; gap: 5px; }

.barra { height: 100%; background-color: var(--color-muted); border-radius: var(--radius-pill); overflow: hidden; }

.load-fill { height: 100%; background-color: var(--bg-accent); transition: var(--ease); }

@media (max-width: 1024px) {

  .tech-card {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
      gap: 16px;
    }

  .tecnologia-card {
      min-width: 0;
      width: 100%;
    }

}

@media (max-width: 768px) {

  .tecnologia-card {
      flex-direction: row;
      justify-content: space-between;
      padding: 14px 16px;
      gap: 12px;
    }

  .name-sigla span {
      width: 42px;
      height: 42px;
      font-size: var(--text-sm);
    }

  .name-tech h4 {
      font-size: var(--text-md);
    }

  .load-experience {
      max-width: 105px;
    }

}
```

### `src/components/sections/Tecnologias/Tecnologias.jsx`

```jsx
import SectionHeader from '../../ui/SectionHeader/SectionHeader.jsx';
import tecnologias from '/src/data/tecnologias.json';
import Section from '../../layout/Section.jsx';
import { useState } from 'react';
import './Tecnologias.css';

function Tecnologias() {
    const categorias = ['Todas', ...new Set(tecnologias.map((t) => t.categoria))]
    const [categoriaAtiva, setCategoriaAtiva] = useState('Todas');

    const tecnologiasFiltradas = categoriaAtiva === 'Todas'
        ? tecnologias
        : tecnologias.filter((tech) => tech.categoria === categoriaAtiva)

    return (
        <Section id="tecnologias" >
            <div className="container-tecnologias">
                <div className="title-tecnologias">
                    <SectionHeader
                        subtitle='TECNOLOGIAS'
                        title='Ferramentas que uso no dia a dia'
                    />
                </div>
                <div className="filtros-tecnologias">
                    {categorias.map((categoria) => (
                        <span
                            key={categoria}
                            className={`filtro ${categoriaAtiva === categoria ? 'active-filter' : ''}`}
                            onClick={() => setCategoriaAtiva(categoria)}
                        >
                            {categoria}
                        </span>
                    ))}
                </div>
                <div className="tecnologias" id="tecnologias">
                    <div className="tech-card">
                        {tecnologiasFiltradas.map((tech) => (
                            <div className="tecnologia-card" key={tech.id}>
                                <div className="name-tech">
                                    <div className="name-sigla">
                                        <span id='initialTech'>{tech.sigla}</span>
                                    </div>
                                    <div className="name-title">
                                        <h4>{tech.nome}</h4>
                                        <p>{tech.categoria}</p>
                                    </div>
                                </div>
                                <div className="load-experience">
                                    <div className="barra">
                                        <div
                                            className="load-fill"
                                            style={{ width: `${tech.porcentagem}%` }}
                                        ></div>
                                    </div>
                                    <span>{tech.porcentagem}%</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </Section>
    )
}

export default Tecnologias
```

## ui

### `src/components/ui/Breadcrumb/Breadcrumb.css`

```css
/* ================= BREADCRUMB ================= */

.navigation-page { display: flex; align-items: center; flex-wrap: wrap; gap: 8px; font-size: var(--text-sm); margin-bottom: 16px; }

.breadcrumb-item { display: inline-flex; align-items: center; gap: 8px; }

.breadcrumb-link { color: var(--text-secondary); text-decoration: none; transition: color var(--transition); }

.breadcrumb-link:hover { color: var(--text-primary); text-decoration: underline; }

.breadcrumb-separator { color: var(--text-secondary); user-select: none; }

.breadcrumb-current { color: var(--text-secondary); font-weight: 600; }
```

### `src/components/ui/Breadcrumb/Breadcrumb.jsx`

```jsx
import { Link } from 'react-router-dom';
import './Breadcrumb.css';

function Breadcrumb({ items }) {
    return (
        <nav className="navigation-page" ara-label="Breadcump">
            {items.map((item, index) => {
                const isLast = index === items.length - 1;

                return (
                    <span key={item.label} className="breadcrumb-item">
                        {!isLast ? (
                            <>
                                <Link to={item.path} className="breadcrumb-link">
                                    {item.label}
                                </Link>
                                <span className="breadcrumb-separator">/</span>
                            </>
                        ): (
                            <span className="breadcrumb-current">{item.label}</span>
                        )}
                    </span>
                );
            })}
        </nav>
    )
}

export default Breadcrumb
```

### `src/components/ui/CardContato/CardContato.css`

```css
/* ================= CARDCONTATO ================= */

.modal-container {
  border: 1px solid var(--btn-secondary-border); border-radius: var(--radius-md);
}

.modal-container {
  background-color: var(--bg-card);
}

.chip-btn, .btn-whatsapp {
  transition: var(--ease);
}

.btn-whatsapp {
  background-color: var(--btn-primary-bg); color: var(--btn-primary-text);
  border: 1px solid var(--btn-primary-border); text-decoration: none;
}

.modal-overlay {
  position: fixed; inset: 0; background-color: rgba(0, 0, 0, 0.65);
  display: flex; align-items: center; justify-content: center; padding: var(--padding-sm);
  z-index: 10000; animation: fadeIn 0.2s ease-in-out;
}

.modal-container {
  color: var(--text-secondary); width: 100%; max-width: 460px; padding: var(--padding-md);
  box-shadow: var(--shadow-md); animation: slideUp 0.25s ease-out;
}

.modal-header { display: flex; justify-content: space-between; align-items: flex-start; gap: 1rem; }

.modal-header h2 { margin: 0; font-size: var(--text-xl); font-weight: 800; line-height: 1.2; color: var(--text-primary); }

.modal-close {
  background: transparent; border: none; font-size: 1.75rem; line-height: 1;
  color: var(--text-secondary); cursor: pointer; padding: 0 4px; transition: var(--ease);
}

.modal-close:hover { color: var(--text-primary); }

.modal-description { margin: 0.75rem 0 1.5rem; font-size: var(--text-sm); color: var(--text-secondary); line-height: 1.5; }

.modal-form { display: flex; flex-direction: column; gap: 1.25rem; }

.form-group { display: flex; flex-direction: column; gap: 0.45rem; }

.form-group label { font-size: var(--text-xs); font-weight: 700; color: var(--text-primary); }

.form-group :is(input, textarea) {
  width: 100%; padding: 0.75rem 0.95rem; border: 1px solid var(--btn-secondary-border);
  border-radius: var(--radius-md); background-color: var(--bg-input); color: var(--text-primary);
  font-family: inherit; font-size: var(--text-sm); outline: none; transition: var(--ease); box-sizing: border-box;
}

.form-group :is(input, textarea):focus, .form-group input.input-error { border-color: var(--bg-accent); }

.error-text { font-size: var(--text-xs); color: var(--text-accent); font-weight: 500; }

.chips-group { display: flex; flex-wrap: wrap; gap: 0.5rem; }

.chip-btn {
  background-color: var(--bg-section); border: 1px solid var(--btn-secondary-border);
  color: var(--text-secondary); padding: 0.45rem 0.85rem; border-radius: var(--radius-pill);
  font-size: var(--text-xs); font-weight: 600; cursor: pointer;
}

.chip-btn:hover { background-color: var(--btn-secondary-hover-bg); color: var(--text-primary); }

.chip-btn.active { background-color: var(--bg-soft); border-color: var(--bg-accent); color: var(--text-accent); }

.btn-whatsapp {
  margin-top: 0.4rem; border-radius: var(--radius-pill); padding: 0.95rem 1.5rem;
  font-size: var(--text-sm); font-weight: 700; cursor: pointer;
}

.btn-whatsapp:active { transform: scale(0.98); }

.modal-footer-link { margin: 0; text-align: center; font-size: var(--text-xs); color: var(--text-secondary); }

.modal-footer-link a { color: var(--text-primary); font-weight: 700; text-decoration: none; }

.modal-footer-link a:hover { text-decoration: underline; color: var(--text-accent); }

@media (max-width: 768px) {

  .modal-overlay {
      align-items: flex-end;
      padding: 0;
    }

  .modal-container {
      max-width: 100%;
      border-radius: 22px 22px 0 0;
      border-bottom: none;
      padding: 16px 18px calc(20px + env(safe-area-inset-bottom));
      max-height: 92dvh;
      overflow-y: auto;
      animation: slideUpSheet 0.28s cubic-bezier(0.22, 1, 0.36, 1);
    }

  .modal-container::before {
      content: "";
      display: block;
      width: 40px;
      height: 4px;
      background-color: var(--color-border-strong);
      border-radius: var(--radius-pill);
      margin: 0 auto 14px;
    }

  .modal-close {
      min-width: 44px;
      min-height: 44px;
      display: flex;
      align-items: center;
      justify-content: center;
    }

  .chip-btn {
      min-height: 40px;
      padding: 8px 14px;
    }

}
```

### `src/components/ui/CardContato/CardContato.jsx`

```jsx
import { useState, useEffect } from 'react'
import './CardContato.css'

function CardContato({ open, onClose }) {

    const tiposProjetos = [
        'Landing Page / Site',
        'Sistema Web sob medida',
        'Automação em Python',
        'E-commerce / Outro',
    ];

    const numeroTelefone = '61984092729';

    const [nome, setNome] = useState('');
    const [tipoProjeto, setTipoProjeto] = useState('');
    const [descricao, setDescricao] = useState('');
    const [errorNome, setErrorNome] = useState('');

    useEffect(() => {
        const handleKeyDown = (e) => {
            if (e.key === 'Escape' && open) onClose();
        }

        window.addEventListener('keydown', handleKeyDown);

        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [open, onClose]);

    if (!open) return null;

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!nome.trim()) {
            setErrorNome('Por favor, informe seu nome.');
            return;
        }
        const textoBase =
            `Olá Mayckon! Meu nome é *${nome.trim()}*.\n` +
            `Tenho interesse em um projeto de *${tipoProjeto}. \n*` +
            (descricao.trim() ? `\n\n*Resumo da ideia:* ${descricao.trim()}` : '');

        const urlWhatsapp = `https://wa.me/${numeroTelefone}?=text=${encodeURIComponent(textoBase)}`;

        window.open(urlWhatsapp, '_blank', 'noopener, noreferrer');

    };

    const linkDireto =
        `https://wa.me/${numeroTelefone}?text=${encodeURIComponent(
            'Olá Mayckon! Vi seu portfólio e gostaria de conversar sobre um projeto.'
        )}`;

    return (
        <>
            <div className="modal-overlay" onClick={onClose} role='dialog' aria-modal='true'>
                <div className="modal-container" onClick={(e) => e.stopPropagation()}>
                    <div className="modal-header">
                        <h2>Vamos tirar o seu projeto do papel</h2>
                        <button
                            type='button'
                            className='modal-close'
                            onClick={onClose}
                            aria-label='Fechar modal'
                        >
                            &times;
                        </button>
                    </div>
                    <p className="modal-description">
                        Preencha os dados abaixo para iniciarmos uma conversa no WhatsApp com o contexto da sua ideia.
                    </p>
                    <form onSubmit={handleSubmit} className="modal-form" noValidate>
                        <div className="form-group">
                            <label htmlFor="nome">Seu nome:</label>
                            <input 
                                id='nome'
                                type="text" 
                                placeholder='Como devo te chamar?'
                                value={nome}
                                className={errorNome ? 'input-error': ''}
                                onChange={(e) => {
                                    setNome(e.target.value);
                                    if (errorNome) setErrorNome('');
                                }}
                            />
                            {errorNome && <span className='error-text'>{errorNome}</span>}
                        </div>
                        <div className="form-group">
                            <label>Tipo de projeto</label>
                            {tiposProjetos.map((tipo) => (
                                <button 
                                    key={tipo}
                                    type='button'
                                    className={`chip-btn ${tipoProjeto === tipo ? 'active': ''}`}
                                    onClick={() => setTipoProjeto(tipo)}
                                >
                                    {tipo}
                                </button>
                            ))}
                        </div>
                        <div className="form-group">
                            <label htmlFor="descricao">Resumo da ideia (opcional)</label>
                            <input
                                id='descricao'
                                type="text" 
                                rows={3}
                                placeholder='Ex: Preciso automatizar planilhas ou criar um sistema de agendamento.'
                                value={descricao}
                                onChange={(e) => setDescricao(e.target.value)}
                            />
                        </div>
                        <button type='submit' className="btn-whatsapp">
                            Continuar no Whatsapp <i className="fa-solid fa-arrow-right"></i>
                        </button>
                        <p className="modal-footer-link">
                            Prefere não preencher?{' '}
                            <a href={linkDireto} target='_blank' rel='noopener noreferrer'>
                                Chamar direto no WhatsApp
                            </a>
                        </p>
                    </form>
                </div>
            </div>
        </>
    )
}

export default CardContato
```

### `src/components/ui/CardFeedback/CardFeedback.css`

```css
/* ================= CARDFEEDBACK ================= */

.card-feedback, .profile-client {
  width: 100%; position: relative;
}

.circle-profile {
  display: flex; align-items: center; justify-content: center;
}

.card-feedback {
  border: 1px solid var(--btn-secondary-border); border-radius: var(--radius-md);
}

.card-feedback {
  background-color: var(--bg-card);
}

.card-feedback {
  transition: var(--ease);
}

.card-feedback { padding: var(--padding-md); display: flex; flex-direction: column; justify-content: space-between; gap: 20px; }

.card-feedback:hover { border-color: var(--btn-secondary-hover-border); box-shadow: var(--shadow-md); }

.avaliacao { display: flex; align-items: center; gap: 4px; color: var(--text-accent); font-size: var(--text-sm); justify-content: space-between; }

.comentario p { line-height: 1.6; }

.profile-client { display: flex; align-items: center; gap: 12px; padding-top: 15px; border-top: 1px solid var(--btn-secondary-border); }

.profile-client .left { width: auto; }

.circle-profile {
  width: 45px; height: 45px; border-radius: 50%; background-color: var(--bg-soft);
  border: 1px solid var(--btn-secondary-border); color: var(--text-accent);
  font-family: var(--font-heading); font-size: var(--text-sm); font-weight: 700; flex-shrink: 0;
}

.profile-client .right { width: auto; padding: 0; flex-direction: column; align-items: flex-start; gap: 2px; }

.profile-client .right h4 { font-size: var(--text-sm); font-weight: 600; color: var(--text-primary); }

.profile-client .right p { font-size: var(--text-xs); }
```

### `src/components/ui/CardFeedback/CardFeedback.jsx`

```jsx
import './CardFeedback.css'


function FeedBackCard({ id, avaliacao, comentario, iniciais, cliente, cargo, categoria }) {
    return (
        <>
            <div className="card-feedback" key={id}>
                <div className="avaliacao">
                    <div className="avaliacao-estrelas">
                        {Array.from({ length: avaliacao }).map((_, index) => (
                            <i key={index} className="fa-solid fa-star"></i>
                        ))}
                    </div>
                    <span className="categoria-feedback" key={id}>
                        {categoria}
                    </span>
                </div>
                <div className="comentario">
                    <p>{comentario}</p>
                </div>
                <div className="profile-client">
                    <div className="left">
                        <div className="circle-profile">
                            <span>{iniciais}</span>
                        </div>
                    </div>
                    <div className="right">
                        <h4>{cliente}</h4>
                        <p>{cargo}</p>
                    </div>
                </div>
            </div>
        </>
    )
}

export default FeedBackCard
```

### `src/components/ui/Footer/Footer.css`

```css
/* ================= FOOTER ================= */

.container-footer {
  width: 100%; position: relative;
}

.links-span {
  display: flex; align-items: center; justify-content: center;
}

.links-span:hover { transform: var(--lift); }

.name-footer h3 { font-size: var(--text-xl); }

#footerPage { background-color: var(--bg-dark); }

.container-footer { padding: var(--padding-md) 0; display: flex; gap: 10px; justify-content: space-between; }

.card-info-footer { width: 30%; padding: var(--padding-sm) 0; display: flex; flex-direction: column; gap: 10px; }

.card-navigation-footer { width: 40%; display: flex; align-items: center; justify-content: center; }

.name-nav-footer { display: flex; align-items: center; width: 100%; gap: 10px; color: var(--text-primary); }

.name-footer h3 { color: var(--text-secondary); }

.section-footer a, .links-span a { color: var(--text-secondary);  width: 100%; height: 100%; display: flex; align-items: center; justify-content: center; text-decoration: none;}

#cardDev { width: 15%; display: flex; align-items: center; justify-content: space-around; gap: 20px; }

.links-span { width: 35px; height: 35px; border-radius: 50%; border: 1px solid var(--text-secondary); cursor: pointer; }

.links-span:hover { border-color: var(--text-accent); transition: var(--transition); }

.links-span:hover a, .links-span:hover { color: var(--text-accent); }

@media (max-width: 768px) {

  .container-footer {
      flex-direction: column;
      align-items: center;
      text-align: center;
      gap: 20px;
      padding: 32px 16px;
    }

  .name-nav-footer {
      justify-content: center;
    }

  .card-navigation-footer ul {
      display: flex;
      flex-wrap: wrap;
      justify-content: center;
      gap: 8px 18px;
      list-style: none;
    }

  .section-footer a {
      padding: 8px 4px;
      min-height: 40px;
      display: inline-flex;
      align-items: center;
    }

  #cardDev {
      justify-content: center;
      gap: 16px;
    }

  .links-span {
      width: 44px;
      height: 44px;
      font-size: var(--text-md);
    }

}
```

### `src/components/ui/Footer/Footer.jsx`

```jsx
import Section from '../../layout/Section.jsx';
import { Link, useLocation } from 'react-router-dom'
import './Footer.css'


function FooterPage() {

    const { pathname, hash } = useLocation();

    const getLinkClasses = (targetHash) => {
        if (pathname != '/home') return 'section-link '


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
                                <Link to='/home#home' className={getLinkClasses('#home')}>Home</Link>
                            </li>
                            <li className="section-footer">
                                <Link to='/home#services' className={getLinkClasses('#services')}>Serviços</Link>
                            </li>
                            <li className="section-footer">
                                <Link to='/home#tecnologias' className={getLinkClasses('#tecnologias')}>Tecnologias</Link>
                            </li>
                            <li className="section-footer">
                                <Link to='/home#sobre' className={getLinkClasses('#sobre')}>Sobre</Link>
                            </li>
                            <li className="section-footer">
                                <Link to='/home#projetosDestaques' className={getLinkClasses('#projetosDestaques')}>Detaques</Link>
                            </li>
                            <li className="section-footer">
                                <Link to='/home#feedback' className={getLinkClasses('#feedback')}>FeedBack</Link>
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
        </Section>
    )
}

export default FooterPage
```

### `src/components/ui/ProjetoCard/ProjetoCard.css`

```css
/* ================= PROJETOCARD ================= */

.card-image, .title-card, .tech-projects, .link-detalhe {
  width: 100%; position: relative;
}

.card-image {
  display: flex; align-items: center; justify-content: center;
}

.destaque {
  border: 1px solid var(--btn-secondary-border); border-radius: var(--radius-md);
}

.destaque {
  background-color: var(--bg-card);
}

.link-detalhe a {
  transition: var(--ease);
}

.destaque {
  width: 100%; max-width: 250px; height: 380px; padding: var(--padding-sm);
  display: flex; flex-direction: column; align-items: center; gap: 10px; cursor: pointer;
}

.card-image { height: 150px; overflow: hidden; border-radius: var(--radius-md); }

.title-card { line-height: 1.5; }

.title-card h3 { font-size: var(--text-md); color: var(--text-primary); }

.title-card p { font-size: var(--text-xs); }

.tech-projects {
  height: 90px; display: flex; flex-wrap: wrap; align-items: center; justify-content: center;
  padding: var(--padding-sm) 0; border-bottom: 1px solid var(--btn-secondary-border); gap: 5px;
}

.link-detalhe { height: 30px; padding: var(--padding-xs) 0; display: flex; align-items: flex-end; }

.link-detalhe a {
  text-decoration: none; color: var(--text-accent); display: flex; align-items: center;
  gap: 10px; font-size: var(--text-sm); font-weight: 550;
}

@media (max-width: 768px) {

  .destaque {
      max-width: 100%;
      height: auto;
    }

  .tech-projects {
      height: auto;
      justify-content: flex-start;
    }

}
```

### `src/components/ui/ProjetoCard/ProjetoCard.jsx`

```jsx
import './ProjetoCard.css'


function ProjetoCard({titulo, subtitulo, imagem, tecnologias = [], slug, categoria}) {
    return (
        <>
            <div className="destaque">
                <div className="card-image">
                    {categoria && (
                        <span className="badge-categoria">{categoria}</span>
                    )}
                    <img src={imagem} alt={titulo} />
                </div>
                <div className="title-card">
                    <h3>{titulo}</h3>
                    <p>{subtitulo}</p>
                </div>
                <div className="tech-projects">
                    {tecnologias.slice(0, 3).map((tech) => (
                        <span key={tech} className='project-tech'>
                            {tech}
                        </span>
                    ))}
                    {tecnologias.length > 3 && (
                        <span className='project-tech'>+{tecnologias.length - 3}</span>
                    )}
                </div>
                <div className="link-detalhe">
                    <a href={`/projetos/${slug}`} target='_self'>
                        Ver detalhes <i className='fa-solid fa-arrow-right'></i>
                    </a>
                </div>
                
            </div>
        </>
    )
}
export default ProjetoCard
```

### `src/components/ui/QuoteCard/QuoteCard.css`

```css
/* ================= QUOTECARD ================= */

.quote-card-container {
  width: 100%; position: relative;
}

.quote-card-container {
  display: flex; gap: 15px; background-color: var(--color-dark); color: var(--color-border);
  padding: var(--padding-md); border-radius: 12px; font-family: var(--font-body); font-style: italic;
}

.quote-icon { margin-bottom: 1.5rem; display: block; }

.quote-author { display: flex; flex-direction: column; gap: 0.25rem; font-size: var(--text-title-xs); font-weight: normal; }

.quote-author span { font-size: 0.875rem; color: #a1a1aa; }

@media (max-width: 768px) {

  .quote-card-container {
      flex-direction: column;
      gap: 8px;
      padding: 18px;
    }

  .quote-icon {
      margin-bottom: 0.25rem;
      width: 30px;
      height: 26px;
    }

  .quote-author {
      font-size: 1.05rem;
      line-height: 1.55;
    }

}
```

### `src/components/ui/QuoteCard/QuoteCard.jsx`

```jsx
import './QuoteCard.css'

function QuoteCard({ comentario }) {
    return (
        <div className="quote-card-container">
            <div className="quote-card">
                <svg
                    className="quote-icon"
                    width="48"
                    height="40"
                    viewBox="0 0 48 40"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                >
                    <path
                        d="M0 40V23.5C0 10.2 7.8 2.4 20.5 0L22.8 5.2C14.8 7.4 11.2 12.8 10.8 20H20V40H0ZM26 40V23.5C26 10.2 33.8 2.4 46.5 0L48.8 5.2C40.8 7.4 37.2 12.8 36.8 20H46V40H26Z"
                        fill="#E31E24"
                    />
                </svg>
            </div>

            <div className="quote-author">
                <strong>{comentario}</strong>
            </div>
        </div>
    );
}

export default QuoteCard;
```

### `src/components/ui/SectionHeader/SectionHeader.css`

```css
/* ================= SECTIONHEADER ================= */

.section-header {
  width: 100%; position: relative;
}

.section-header { display: flex; flex-direction: column; gap: 20px; line-height: 1.5; }

.section-header h1 { font-size: var(--text-title-md); color: var(--text-primary); }

@media (max-width: 1024px) {

  .section-header h1 {
      font-size: 2rem;
      line-height: 1.25;
    }

}

@media (max-width: 768px) {

  .section-header {
      gap: 10px;
    }

  .section-header h1 {
      font-size: 1.8rem;
      line-height: 1.22;
      letter-spacing: -0.02em;
    }

  .section-header {
      align-items: center;
    }

}

@media (max-width: 380px) {

  .section-header h1 {
      font-size: 1.55rem;
    }

}
```

### `src/components/ui/SectionHeader/SectionHeader.jsx`

```jsx
import './SectionHeader.css'


function SectionHeader({subtitle, title, description, className = ""}){
    return (
        <>
            <div className={`section-header ${className}`.trim()}>
                <p className="subtitle">{subtitle}</p>
                <h1>{title}</h1>
                {description && <p>{description}</p>}
            </div>
        </>
    );
}

export default SectionHeader
```

### `src/components/ui/TelefoneCard/TelefoneCard.css`

```css
/* ================= TELEFONECARD ================= */

.card-desenho {
  position: relative; width: 25%; min-width: 220px; height: 90%; background-color: var(--color-surface-dark);
  border-radius: var(--radius-lg, 16px); align-items: center; display: flex; justify-content: center;
  flex-direction: column; padding: var(--padding-sm); gap: 10px;
}

.card-desenho::after {
  content: ''; position: absolute; z-index: -1; width: 85%; height: 100%; background-color: var(--text-accent, #d91e26);
  border-radius: 60% 60% 0 40% / 50% 60% 0 30%; bottom: -80px; right: -80px; transform: rotate(-12deg);
}
```

### `src/components/ui/TelefoneCard/TelefoneCard.jsx`

```jsx
import './TelefoneCard.css'

export function CardFitLife() {
  return (
    <div className="card-desenho">
      <svg
        width="130"
        height="220"
        viewBox="0 0 130 220"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <rect x="4" y="4" width="122" height="212" rx="22" fill="#121417" stroke="#1E2025" strokeWidth="4" />
        <rect x="52" y="14" width="26" height="3" rx="1.5" fill="#2A2D34" />
        
        <rect x="20" y="28" width="32" height="4" rx="2" fill="#E4E4E7" />
        <circle cx="106" cy="30" r="3" fill="#E31E24" />

        <circle cx="65" cy="76" r="24" stroke="#282B32" strokeWidth="6" />
        <circle
          cx="65"
          cy="76"
          r="24"
          stroke="#E31E24"
          strokeWidth="6"
          strokeDasharray="150.8"
          strokeDashoffset="42"
          strokeLinecap="round"
          transform="rotate(-90 65 76)"
        />
        <text x="65" y="81" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="bold" fontFamily="sans-serif">
          72%
        </text>

        {/* Dois blocos médios */}
        <rect x="20" y="114" width="42" height="20" rx="6" fill="#252830" />
        <rect x="68" y="114" width="42" height="20" rx="6" fill="#252830" />

        {/* Lista de 3 itens */}
        <rect x="20" y="144" width="90" height="14" rx="7" fill="#252830" />
        <circle cx="28" cy="151" r="3.5" fill="#E31E24" />

        <rect x="20" y="164" width="90" height="14" rx="7" fill="#252830" />
        <circle cx="28" cy="171" r="3.5" fill="#9CA3AF" />

        <rect x="20" y="184" width="90" height="14" rx="7" fill="#252830" />
        <circle cx="28" cy="191" r="3.5" fill="#9CA3AF" />
      </svg>

      <p className="card-titulo">Projeto: FitLife App</p>
    </div>
  );
}
```

## pages

### `src/pages/FeedBacks/FeedBacks.css`

```css
/* ================= FEEDBACKS ================= */

.feedback-metrics, .feedback-contain, .container-avaliacao, .numero-avaliacao, .estrelas, .content-feedback-page, .grid-feedbacks, .deixar-feedback, .grid-avaliacao-comentario {
  width: 100%; position: relative;
}

.inicial {
  display: flex; align-items: center; justify-content: center;
}

.feedback-form-card, .feedback-metrics, .card-avaliacao, .resumo-confianca, .adicionar-feedback {
  border: 1px solid var(--btn-secondary-border); border-radius: var(--radius-md);
}

.feedback-form-card, .feedback-metrics, .adicionar-feedback {
  background-color: var(--bg-card);
}

.marca-tag, .btn-enviar, .btn-enviar-feedback {
  transition: var(--ease);
}

.btn-enviar, .btn-enviar-feedback {
  background-color: var(--btn-primary-bg); color: var(--btn-primary-text);
  border: 1px solid var(--btn-primary-border); text-decoration: none;
}

.marca-tag {
  background-color: var(--btn-secondary-bg); color: var(--btn-secondary-text);
  border: 1px solid var(--btn-secondary-border);
}

.grid-feedbacks { display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px; padding: var(--padding-sm) 0; }

.grid-feedbacks { gap: 15px; padding: var(--padding-md) 0; }

.feedback-metrics { display: grid; grid-template-columns: repeat(5, 1fr); gap: 15px; padding: var(--padding-md); }

.metric-item { display: flex; flex-direction: column; gap: 4px; }

.metric-item strong { font-family: var(--font-heading); font-size: var(--text-title-sm); color: var(--text-primary); }

.metric-item span { font-size: var(--text-xs); color: var(--text-secondary); }

.feedback-tag {
  padding: 2px 10px; border-radius: var(--radius-pill); background-color: var(--bg-soft);
  color: var(--text-accent); font-size: var(--text-xs); font-weight: 600;
}

.feedback-form-grid { display: grid; grid-template-columns: 1fr 1.3fr; gap: 30px; align-items: start; }

.feedback-form-card { padding: var(--padding-lg); display: flex; flex-direction: column; gap: 16px; }

.feedback-form-card :is(input, select, textarea) {
  width: 100%; padding: 12px 14px; border: 1px solid var(--btn-secondary-border);
  border-radius: var(--radius-md); background-color: var(--bg-input); color: var(--text-primary);
  font-size: var(--text-sm); outline: none;
}

.feedback-form-card :is(input, select, textarea):focus { border-color: var(--bg-accent); background-color: var(--bg-page); }

.btn-enviar-feedback {
  padding: var(--padding-sm-button) var(--padding-lg); border-radius: var(--radius-pill); border: none;
  font-size: var(--text-sm); font-weight: 600; cursor: pointer;
  display: inline-flex; align-items: center; justify-content: center; gap: 10px;
}

.feedback-contain { display: grid; align-items: center; padding: var(--padding-md) 0; }

.container-avaliacao { display: flex; align-items: center; gap: 15px; justify-content: space-between; }

.title-feedback-page { width: 60%; }

.card-avaliacao {
  width: 30%; background-color: var(--bg-page); border-radius: var(--radius-lg); padding: var(--padding-md);
  box-shadow: var(--shadow-sm); display: flex; flex-direction: column; gap: 16px;
}

.numero-avaliacao { display: flex; gap: 20px; align-items: baseline; }

.numero-avaliacao p { font-size: var(--text-lg); color: var(--text-secondary); }

.estrelas { display: flex; flex-direction: row; gap: 10px; }

.estrelas i, .estrelas-avaliacao i {color: var(--color-gray);font-size: var(--text-sm);}

.estrelas i.ativa, .estrelas-avaliacao i.ativa {color: var(--star-avaliation);}

.estrelas-avaliacao {display: flex; align-items: center; gap: 4px; margin-left: auto;}

.content-feedback-page { display: flex; padding: var(--padding-sm) 0; }

.card-principal {
  position: relative; overflow: hidden; background-color: var(--color-dark); border-radius: 24px;
  isolation: isolate; display: flex; align-items: center; justify-content: center; padding: var(--padding-lg) var(--padding-xs);
}

.content-comentario-principal, .comentario-card { width: 70%; }

.comentario-card p { color: var(--color-border); font-size: var(--text-title-xs); font-style: italic; font-family: var(--font-body); }

.cliente-dados h5 { color: var(--color-border); }

.avaliacao-card-principal { padding: var(--padding-md) var(--padding-lg); }

.cliente-principal { display: flex; gap: 20px; padding: 0 var(--padding-xl); line-height: 1.5; }

.cliente-principal h5 { font-size: var(--text-lg); }

.cliente-principal p { font-size: var(--text-md); }

.inicial { width: 60px; height: 60px; background-color: var(--text-accent); border-radius: 50%; font-size: var(--text-xl); color: var(--color-border); }

.resumo-confianca {
  margin-top: 3.5rem; padding: var(--padding-md); background-color: var(--bg-section);
  display: flex; flex-direction: column; gap: 2rem;
}

.resumo-numeros {
  display: flex; justify-content: space-around; flex-wrap: wrap; gap: 1.5rem;
  padding-bottom: var(--padding-sm); border-bottom: 1px solid var(--btn-secondary-border);
}

.numero-box strong { display: block; font-size: var(--text-title-xs); color: var(--text-accent); line-height: 1.2; }

.numero-box span { font-size: var(--text-md); color: var(--text-secondary); }

.resumo-marcas { text-align: center; }

.resumo-marcas p { font-size: var(--text-md); font-weight: 600; letter-spacing: 0.08rem; color: var(--text-accent); margin-bottom: 1rem; }

.marcas-lista { display: flex; flex-wrap: wrap; justify-content: center; gap: 0.75rem; }

.marca-tag { padding: var(--padding-xs) var(--padding-sm); border-radius: var(--radius-pill); font-size: var(--text-sm); font-weight: 500; cursor: pointer; }

.estrelas-input { display: flex; align-items: center; gap: 0.4rem; margin-top: 0.35rem; }

.estrela-btn { background: transparent; border: none; padding: 0; cursor: pointer; font-size: var(--text-md); }

.estrela-btn i { color: var(--color-gray); }

.estrela-btn.ativa i { color: var(--star-avaliation); }

.deixar-feedback { padding: var(--padding-md) 0; display: flex; gap: 20px; }

.sua-opiniao { width: 40%; gap: 20px; display: flex; flex-direction: column; }

.info-opiniao { display: flex; margin-top: 20px; flex-direction: column; gap: 20px; }

.info-opiniao p { font-size: var(--text-sm); color: var(--text-primary); }

.badge-opiniao { background-color: var(--bg-accent); padding: var(--padding-xs); border-radius: 50%; color: var(--btn-primary-text); margin-right: 5px; }

.adicionar-feedback { width: 60%; display: flex; flex-direction: column; flex-wrap: wrap; padding: var(--padding-md); box-shadow: var(--shadow-sm); gap: 20px; }

.grid-adicionar-feedback { display: grid; grid-template-columns: repeat(2, 1fr); gap: 20px; }

:is(.cliente, .cargo, .categoria-adicionar, .projeto-slug, .avaliacao, .comentario) {
  width: 100%; display: flex; flex-direction: column; gap: 10px; margin-top: 5px; align-items: flex-start;
}

:is(.cliente, .cargo, .categoria-adicionar, .projeto-slug, .comentario) label { font-weight: 600; font-size: var(--text-sm); }

:is(.cliente input, .cargo input, .projeto-slug input, .comentario textarea, .categoria-adicionar select) {
  border: 1px solid var(--color-border-strong); border-radius: var(--radius-md); padding: var(--padding-sm);
  background-color: var(--bg-section); color: var(--text-secondary); width: 100%;
}

.categoria-adicionar select { cursor: pointer; }

.grid-avaliacao-comentario { display: flex; flex-direction: column; align-items: center; gap: 20px; padding: var(--padding-md) 0; }

.btn-enviar { width: 100%; padding: var(--padding-sm); border-radius: var(--radius-pill); border: none; cursor: pointer; }

@media (max-width: 1024px) {

  .grid-feedbacks {
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 18px;
    }

  .container-avaliacao, .deixar-feedback {
      flex-direction: column;
      align-items: stretch;
    }

  .feedback-metrics {
      grid-template-columns: repeat(3, 1fr);
    }

  .card-principal {
      flex-direction: column;
      padding: 24px;
      gap: 20px;
    }

}

@media (max-width: 768px) {

  .estrela-btn {
      min-width: 42px;
      min-height: 42px;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      font-size: 1.25rem;
    }

  .feedback-metrics {
      grid-template-columns: repeat(2, 1fr);
      padding: 16px;
    }

  .cliente-principal {
      padding: 0;
      flex-wrap: wrap;
      gap: 12px;
    }

  .estrelas-avaliacao {
      margin-left: 0;
      width: 100%;
    }

  .avaliacao-card-principal {
      padding: 12px 0;
    }

  .resumo-numeros {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 8px;
      text-align: center;
    }

  .numero-box strong {
      font-size: var(--text-lg);
    }

  .numero-box span {
      font-size: var(--text-xs);
    }

}
```

### `src/pages/FeedBacks/FeedBacks.jsx`

```jsx
import Section from '../../components/layout/Section.jsx';
import SectionHeader from '../../components/ui/SectionHeader/SectionHeader.jsx';
import { Box, LinearProgress, Stack, Typography } from '@mui/material';
import Breadcrumb from '../../components/ui/Breadcrumb/Breadcrumb.jsx';
import QuoteCard from '../../components/ui/QuoteCard/QuoteCard.jsx';
import { CardFitLife } from '../../components/ui/TelefoneCard/TelefoneCard.jsx';
import { useState } from 'react';
import CardFeedback from '../../components/ui/CardFeedback/CardFeedback.jsx';
import FooterPage from '../../components/ui/Footer/Footer.jsx';
import supabase from '../../services/supabase.js';
import { useFeedbacks } from '../../hooks/useFeedbacks.js';
import './FeedBacks.css';

function FeedbackPage() {
    const { feedbacks: feedback, loading } = useFeedbacks();

    const [categoriaFeedbackAtiva, setCategoriaFeedbackAtiva] = useState('Todos');
    const [busca, setBusca] = useState('');

    const [formData, setFormData] = useState({
        cliente: '',
        cargo: '',
        avaliacao: '',
        categoria: '',
        comentario: '',
        projetoSlug: '',
    });

    const [enviado, setEnviado] = useState(false);
    const [mensagem, setMensagem] = useState({ tipo: '', texto: '' });
    const [hoverEstrela, setHoverEstrela] = useState(0);

    const total = feedback.length;

    const somaNotas = feedback.reduce((acc, item) => acc + (Number(item.avaliacao) || 0), 0);
    const media = total > 0 ? (somaNotas / total).toFixed(1) : '0.0';

    const distribuicao = [5, 4, 3, 2, 1].map((nota) => {
        const quantidade = feedback.filter((item) => item.avaliacao === nota).length;
        const porcentagem = total > 0 ? Math.round((quantidade / total) * 100) : 0;

        return { nota, porcentagem };
    });

    const feedBackPrincipal = feedback.filter((feed) => feed.principal === true);

    const categoriaFeedbacks = [
        'Todos',
        ...new Set(feedback.map((f) => f.categoria).filter(Boolean)),
    ];

    const feedbacksFiltrados = feedback.filter((feedFiltrado) => {
        const bateCategoria =
            categoriaFeedbackAtiva === 'Todos' || feedFiltrado.categoria === categoriaFeedbackAtiva;

        const termo = String(busca || '').toLowerCase().trim();
        const bateBusca =
            !termo ||
            String(feedFiltrado.cliente || '').toLowerCase().includes(termo) ||
            String(feedFiltrado.cargo || '').toLowerCase().includes(termo) ||
            String(feedFiltrado.categoria || '').toLowerCase().includes(termo) ||
            String(feedFiltrado.projetoSlug || '').toLowerCase().includes(termo);

        return bateCategoria && bateBusca;
    });

    const empresas = feedback
        .map((f) => {
            const cargo = String(f.cargo || '');
            return cargo.includes('•') ? cargo.split('•')[1]?.trim() : f.cliente;
        })
        .filter(Boolean);

    const totalCategorias = new Set(feedback.map((f) => f.categoria).filter(Boolean)).size;

    function handleChange(e) {
        const { name, value } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
    }

    async function handleSubmit(e) {
        e.preventDefault();

        if (!formData.avaliacao) {
            setMensagem({
                tipo: 'erro',
                texto: 'Por favor, selecione uma avaliação de 1 a 5 estrelas.',
            });
            return;
        }

        setEnviado(true);
        setMensagem({ tipo: '', texto: '' });

        const { error } = await supabase.from('feedbacks').insert([
            {
                cliente: formData.cliente.trim(),
                cargo: formData.cargo.trim(),
                iniciais: gerarIniciais(formData.cliente),
                avaliacao: Number(formData.avaliacao),
                categoria: formData.categoria,
                comentario: formData.comentario.trim(),
                projeto_slug: formData.projetoSlug.trim() || null,
                aprovado: false,
                principal: false,
                destaque: false,
            },
        ]);
        setEnviado(false);

        if (error) {
            console.error('Erro supabase', error.message);
            setMensagem({
                tipo: 'erro',
                texto: 'Erro ao enviar o formulário. Tente novamente',
            });
            return;
        }

        setMensagem({
            tipo: 'sucesso',
            texto: 'Obrigado! Sua avaliação foi enviada e aparecerá no site assim que for aprovada',
        });

        setFormData({
            cliente: '',
            cargo: '',
            avaliacao: '',
            categoria: '',
            comentario: '',
            projetoSlug: '',
        });
    }

    function gerarIniciais(nome) {
        const partes = nome.trim().split(/\s+/).filter(Boolean);
        if (partes.length === 0) return 'CL';
        if (partes.length === 1) return partes[0].slice(0, 2).toUpperCase();
        return (partes[0][0] + partes[partes.length - 1][0]).toUpperCase();
    }

    return (
        <>
            <Section id='feedbackSectionTop'>
                <div className="feedback-contain">
                    <div className="title-section">
                        <Breadcrumb
                            items={[
                                { label: 'Início', path: '/home' },
                                { label: 'FeedBacks', path: '/feedbacks' },
                                { label: 'Todos os Feedbacks' },
                            ]}
                        />
                        <div className="container-avaliacao">
                            <div className="title-feedback-page">
                                <SectionHeader
                                    subtitle='FEEDBACK DOS CLIENTES'
                                    title='O que meus clientes dizem sobre trabalhar comigo'
                                    description='Resultados reais e relacionamentos de confiança. Veja a opinião de quem já viveu o processo do briefing à entrega.'
                                />
                            </div>
                            <div className="card-avaliacao">
                                <Box>
                                    <h2>{media}</h2>
                                    <p>/ 5</p>
                                </Box>
                                <div className="estrelas">
                                    {[1, 2, 3, 4, 5].map((estrela) => {
                                        const notaNumerica = Number(media);
                                        const cheia = estrela <= Math.floor(notaNumerica);
                                        const meia = !cheia && estrela - 0.5 <= notaNumerica;

                                        return (
                                            <i
                                                key={estrela}
                                                className={`fa-solid ${meia ? 'fa-star-half-stroke' : 'fa-star'} ${cheia || meia ? 'ativa' : ''}`}
                                            ></i>
                                        );
                                    })}
                                </div>
                                <p>Baseado em {feedback.length} avaliações</p>
                                <Stack spacing={0.75}>
                                    {distribuicao.map((item) => (
                                        <Stack key={item.nota} direction="row" spacing={2} sx={{ alignItems: 'center' }}>
                                            <Typography fontWeight="bold" sx={{ minWidth: 6 }}>
                                                {item.nota}
                                            </Typography>
                                            <Box sx={{ flexGrow: 1 }}>
                                                <LinearProgress
                                                    variant='determinate'
                                                    value={item.porcentagem}
                                                    sx={{
                                                        height: 8,
                                                        borderRadius: 5,
                                                        backgroundColor: '#e5e7eb',
                                                        '& .MuiLinearProgress-bar': {
                                                            borderRadius: 5,
                                                            backgroundColor: '#dc2626',
                                                        },
                                                    }}
                                                />
                                            </Box>
                                            <Typography
                                                variant='body2'
                                                color='text.secondary'
                                                sx={{ minWidth: 20, textAlign: 'right' }}
                                            >
                                                {item.porcentagem}%
                                            </Typography>
                                        </Stack>
                                    ))}
                                </Stack>
                            </div>
                        </div>
                    </div>
                </div>
            </Section>
            <Section id='sectionContentFeedback'>
                <div className="content-feedback-page">
                    {feedBackPrincipal.map((f) => (
                        <div key={f.id} className="card-principal">
                            <div className="content-comentario-principal">
                                <QuoteCard comentario={f.comentario} />
                                <div className="avaliacao-card-principal">
                                    <div className="cliente-principal">
                                        <div className="inicial">
                                            <h4>{f.iniciais}</h4>
                                        </div>
                                        <div className="cliente-dados">
                                            <h5>{f.cliente}</h5>
                                            <p>{f.cargo}</p>
                                        </div>
                                        <div className="estrelas-avaliacao">
                                            {Array.from({ length: f.avaliacao || 0 }).map((_, index) => (
                                                <i key={index} className="fa-solid fa-star"></i>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="card-desenho fixed">
                                <CardFitLife />
                            </div>
                        </div>
                    ))}
                </div>
                <div className="content">
                    <div className="search">
                        <div className="span-categoria-feedbacks">
                            {categoriaFeedbacks.map((categorias) => (
                                <span
                                    key={categorias}
                                    className={`filtro-feedback ${categoriaFeedbackAtiva === categorias ? 'active-filter-feed' : ''}`}
                                    onClick={() =>
                                        setCategoriaFeedbackAtiva(
                                            categoriaFeedbackAtiva === categorias ? 'Todos' : categorias
                                        )
                                    }
                                >
                                    <p>{categorias}</p>
                                    <p
                                        className={`quantidade ${categoriaFeedbackAtiva === categorias ? 'active-quantidade' : ''
                                            }`}
                                    >
                                        {categorias === 'Todos'
                                            ? feedback.length
                                            : feedback.filter((fdb) => fdb.categoria === categorias).length}
                                    </p>
                                </span>
                            ))}
                        </div>
                        <div className="search-bar">
                            <input
                                type="text"
                                className='search-input'
                                placeholder='Pesquisar feedbacks...'
                                value={busca}
                                onChange={(e) => setBusca(e.target.value)}
                            />
                            <button type='button' className='search-button'>
                                <i className='fa-solid fa-magnifying-glass'></i>
                            </button>
                        </div>
                    </div>
                    {loading ? (
                        <p>Carregando feedbacks...</p>
                    ) : (
                        <div className="grid-feedbacks">
                            {feedbacksFiltrados.map((fd) => (
                                <CardFeedback
                                    key={fd.id}
                                    id={fd.id}
                                    avaliacao={fd.avaliacao}
                                    comentario={fd.comentario}
                                    iniciais={fd.iniciais}
                                    cliente={fd.cliente}
                                    cargo={fd.cargo}
                                    categoria={fd.categoria}
                                />
                            ))}
                        </div>
                    )}
                    <div className="resumo-confianca">
                        <div className="resumo-numeros">
                            <div className="numero-box">
                                <strong>{feedback.length}</strong>
                                <span>Projetos avaliados</span>
                            </div>
                            <div className="numero-box">
                                <strong>{media}</strong>
                                <span>Nota média geral</span>
                            </div>
                            <div className="numero-box">
                                <strong>{totalCategorias}</strong>
                                <span>Especialidades entregues</span>
                            </div>
                        </div>
                        <div className="resumo-marcas">
                            <p>CLIENTES E PROJETOS ATENDIDOS</p>
                            <div className="marcas-lista">
                                {empresas.map((empresa, index) => (
                                    <span key={index} className='marca-tag'>
                                        {empresa}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </Section>
            <Section id='deixarFeedback'>
                <div className="deixar-feedback">
                    <div className="sua-opiniao">
                        <div className="title-sua-opiniao">
                            <SectionHeader
                                subtitle='SUA OPINIÃO'
                                title='Trabalhamos juntos? Deixe seu Feedback'
                                description='Sua avaliação ajuda outras pessoas a conhecerem meu trabalho e me ajuda a melhorar a cada projeto'
                            />
                        </div>
                        <div className="info-opiniao">
                            <p>
                                <span className="badge-opiniao">
                                    <i className="fa-solid fa-check"></i>
                                </span>
                                Levam menos de 2 minutos
                            </p>
                            <p>
                                <span className="badge-opiniao">
                                    <i className="fa-solid fa-check"></i>
                                </span>
                                Avaliação pública após a aprovação
                            </p>
                            <p>
                                <span className="badge-opiniao">
                                    <i className="fa-solid fa-check"></i>
                                </span>
                                Seus dados não são compartilhados
                            </p>
                        </div>
                    </div>
                    <div className="adicionar-feedback">
                        <form onSubmit={handleSubmit}>
                            <div className="grid-adicionar-feedback">
                                <div className="cliente">
                                    <label htmlFor="cliente">Nome:</label>
                                    <input
                                        type="text"
                                        id="cliente"
                                        name="cliente"
                                        value={formData.cliente}
                                        onChange={handleChange}
                                        placeholder='Nome do cliente ou da empresa...'
                                        required
                                    />
                                </div>
                                <div className="cargo">
                                    <label htmlFor="cargo">Digite o seu cargo:</label>
                                    <input
                                        type="text"
                                        id='cargo'
                                        name='cargo'
                                        value={formData.cargo}
                                        onChange={handleChange}
                                        placeholder='Digite seu cargo na empresa ou como autônomo...'
                                        required
                                    />
                                </div>
                                <div className="categoria-adicionar">
                                    <label htmlFor="categoria">Tipo de Projeto:</label>
                                    <select
                                        id='categoria'
                                        name="categoria"
                                        value={formData.categoria}
                                        onChange={handleChange}
                                        required
                                    >
                                        <option value="">Selecione a categoria</option>
                                        <option value="Sistemas">Sistemas</option>
                                        <option value="Landing Pages">Landing Pages</option>
                                        <option value="Web Site">Web Site</option>
                                    </select>
                                </div>
                                <div className="projeto-slug">
                                    <label htmlFor="projetoSlug">Nome do Projeto (opcional):</label>
                                    <input
                                        type="text"
                                        id="projetoSlug"
                                        name="projetoSlug"
                                        value={formData.projetoSlug}
                                        onChange={handleChange}
                                        placeholder="Ex: Loja Virtual, Sistema de Agendamento..."
                                    />
                                </div>
                            </div>
                            <div className="grid-avaliacao-comentario">
                                <div className="avaliacao">
                                    <label htmlFor="avaliacao">Avaliação</label>
                                    <div className="estrelas-input" onMouseLeave={() => setHoverEstrela(0)}>
                                        {[1, 2, 3, 4, 5].map((nota) => {
                                            const ativa = nota <= (hoverEstrela || Number(formData.avaliacao));
                                            return (
                                                <button
                                                    key={nota}
                                                    type='button'
                                                    className={`estrela-btn ${ativa ? 'ativa' : ''}`}
                                                    onClick={() => setFormData((prev) => ({ ...prev, avaliacao: nota }))}
                                                    onMouseEnter={() => setHoverEstrela(nota)}
                                                    aria-label={`Avaliar com ${nota} ${nota === 1 ? 'estrela' : 'estrelas'}`}
                                                >
                                                    <i className="fa-solid fa-star"></i>
                                                </button>
                                            );
                                        })}
                                    </div>
                                </div>
                                <div className="comentario">
                                    <label htmlFor="comentario">Seu Depoimento:</label>
                                    <textarea
                                        id="comentario"
                                        name="comentario"
                                        rows={4}
                                        value={formData.comentario}
                                        onChange={handleChange}
                                        placeholder="Conte como foi a experiência do briefing à entrega..."
                                        required
                                    />
                                </div>
                                {mensagem.texto && (
                                    <p className={`mensagem-feedback ${mensagem.tipo}`}>
                                        {mensagem.texto}
                                    </p>
                                )}

                                <button type="submit" disabled={enviado} className="btn-enviar">
                                    {enviado ? 'Enviando...' : 'Enviar Avaliação'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </Section>
            <FooterPage />
        </>
    );
}

export default FeedbackPage;
```

### `src/pages/Hero/Hero.css`

```css
/* ================= HERO ================= */

.information-button {
  width: 100%; position: relative;
}

.image-home {
  display: flex; align-items: center; justify-content: center;
}

.projetos, .contato {
  transition: var(--ease);
}

.projetos {
  background-color: var(--btn-primary-bg); color: var(--btn-primary-text);
  border: 1px solid var(--btn-primary-border); text-decoration: none;
}

.contato {
  background-color: var(--btn-secondary-bg); color: var(--btn-secondary-text);
  border: 1px solid var(--btn-secondary-border);
}

.home-contain { display: flex; align-items: center; justify-content: space-between; }

.informations-home {
  width: 55%; height: 600px; display: flex; flex-direction: column;
  align-items: center; justify-content: center; gap: 30px;
}

.information-button { height: 70px; display: flex; align-items: center; gap: 20px; }

.projetos, .contato {
  padding: var(--padding-sm-button) var(--padding-lg); font-size: var(--text-sm);
  border-radius: var(--radius-pill); display: flex; align-items: center; gap: 10px;
  cursor: pointer; font-weight: 510; text-decoration: none;
}

.image-home { flex: 1; }

@media (max-width: 1024px) {

  .home-contain {
      gap: 24px;
    }

  .informations-home {
      width: 54%;
      height: auto;
      padding-block: 32px;
    }

}

@media (max-width: 768px) {

  .home-contain {
      flex-direction: column-reverse;
      text-align: center;
      padding-block: 16px 8px;
      gap: 20px;
    }

  .informations-home {
      width: 100%;
      align-items: center;
      gap: 18px;
      padding: 0;
    }

  .information-button {
      height: auto;
      width: 100%;
      flex-direction: column;
      gap: 10px;
    }

}
```

### `src/pages/Hero/Hero.jsx`

```jsx
import SectionHeader from '../../components/ui/SectionHeader/SectionHeader.jsx';
import logo from '/src/assets/perfil-site.jpg'
import Section from '../../components/layout/Section.jsx';
import { Link } from 'react-router-dom';
import { useState } from 'react';
import CardContato from '../../components/ui/CardContato/CardContato.jsx';
import './Hero.css';

function Hero() {
  const [modalAberta, setModalAberta] = useState(false);

    return (
        <>
            <Section id="home">
                <div className="home-contain">
                    <div className="informations-home">
                        <SectionHeader
                            subtitle="DESENVOLVEDOR FULL STACK"
                            title="Modernidade por fora, eficiência por dentro: A evolução que o seu negócio precisa."
                            description="Foco na experiência do usuário, sistemas seguros e performance - a tecnologia certa para transformar processos manuais em sistemas que rodam sozinhos."
                        />
                        <div className="information-button">
                            <Link to="/home#projetosDestaques" className="projetos">Ver meus projetos <i className="fa-solid fa-arrow-right"></i></Link>
                            <button type="button" className="contato" onClick={() => setModalAberta(true)}>
                                Fale comigo
                            </button>
                        </div>
                    </div>
                    <div className="image-home">
                        <div className="image-contain">
                            <div className="imagem">
                                <img src={logo} alt="Imagem de perfil do Dev" />
                            </div>
                        </div>
                    </div>
                </div>
                <CardContato open={modalAberta} onClose={() => setModalAberta(false)} />
            </Section>
        </>
    )
}

export default Hero
```

### `src/pages/NotFound/NotFound.css`

```css
/* ================= NOTFOUND ================= */

.sugestoes-grid {
  width: 100%; position: relative;
}

.search-input-wrapper .clear-btn {
  display: flex; align-items: center; justify-content: center;
}

.not-found-header h1 {
  font-size: var(--text-title-sm); color: var(--text-primary);
}

.sugestoes-grid { display: flex; flex-wrap: wrap; gap: 24px; }

.not-found-container { max-width: var(--container); width: 100%; margin: 0 auto; padding: var(--padding-xl) var(--padding-md); color: var(--text-primary); }

.not-found-header {
  text-align: center; background-color: var(--bg-section); border: 1px solid var(--color-border);
  border-radius: var(--radius-lg); padding: var(--padding-xl) var(--padding-md);
  margin-bottom: var(--padding-lg); transition: padding var(--ease), margin-bottom var(--ease);
}

.error-code {
  display: inline-flex; align-items: center; gap: 6px; font-family: var(--font-heading);
  font-size: var(--text-xs); font-weight: 700; letter-spacing: 0.06em; text-transform: uppercase;
  padding: 6px 14px; border-radius: var(--radius-pill); background-color: var(--bg-soft);
  color: var(--text-accent); border: 1px solid var(--color-border-strong); margin-bottom: 16px;
}

.not-found-header h1 { font-weight: 700; line-height: 1.2; margin-bottom: 12px; transition: font-size var(--ease), margin-bottom var(--ease); }

.not-found-header p {
  max-width: 560px; max-height: 120px; margin: 0 auto 28px; font-size: var(--text-md);
  line-height: 1.6; overflow: hidden; opacity: 1; transition: max-height var(--ease), opacity var(--transition), margin var(--ease);
}

.not-found-header code {
  font-family: monospace; font-size: var(--text-sm); padding: 3px 8px; border-radius: var(--radius-sm);
  background-color: var(--bg-card); color: var(--text-accent); border: 1px solid var(--color-border);
}

.not-found-actions { display: flex; gap: 12px; justify-content: center; flex-wrap: wrap; }

.not-found-search { max-width: 540px; margin: 0 auto var(--padding-xl); text-align: center; transition: margin-bottom var(--ease); }

.not-found-search label { display: block; font-size: var(--text-sm); font-weight: 500; color: var(--text-secondary); margin-bottom: 10px; }

.search-input-wrapper { position: relative; display: flex; align-items: center; }

.search-input-wrapper i.fa-magnifying-glass { position: absolute; left: 18px; color: var(--text-secondary); font-size: var(--text-sm); pointer-events: none; }

.search-input-wrapper input {
  width: 100%; padding: 14px 44px; border-radius: var(--radius-pill); border: 1px solid var(--color-border-strong);
  background-color: var(--bg-input); color: var(--text-primary); font-size: var(--text-sm); outline: none; transition: var(--ease);
}

.search-input-wrapper input:focus { background-color: var(--bg-card); border-color: var(--color-primary); box-shadow: 0 0 0 4px var(--color-primary-soft); }

.search-input-wrapper .clear-btn {
  position: absolute; right: 14px; width: 26px; height: 26px; border-radius: var(--radius-pill);
  border: none; background-color: var(--color-border); color: var(--text-primary); font-size: var(--text-xs); cursor: pointer;
}

.search-input-wrapper .clear-btn:hover { background-color: var(--bg-soft); color: var(--text-accent); }

.not-found-sugestoes { border-top: 1px solid var(--color-border); padding-top: var(--padding-lg); }

.not-found-sugestoes h3 { font-size: var(--text-lg); font-weight: 700; color: var(--text-primary); margin-bottom: 20px; }

.sem-resultados { text-align: center; padding: var(--padding-lg) var(--padding-md); background-color: var(--bg-section); border: 1px dashed var(--color-border-strong); border-radius: var(--radius-md); }

.not-found-header.is-searching { padding: 20px var(--padding-md); margin-bottom: 20px; }

.not-found-header.is-searching .error-code { margin-bottom: 8px; padding: 4px 10px; }

.not-found-header.is-searching h1 { font-size: var(--text-xl); }

.not-found-header.is-searching p { max-height: 0; opacity: 0; margin-bottom: 0; }

.not-found-header.is-searching :is(.btn-primario, .btn-secundario) { padding: 8px 18px; font-size: var(--text-xs); }

.not-found-container.is-searching .not-found-search { margin-bottom: 24px; }

@media (max-width: 1280px) {

  .not-found-container {
      padding-inline: 24px;
    }

}

@media (max-width: 768px) {

  .not-found-container {
      padding-inline: 16px;
    }

}
```

### `src/pages/NotFound/NotFound.jsx`

```jsx
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import projetos from '../../data/projetos.json';
import ProjetoCard from '../../components/ui/ProjetoCard/ProjetoCard.jsx';
import FooterPage from '../../components/ui/Footer/Footer.jsx';
import './NotFound.css';

function ProjetoNaoEncontrado({ slugBuscado }) {
    const [termo, setTermo] = useState('');
    const navigate = useNavigate();

    const buscando = termo.trim().length > 0;

    const sugestoes = projetos
        .filter((item) => {
            if (!buscando) return item.destaque === true;
            const busca = termo.toLowerCase();
            return (
                item.titulo?.toLowerCase().includes(busca) ||
                item.categoria?.toLowerCase().includes(busca) ||
                item.tecnologias?.some((tech) => tech.toLowerCase().includes(busca))
            );
        })
        .slice(0, 3);

    return (
        <>
            <section className={`not-found-container ${buscando ? 'is-searching' : ''}`}>
                <div className={`not-found-header ${buscando ? 'is-searching' : ''}`}>
                    <span className="error-code">404 // ROTA_INVÁLIDA</span>
                    <h1>Projeto não encontrado</h1>
                    <p>
                        Não encontramos nenhum registro para{' '}
                        <code>/projetos/{slugBuscado}</code>. Ele pode ter sido movido,
                        renomeado ou o endereço foi digitado incorretamente.
                    </p>

                    <div className="not-found-actions">
                        <button onClick={() => navigate(-1)} className="btn-secundario">
                            <i className="fa-solid fa-arrow-left"></i> Voltar à página anterior
                        </button>
                        <Link to="/projetos" className="btn-primario">
                            Ver todos os projetos <i className="fa-solid fa-arrow-right"></i>
                        </Link>
                    </div>
                </div>

                <div className="not-found-search">
                    <label htmlFor="busca-rapida">Ou pesquise diretamente por nome ou tecnologia:</label>
                    <div className="search-input-wrapper">
                        <i className="fa-solid fa-magnifying-glass"></i>
                        <input
                            id="busca-rapida"
                            type="text"
                            placeholder="Ex: React, FastAPI, Agendamento..."
                            value={termo}
                            onChange={(e) => setTermo(e.target.value)}
                        />
                        {termo && (
                            <button
                                type="button"
                                className="clear-btn"
                                onClick={() => setTermo('')}
                                aria-label="Limpar busca"
                            >
                                <i className="fa-solid fa-xmark"></i>
                            </button>
                        )}
                    </div>
                </div>

                <div className="not-found-sugestoes">
                    <h3>
                        {termo.trim()
                            ? `Resultados para "${termo}" (${sugestoes.length})`
                            : 'Projetos em destaque'}
                    </h3>

                    {sugestoes.length > 0 ? (
                        <div className="sugestoes-grid">
                            {sugestoes.map((proj) => (
                                <ProjetoCard
                                    key={proj.id || proj.slug}
                                    titulo={proj.titulo}
                                    subtitulo={proj.subtitulo}
                                    imagem={proj.imagem}
                                    tecnologias={proj.tecnologias}
                                    slug={proj.slug}
                                    categoria={proj.categoria}
                                />
                            ))}
                        </div>
                    ) : (
                        <p className="sem-resultados">
                            Nenhum projeto corresponde a essa busca. Tente outra tecnologia.
                        </p>
                    )}
                </div>
            </section>
            <FooterPage />
        </>
    );
}

export default ProjetoNaoEncontrado;
```

### `src/pages/Projetos/Projetos.css`

```css
/* ================= PROJETOS ================= */

.container-projeto-principal, .content-projetos {
  width: 100%; position: relative;
}

.projeto-principal {
  background-color: var(--bg-card);
}

.graphics {
  display: grid; grid-template-columns: repeat(2, 1fr); border: 1px solid var(--btn-secondary-border);
  border-radius: var(--radius-md); overflow: hidden; max-width: 440px;
}

.graphic { background-color: var(--bg-section); padding: 20px 40px; display: flex; flex-direction: column; gap: 6px; }

.graphic p { font-size: var(--text-xs); }

.graphic h5 { font-size: var(--text-md); color: var(--text-primary); font-weight: 600; }

#graphic1, #graphic3 { border-right: 1px solid var(--btn-secondary-border); }

#graphic1, #graphic2 { border-bottom: 1px solid var(--btn-secondary-border); }

.container-projeto-principal { display: flex; flex-direction: column; gap: 20px; }

.projeto-principal {
  display: grid; grid-template-columns: 1fr 1fr; border: 1px solid var(--color-border);
  border-radius: var(--radius-md); overflow: hidden; margin-bottom: 2rem;
}

.principal-imagem { position: relative; }

.principal-info { padding: 2rem; display: flex; flex-direction: column; justify-content: space-between; }

.principal-footer { display: flex; justify-content: space-between; align-items: center; margin-top: 1.5rem; }

.status-projeto { display: flex; align-items: center; gap: 5px; font-size: var(--text-sm); color: var(--text-secondary); font-weight: 600; }

.status-projeto #circle { font-size: 1.25rem; color: var(--text-accent); }

.principal-footer a { text-decoration: none; color: var(--text-accent); font-weight: 600; display: flex; align-items: center; gap: 10px; }

.content-projetos { display: flex; flex-wrap: wrap; gap: 24px; }

#footer-projetos { width: 100%; height: 50px; display: flex; align-items: center; border-top: 1px solid var(--btn-secondary-border); gap: 10px; }

@media (max-width: 1024px) {

  .projeto-principal {
      grid-template-columns: 1fr;
    }

  .principal-imagem {
      max-height: 340px;
    }

}

@media (max-width: 768px) {

  .graphics {
      grid-template-columns: 1fr;
    }

  .principal-info {
      padding: 18px;
    }

  .principal-footer {
      flex-direction: column;
      align-items: flex-start;
      gap: 12px;
    }

}
```

### `src/pages/Projetos/Projetos.jsx`

```jsx
import SectionHeader from '../../components/ui/SectionHeader/SectionHeader.jsx';
import Section from '../../components/layout/Section.jsx';
import projetos from '../../data/projetos.json';
import ProjetoCard from '../../components/ui/ProjetoCard/ProjetoCard.jsx';
import CardContato from '../../components/ui/CardContato/CardContato.jsx';
import Breadcrumb from '../../components/ui/Breadcrumb/Breadcrumb.jsx';
import { useState } from 'react';
import FooterPage from '../../components/ui/Footer/Footer.jsx';
import './Projetos.css';

function Projetos() {
    const categoriaProjetos = ['Todas', ...new Set(projetos.map((p) => p.categoria))];
    const [categoriaProjetoAtiva, setCategoriaProjetoAtiva] = useState('Todas');
    const [busca, setBusca] = useState('');

    const projetosFiltrados = projetos.filter((project) => {
        const bateCategoria =
            categoriaProjetoAtiva === 'Todas' || project.categoria === categoriaProjetoAtiva;

        const termo = busca.toLowerCase().trim();
        const bateBusca =
            !termo ||
            project.titulo.toLowerCase().includes(termo) ||
            project.subtitulo.toLowerCase().includes(termo) ||
            project.tecnologias.some((tech) => tech.toLowerCase().includes(termo));

        return bateCategoria && bateBusca;
    });

    const mostrarPrincipal = categoriaProjetoAtiva === 'Todas' && busca.trim() === '';

    const projetoPrincipal = mostrarPrincipal ? projetosFiltrados.find((p) => p.principal === true) : null;

    const projetosGrade = mostrarPrincipal ? projetosFiltrados.filter((p) => p.id != projetoPrincipal.id) : projetosFiltrados;
    return (
        <>
            <Section id="projetos">
                <div className="container-projetos">
                    <div className="title-projetos">
                        <div className="left">
                            <Breadcrumb
                                items={[
                                    { label: 'Ínicio', path: '/home' },
                                    { label: 'Projetos' }
                                ]}
                            ></Breadcrumb>
                            <SectionHeader
                                subtitle='PROJETOS'
                                title='Projetos em Destaque'
                                description='Aplicativos, sites e sistemas que desenhei e desenvolvi, do primeiro wireframe até o produto no ar.'
                            />
                        </div>

                        <div className="right">
                            <div className="graphics">
                                <div id='graphic1' className='graphic'>
                                    <p>PROJETOS</p>
                                    <h5>{projetos.length}</h5>
                                </div>
                                <div id='graphic2' className='graphic'>
                                    <p>EM PRODUÇÃO</p>
                                    <h5>{projetos.filter((project) => project.status === 'Em produção').length}</h5>
                                </div>
                                <div id='graphic3' className='graphic'>
                                    <p>DESDE</p>
                                    <h5>2026</h5>
                                </div>
                                <div id='graphic4' className='graphic'>
                                    <p>ATUAÇÃO</p>
                                    <h5>UI/UX & Desenvolvimento Web</h5>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="search">
                        <div className="span-categorias">
                            {categoriaProjetos.map((categoria) => (
                                <span
                                    key={categoria}
                                    className={`filtro ${categoriaProjetoAtiva === categoria ? 'active-filter' : ''}`}
                                    onClick={() => setCategoriaProjetoAtiva(categoriaProjetoAtiva === categoria ? 'Todas' : categoria)}
                                >
                                    <p>{categoria}</p>
                                    <p className={`quantidade ${categoriaProjetoAtiva === categoria ? 'active-quantidade' : ''}`}>
                                        {categoria === 'Todas'
                                            ? projetos.length
                                            : projetos.filter((project) => project.categoria === categoria).length}
                                    </p>
                                </span>
                            ))}
                        </div>
                        <div className="search-bar">
                            <input
                                type="text"
                                className="search-input"
                                placeholder="Pesquisar projetos..."
                                value={busca}
                                onChange={(e) => setBusca(e.target.value)}
                            />
                            <button type="submit" className="search-button">
                                <i className="fa-solid fa-magnifying-glass"></i>
                            </button>
                        </div>
                    </div>
                    <div className="container-projeto-principal">
                        <p className="total-projetos">{projetosFiltrados.length} Projetos</p>
                        {projetoPrincipal && (
                            <div className="projeto-principal">
                                <div className="principal-imagem">
                                    <span className="badge-categoria">{projetoPrincipal.categoria}</span>
                                    <img src={projetoPrincipal.imagem} alt={projetoPrincipal.titulo} />
                                </div>

                                <div className="principal-info">
                                    <div>
                                        <h2>{projetoPrincipal.titulo}</h2>
                                        <p>{projetoPrincipal.subtitulo}</p>

                                        <div className="tech-projects">
                                            {projetoPrincipal.tecnologias.slice(0, 4).map((tech) => (
                                                <span key={tech} className="project-tech">{tech}</span>
                                            ))}
                                        </div>
                                    </div>

                                    <div className="principal-footer">
                                        <span className="status-projeto"><p id="circle">●</p>
                                            {projetoPrincipal.status}</span>
                                        <a href={`https://mayckondev.vercel.app/${projetoPrincipal.slug}`}>
                                            Ver projeto →
                                        </a>
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>
                    <div className="content-projetos">

                        {projetosGrade.map((projeto) => (
                            <ProjetoCard
                                key={projeto.id}
                                titulo={projeto.titulo}
                                subtitulo={projeto.subtitulo}
                                imagem={projeto.imagem}
                                tecnologias={projeto.tecnologias}
                                status={projeto.status}
                                slug={projeto.slug}
                                categoria={projeto.categoria}
                            />
                        ))}
                    </div>
                    <CardContato />
                </div>
            </Section>
            <FooterPage />
        </>

    )
}

export default Projetos
```

### `src/pages/ProjetosDetalhes/ProjetosDetalhes.css`

```css
/* ================= PROJETOSDETALHES ================= */

.check-icon {
  display: flex; align-items: center; justify-content: center;
}

.sidebar-card, .pagination-link {
  border: 1px solid var(--btn-secondary-border); border-radius: var(--radius-md);
}

.sidebar-card {
  background-color: var(--bg-card);
}

.links-button a, .pagination-link {
  transition: var(--ease);
}

.pagination-link:hover { transform: var(--lift); }

#badgeCategoriaProjetos { position: relative; }

#projetosDetalhes { padding: var(--padding-lg) var(--padding-md) var(--padding-xl); color: var(--text-primary); }

.title-projetos-detalhes { position: relative; display: flex; flex-direction: column; align-items: flex-start; gap: 20px; }

.links-grid, .informations { display: flex; flex-direction: column; gap: 28px; }

.links-button { display: flex; flex-wrap: wrap; gap: 12px; }

.links-button a {
  display: inline-flex; align-items: center; gap: 10px; padding: 12px 22px;
  border-radius: var(--radius-pill); font-family: var(--font-heading); font-size: var(--text-sm);
  font-weight: 600; text-decoration: none;
}

.graphics-projeto {
  display: grid; grid-template-columns: repeat(4, 1fr); background-color: var(--bg-section);
  border: 1px solid var(--color-border); border-radius: var(--radius-md); overflow: hidden;
}

.graphic-projeto { padding: 18px 22px; border-right: 1px solid var(--color-border); }

.graphic-projeto:last-child { border-right: none; }

.graphic-card p { font-size: var(--text-xs); font-weight: 600; letter-spacing: 0.05em; margin-bottom: 4px; }

.graphic-card h5 { font-size: var(--text-md); font-weight: 700; color: var(--text-primary); }

.card-image-project {
  width: 100%; background-color: var(--bg-section); border: 1px solid var(--color-border);
  border-radius: var(--radius-lg); padding: var(--padding-sm);
}

.imagem-card { width: 100%; border-radius: var(--radius-md); overflow: hidden; max-height: 480px; }

.image-capa, .tela-card img { width: 100%; object-fit: cover; display: block; }

.image-capa { height: 100%; }

.tela-card img { height: 180px; }

.content-projetos-detalhes { display: grid; grid-template-columns: 2fr 310px; gap: 36px; align-items: start; margin-top: 20px; }

.study-block { display: flex; flex-direction: column; gap: 20px; padding-bottom: 32px; border-bottom: 1px solid var(--color-border); }

.study-block:last-child { border-bottom: none; padding-bottom: 0; }

.title-informations h3 { font-size: var(--text-xl); font-weight: 700; color: var(--text-primary); margin: 4px 0 10px; }

.title-informations p:not(#subtitle) { font-size: var(--text-md); line-height: 1.65; }

.pontos-dor, .entregas-grid, .processo-grid, .telas-grid, .resultados-grid { display: grid; gap: 14px; }

.pontos-dor { grid-template-columns: repeat(auto-fit, minmax(210px, 1fr)); }

.entregas-grid { list-style: none; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); }

.processo-grid { grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)); }

.telas-grid { grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); }

.resultados-grid { grid-template-columns: repeat(auto-fit, minmax(160px, 1fr)); }

.ponto-dor, .processo-card, .resultado-card {
  padding: 16px; background-color: var(--bg-section); border: 1px solid var(--color-border); border-radius: var(--radius-md);
}

.ponto-dor { display: flex; align-items: flex-start; gap: 10px; }

.ponto-dor i, .processo-step { color: var(--text-accent); font-size: var(--text-sm); }

.ponto-dor h5, .processo-card h5 { font-size: var(--text-sm); font-weight: 600; color: var(--text-primary); }

.entrega-item {
  display: flex; align-items: center; gap: 10px; padding: 12px 16px;
  background-color: var(--bg-card); border: 1px solid var(--color-border);
  border-radius: var(--radius-sm); font-size: var(--text-sm); font-weight: 500; color: var(--text-primary);
}

.check-icon {
  width: 22px; height: 22px; border-radius: var(--radius-pill);
  background-color: var(--bg-soft); color: var(--text-accent); font-size: var(--text-xs); flex-shrink: 0;
}

.tela-card { background-color: var(--bg-section); border: 1px solid var(--color-border); border-radius: var(--radius-md); overflow: hidden; }

.tela-card figcaption { padding: 10px 14px; font-size: var(--text-xs); color: var(--text-secondary); }

.resultado-card { text-align: center; }

.resultado-card h4 { font-size: var(--text-title-sm); font-weight: 700; color: var(--text-accent); }

.projeto-depoimento {
  padding: 20px 24px; background-color: var(--bg-soft);
  border-left: 4px solid var(--color-primary); border-radius: var(--radius-md);
}

.projeto-depoimento p { font-size: var(--text-md); font-style: italic; color: var(--text-primary); margin-bottom: 8px; }

.sidebar-detalhes { display: flex; flex-direction: column; gap: 20px; position: sticky; top: 90px; }

.sidebar-card { padding: 20px; box-shadow: var(--shadow-xs); width: 100%; }

.sidebar-card h4 { font-size: var(--text-md); font-weight: 700; color: var(--text-primary); margin-bottom: 14px; }

.sidebar-techs { display: flex; flex-wrap: wrap; gap: 8px; }

.sidebar-links, .sidebar-info-list { list-style: none; display: flex; flex-direction: column; gap: 10px; }

.sidebar-links a {
  display: flex; align-items: center; justify-content: space-between; padding: 10px 12px;
  border-radius: var(--radius-sm); background-color: var(--bg-section); color: var(--text-primary);
  text-decoration: none; font-size: var(--text-sm); font-weight: 500; transition: var(--transition);
}

.sidebar-links a:hover { background-color: var(--bg-soft); color: var(--text-accent); }

.sidebar-links a span, .status-badge { display: inline-flex; align-items: center; gap: 8px; }

.sidebar-info-list > div {
  display: flex; justify-content: space-between; align-items: center; gap: 20px;
  padding-bottom: 10px; border-bottom: 1px solid var(--color-border); font-size: var(--text-xs);
}

.sidebar-info-list > div:last-child { border-bottom: none; padding-bottom: 0; }

.sidebar-info-list dd { font-weight: 600; color: var(--text-primary); font-size: var(--text-xs); }

.sidebar-info-list dt { font-size: var(--text-xs); }

.status-dot { width: 8px; height: 8px; border-radius: var(--radius-pill); background-color: var(--color-primary); }

.outros-projetos-section, .projeto-pagination { padding-top: 24px; border-top: 1px solid var(--color-border); }

.outros-projetos-header, .projeto-pagination { display: flex; justify-content: space-between; align-items: center; gap: 16px; }

.outros-projetos-header { margin-bottom: 20px; }

.outros-projetos-grid { display: flex; gap: 24px; }

.pagination-link {
  display: inline-flex; align-items: center; gap: 14px; padding: 14px 20px;
  background-color: var(--bg-section); text-decoration: none; color: var(--text-primary);
}

.pagination-link:hover { border-color: var(--color-primary); background-color: var(--bg-soft); }

.pagination-link span { display: block; font-size: var(--text-xs); color: var(--text-secondary); }

.pagination-link strong { font-family: var(--font-heading); font-size: var(--text-sm); }

.pagination-link.next { text-align: right; margin-left: auto; }

@media (max-width: 1024px) {

  .content-projetos-detalhes {
      grid-template-columns: 1fr;
    }

  .sidebar-detalhes {
      position: static;
      display: grid;
      grid-template-columns: repeat(2, 1fr);
      gap: 16px;
    }

  .graphics-projeto {
      grid-template-columns: repeat(2, 1fr);
    }

}

@media (max-width: 768px) {

  .graphics-projeto {
      grid-template-columns: 1fr;
    }

  .graphic-projeto:last-child {
      border-bottom: none;
    }

  .pagination-link.next {
      margin-left: 0;
    }

}
```

### `src/pages/ProjetosDetalhes/ProjetosDetalhes.jsx`

```jsx
import Breadcrumb from "../../components/ui/Breadcrumb/Breadcrumb.jsx";
import CardContato from "../../components/ui/CardContato/CardContato.jsx";
import Section from "../../components/layout/Section.jsx";
import SectionHeader from "../../components/ui/SectionHeader/SectionHeader.jsx";
import ProjetoCard from "../../components/ui/ProjetoCard/ProjetoCard.jsx";
import projetos from '../../data/projetos.json';
import { useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import ProjetoNaoEncontrado from '../NotFound/NotFound.jsx';
import './ProjetosDetalhes.css';

function ProjetosDetalhes() {
    const { slug } = useParams();

    useEffect(() => {
        window.scrollTo(0, 0);
    }, [slug]);

    const currentIndex = projetos.findIndex((item) => item.slug === slug);
    const projeto = currentIndex !== -1 ? projetos[currentIndex] : null;

    if (!projeto) {
        return <ProjetoNaoEncontrado slugBuscado={slug} />;
    }

    const projetoAnterior = currentIndex > 0 ? projetos[currentIndex - 1] : null;
    const proximoProjeto = currentIndex < projetos.length - 1 ? projetos[currentIndex + 1] : null;

    const outrosProjetos = projetos
        .filter((item) => item.slug !== slug)
        .slice(0, 3);

    const pontosDor = Array.isArray(projeto.problema?.pontosDor)
        ? projeto.problema.pontosDor
        : projeto.problema?.pontosDor
            ? [projeto.problema.pontosDor]
            : [];

    const entregas = Array.isArray(projeto.solucao?.entregas)
        ? projeto.solucao.entregas
        : projeto.solucao?.entregas
            ? [projeto.solucao.entregas]
            : [];

    return (
        <Section id="projetosDetalhes">
            <div className="container-projetos">
                <div className="title-projetos-detalhes">
                    <Breadcrumb
                        items={[
                            { label: 'Início', path: '/home' },
                            { label: 'Projetos', path: '/projetos' },
                            { label: projeto.titulo }
                        ]}
                    />
                    {projeto.categoria && (
                        <span className="badge-categoria" id="badgeCategoriaProjetos">
                            {projeto.categoria}
                        </span>
                    )}
                    <SectionHeader
                        subtitle="DETALHES DO PROJETO"
                        title={projeto.titulo}
                        description={projeto.resumo || projeto.subtitulo}
                    />
                </div>

                <div className="links-button">
                    <a
                        href={projeto.links?.producao || projeto.producao || "#"}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="producao"
                    >
                        Ver em produção
                        <i className="fa-solid fa-arrow-right"></i>
                    </a>
                    <a
                        href={projeto.links?.github || projeto.github || "#"}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="github"
                    >
                        Código no GitHub
                        <i className="fa-brands fa-github"></i>
                    </a>
                    <a
                        href={projeto.links?.figma || projeto.figma || "#"}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="figma"
                    >
                        Protótipo no Figma
                        <i className="fa-brands fa-figma"></i>
                    </a>
                </div>

                <div className="graphics-projeto">
                    <div id="graphicProjeto1" className="graphic-projeto">
                        <div className="graphic-card">
                            <p>CLIENTE</p>
                            <h5>{projeto.cliente || 'Projeto Autoral'}</h5>
                        </div>
                    </div>
                    <div id="graphicProjeto2" className="graphic-projeto">
                        <div className="graphic-card">
                            <p>ANO</p>
                            <h5>{projeto.ano || '2026'}</h5>
                        </div>
                    </div>
                    <div id="graphicProjeto3" className="graphic-projeto">
                        <div className="graphic-card">
                            <p>DURAÇÃO</p>
                            <h5>{projeto.duracao || '—'}</h5>
                        </div>
                    </div>
                    <div id="graphicProjeto4" className="graphic-projeto">
                        <div className="graphic-card" id="right4">
                            <p>MEU PAPEL</p>
                            <h5>{projeto.papel || 'Full Stack'}</h5>
                        </div>
                    </div>
                </div>
            </div>

            <div className="card-image-project">
                <div className="imagem-card">
                    <img
                        src={projeto.imagem}
                        alt={projeto.titulo}
                        className="image-capa"
                    />
                </div>
            </div>

            <div className="content-projetos-detalhes">
                <div className="informations">
                    {projeto.problema && (
                        <div className="study-block">
                            <div className="content-informations-project">
                                <div className="title-informations">
                                    <p id="subtitle">01</p>
                                    <h3>O problema</h3>
                                    <p>{projeto.problema.descricao}</p>
                                </div>
                            </div>

                            {pontosDor.length > 0 && (
                                <div className="pontos-dor">
                                    {pontosDor.map((ponto, index) => (
                                        <div key={index} className="ponto-dor">
                                            <i className="fa-solid fa-circle-exclamation"></i>
                                            <h5>{ponto}</h5>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    )}
                    {projeto.solucao && (
                        <div className="study-block">
                            <div className="title-informations">
                                <p id="subtitle">02</p>
                                <h3>A solução</h3>
                                <p>{projeto.solucao.descricao}</p>
                            </div>

                            {entregas.length > 0 && (
                                <div className="pontos-entrega">
                                    <ul className="entregas-grid">
                                        {entregas.map((entrega, index) => (
                                            <li key={index} className="entrega-item">
                                                <span className="check-icon">
                                                    <i className="fa-solid fa-check"></i>
                                                </span>
                                                <span>{entrega}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            )}
                        </div>
                    )}

                    {projeto.processo?.length > 0 && (
                        <div className="study-block">
                            <div className="title-informations">
                                <p id="subtitle">03</p>
                                <h3>Processo de desenvolvimento</h3>
                                {projeto.processoDescricao && (
                                    <p>{projeto.processoDescricao}</p>
                                )}
                            </div>

                            <div className="processo-grid">
                                {projeto.processo.map((etapa, index) => (
                                    <div key={index} className="processo-card">
                                        <span className="processo-step">0{index + 1}</span>
                                        <h5>{etapa.titulo || etapa}</h5>
                                        {etapa.descricao && <p>{etapa.descricao}</p>}
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {projeto.telas?.length > 0 && (
                        <div className="study-block">
                            <div className="title-informations">
                                <p id="subtitle">04</p>
                                <h3>Telas e interfaces</h3>
                                {projeto.telasDescricao && (
                                    <p>{projeto.telasDescricao}</p>
                                )}
                            </div>

                            <div className="telas-grid">
                                {projeto.telas.map((tela, index) => (
                                    <figure key={index} className="tela-card">
                                        <img
                                            src={tela.imagem || tela}
                                            alt={tela.legenda || `Tela ${index + 1}`}
                                        />
                                        {tela.legenda && (
                                            <figcaption>{tela.legenda}</figcaption>
                                        )}
                                    </figure>
                                ))}
                            </div>

                            {projeto.links?.figma && (
                                <a
                                    href={projeto.links.figma}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="link-figma-full"
                                >
                                    Abrir protótipo completo no Figma
                                    <i className="fa-solid fa-arrow-right"></i>
                                </a>
                            )}
                        </div>
                    )}

                    {projeto.resultados?.length > 0 && (
                        <div className="study-block">
                            <div className="title-informations">
                                <p id="subtitle">05</p>
                                <h3>Resultados</h3>
                            </div>

                            <div className="resultados-grid">
                                {projeto.resultados.map((res, index) => (
                                    <div key={index} className="resultado-card">
                                        <h4>{res.valor}</h4>
                                        <p>{res.label}</p>
                                    </div>
                                ))}
                            </div>

                            {projeto.depoimento && (
                                <blockquote className="projeto-depoimento">
                                    <p>"{projeto.depoimento.texto}"</p>
                                    <footer>
                                        <strong>{projeto.depoimento.autor}</strong>
                                        {projeto.depoimento.cargo && (
                                            <span> — {projeto.depoimento.cargo}</span>
                                        )}
                                    </footer>
                                </blockquote>
                            )}
                        </div>
                    )}
                </div>

                <aside className="sidebar-detalhes">
                    {projeto.tecnologias?.length > 0 && (
                        <div className="sidebar-card">
                            <h4>Tecnologias usadas</h4>
                            <div className="sidebar-techs">
                                {projeto.tecnologias.map((tech) => (
                                    <span key={tech} className="project-tech">
                                        {tech}
                                    </span>
                                ))}
                            </div>
                        </div>
                    )}

                    {(projeto.links?.producao || projeto.links?.github || projeto.links?.figma) && (
                        <div className="sidebar-card">
                            <h4>Links do projeto</h4>
                            <ul className="sidebar-links">
                                {projeto.links?.producao && (
                                    <li>
                                        <a href={projeto.links.producao} target="_blank" rel="noopener noreferrer">
                                            <span><i className="fa-solid fa-globe"></i> Site em produção</span>
                                            <i className="fa-solid fa-arrow-up-right-from-square"></i>
                                        </a>
                                    </li>
                                )}
                                {projeto.links?.github && (
                                    <li>
                                        <a href={projeto.links.github} target="_blank" rel="noopener noreferrer">
                                            <span><i className="fa-brands fa-github"></i> Repositório</span>
                                            <i className="fa-solid fa-arrow-up-right-from-square"></i>
                                        </a>
                                    </li>
                                )}
                                {projeto.links?.figma && (
                                    <li>
                                        <a href={projeto.links.figma} target="_blank" rel="noopener noreferrer">
                                            <span><i className="fa-brands fa-figma"></i> Protótipo Figma</span>
                                            <i className="fa-solid fa-arrow-up-right-from-square"></i>
                                        </a>
                                    </li>
                                )}
                            </ul>
                        </div>
                    )}

                    <div className="sidebar-card">
                        <h4>Informações</h4>
                        <dl className="sidebar-info-list">
                            <div>
                                <dt>Status</dt>
                                <dd className="status-badge">
                                    <span className="status-dot"></span>
                                    {projeto.status || 'Em produção'}
                                </dd>
                            </div>
                            {projeto.plataforma && (
                                <div>
                                    <dt>Plataforma</dt>
                                    <dd>{projeto.plataforma}</dd>
                                </div>
                            )}
                            {projeto.equipe && (
                                <div>
                                    <dt>Equipe</dt>
                                    <dd>{projeto.equipe}</dd>
                                </div>
                            )}
                            {projeto.metodologia && (
                                <div>
                                    <dt>Metodologia</dt>
                                    <dd>{projeto.metodologia}</dd>
                                </div>
                            )}
                        </dl>
                    </div>
                </aside>
            </div>

            <CardContato />

            {outrosProjetos.length > 0 && (
                <div className="outros-projetos-section">
                    <div className="outros-projetos-header">
                        <h3>Outros projetos</h3>
                        <Link to="/projetos" className="ver-todos-link">
                            Ver todos <i className="fa-solid fa-arrow-right"></i>
                        </Link>
                    </div>

                    <div className="outros-projetos-grid">
                        {outrosProjetos.map((item) => (
                            <ProjetoCard
                                key={item.id || item.slug}
                                titulo={item.titulo}
                                subtitulo={item.subtitulo}
                                imagem={item.imagem}
                                tecnologias={item.tecnologias}
                                slug={item.slug}
                                categoria={item.categoria}
                            />
                        ))}
                    </div>
                </div>
            )}

            <nav className="projeto-pagination" aria-label="Navegação entre projetos">
                {projetoAnterior ? (
                    <Link to={`/projetos/${projetoAnterior.slug}`} className="pagination-link prev">
                        <i className="fa-solid fa-arrow-left"></i>
                        <div>
                            <span>Projeto anterior</span>
                            <strong>{projetoAnterior.titulo}</strong>
                        </div>
                    </Link>
                ) : (
                    <div />
                )}

                {proximoProjeto && (
                    <Link to={`/projetos/${proximoProjeto.slug}`} className="pagination-link next">
                        <div>
                            <span>Próximo projeto</span>
                            <strong>{proximoProjeto.titulo}</strong>
                        </div>
                        <i className="fa-solid fa-arrow-right"></i>
                    </Link>
                )}
            </nav>
        </Section >
    );
}

export default ProjetosDetalhes;
```

## Entrada da aplicação

### `src/App.jsx`

```jsx
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import NavBar from './components/layout/Navbar/Navbar.jsx';
import SobreMim from './components/sections/SobreMim/SobreMim.jsx';
import Services from './components/sections/Services/Services.jsx';
import Tecnologias from './components/sections/Tecnologias/Tecnologias.jsx';
import Destaques from './components/sections/Destaques/Destaques.jsx';
import Hero from './pages/Hero/Hero.jsx';
import Projetos from './pages/Projetos/Projetos.jsx';
import FeedBack from './components/sections/Feedback/Feedback.jsx';
import ProjetosDetalhes from './pages/ProjetosDetalhes/ProjetosDetalhes.jsx';
import '@fortawesome/fontawesome-free/css/all.min.css';
import ScrollToHash from './components/layout/ScrollToHash.jsx';
import FooterPage from './components/ui/Footer/Footer.jsx';
import FeedbackPage from './pages/FeedBacks/FeedBacks.jsx';
import { useScrollEffects } from './hooks/useScrollEffects.js';

function App() {
  const { pathname } = useLocation();
  useScrollEffects(pathname);

  return (
    <>
      <ScrollToHash />
      <NavBar />
      <main id="page">
        <Routes>
          <Route path="/" element={<Navigate to="/home" replace />} />

          <Route
            path="/home"
            element={
              <>
                <Hero />
                <Services />
                <Tecnologias />
                <SobreMim />
                <Destaques />
                <FeedBack />
                <FooterPage />
              </>
            }
          />
          <Route path="/sobre" element={<SobreMim />} />
          <Route path="/tecnologias" element={<Tecnologias />} />
          <Route path="/destaques" element={<Destaques />} />
          <Route path="/projetos" element={<Projetos />} />
          <Route path="/contato" element={<FeedBack />} />
          <Route path="/servicos" element={<Services />} />
          <Route path="/projetos/:slug" element={<ProjetosDetalhes />} />
          <Route path="/feedbacks" element={<FeedbackPage />} />
        </Routes>
      </main>
    </>
  );
}

export default App;
```

### `src/main.jsx`

```jsx
import { StrictMode } from 'react'
import { BrowserRouter } from 'react-router-dom'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
)
```

