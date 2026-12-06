# Portfólio 3.0 — Mayckon Duarte

Portfólio pessoal de desenvolvedor Full-Stack, construído com React + Vite. O projeto usa Component Folder Colocation: cada componente/página com estilo próprio vive em uma pasta com o mesmo nome e leva junto seu arquivo `.jsx` e seu `.css`.

## Stack

- **React 19** + **Vite 8**
- **React Router 7**
- **GSAP 3 + ScrollTrigger** (`@gsap/react`)
- **Supabase** (feedbacks/avaliações)
- **MUI** (apenas componentes pontuais de avaliação)
- **Font Awesome**
- **Nginx** no container de produção
- **Vercel** para deploy estático

## Requisitos

- Node.js **22+**
- npm **10+**
- Docker + Docker Compose (opcional)

## Variáveis de ambiente

Crie um arquivo `.env` na raiz de `front/` a partir do exemplo:

```bash
cp .env.example .env
```

```env
VITE_SUPABASE_URL=https://seu-projeto.supabase.co
VITE_SUPABASE_ANON_KEY=sua-chave-anon-publica
```

> As variáveis são lidas em tempo de build pelo Vite. Sem elas, o cliente Supabase não é inicializado corretamente.

## Desenvolvimento

```bash
npm install
npm run dev
```

Aplicação disponível em `http://localhost:5173`.

## Scripts

| Script | Descrição |
| --- | --- |
| `npm run dev` | Servidor de desenvolvimento com HMR |
| `npm run build` | Build de produção em `dist/` |
| `npm run preview` | Pré-visualiza o build localmente |
| `npm run lint` | Executa o ESLint |

## Estrutura

```text
front/
├── public/
│   ├── Curriculo-Mayckon-Duarte.pdf
│   └── ...imagens dos projetos
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Navbar/
│   │   │   │   ├── Navbar.jsx
│   │   │   │   └── Navbar.css
│   │   │   ├── Section.jsx
│   │   │   ├── ScrollToHash.jsx
│   │   │   └── ScrollToTop.jsx
│   │   ├── sections/
│   │   │   ├── Destaques/
│   │   │   ├── Feedback/
│   │   │   ├── Services/
│   │   │   ├── SobreMim/
│   │   │   └── Tecnologias/
│   │   └── ui/
│   │       ├── Breadcrumb/
│   │       ├── CardContato/
│   │       ├── CardFeedback/
│   │       ├── Footer/
│   │       ├── ProjetoCard/
│   │       ├── QuoteCard/
│   │       ├── SectionHeader/
│   │       └── TelefoneCard/
│   ├── data/
│   ├── hooks/
│   │   ├── useFeedbacks.js
│   │   └── useScrollEffects.js
│   ├── pages/
│   │   ├── FeedBacks/
│   │   ├── Hero/
│   │   ├── NotFound/
│   │   ├── Projetos/
│   │   └── ProjetosDetalhes/
│   ├── services/
│   │   └── supabase.js
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── Dockerfile
├── docker-compose.yml
├── nginx.conf
├── vercel.json
└── vite.config.js
```

Cada pasta de componente/página segue o padrão:

```text
Nome/
├── Nome.jsx   # importa "./Nome.css"
└── Nome.css   # estilos daquele componente
```

Componentes puramente lógicos (`Section.jsx`, `ScrollToHash.jsx`, `ScrollToTop.jsx`) continuam como arquivos diretos em `components/layout/`.

## Rotas

| Rota | Conteúdo |
| --- | --- |
| `/` | Redireciona para `/home` |
| `/home` | Hero, Serviços, Tecnologias, Sobre, Destaques e Feedbacks |
| `/sobre` | Seção Sobre |
| `/servicos` | Seção Serviços |
| `/tecnologias` | Seção Tecnologias |
| `/destaques` | Projetos em destaque |
| `/projetos` | Listagem/filtro de projetos |
| `/projetos/:slug` | Estudo de caso do projeto |
| `/contato` | Seção de feedback/contato |
| `/feedbacks` | Avaliações, formulário e estatísticas |

## Docker

O `Dockerfile` usa build multi-stage: Node gera o `dist/` e o Nginx serve os arquivos estáticos com fallback para SPA.

Na pasta `front/`:

```bash
docker compose up --build
```

A aplicação fica em `http://localhost:8080`.

Para outra porta:

```bash
APP_PORT=3000 docker compose up --build
```

O Compose carrega automaticamente o `.env` da pasta do arquivo `docker-compose.yml` e repassa as variáveis do Supabase como build args.

Também é possível rodar a partir da raiz do repositório:

```bash
docker compose -f front/docker-compose.yml up --build
```

Para parar:

```bash
docker compose down
```

## Deploy na Vercel

1. Importe o repositório na Vercel.
2. Defina **Root Directory** como `front`.
3. Configure as variáveis `VITE_SUPABASE_URL` e `VITE_SUPABASE_ANON_KEY` em *Settings → Environment Variables*.
4. O `vercel.json` já define:
   - build com `npm run build`;
   - saída em `dist`;
   - rewrite de SPA para `/index.html` (necessário para rotas como `/projetos/:slug`);
   - cache longo para `/assets/*`.

## Scroll, reveal e parallax

Os efeitos ficam em `src/hooks/useScrollEffects.js` e usam GSAP + ScrollTrigger:

- **Reveal**: elementos entram com fade/deslocamento ao aparecer na viewport.
- **Parallax por variável CSS**: as camadas decorativas (`.image-contain`, `.image-sobre`, `.card-desenho`) recebem `--parallax-y`; o CSS aplica multiplicadores de profundidade.
- **Parallax direto**: títulos e gráficos recebem um deslocamento sutil.
- O hook recalcula o ScrollTrigger em troca de rota, carregamento de imagens/fontes e conteúdo assíncrono (feedbacks do Supabase).
- `prefers-reduced-motion: reduce` desativa os efeitos e mantém todo o conteúdo visível.

Se o parallax parecer não funcionar, verifique:

1. **Página curta**: rotas como `/sobre` e `/servicos` cabem em uma tela em desktop e não têm scroll, então não há parallax perceptível. Teste em `/home` ou `/feedbacks`.
2. **Movimento reduzido**: a opção de acessibilidade do sistema/navegador (`Reduced motion`) desativa os efeitos por projeto.
3. **Cache do dev server**: após alterações de CSS/hook, reinicie o `npm run dev` ou faça um hard refresh.
4. **Elemento observado**: o parallax decorativo existe apenas nas camadas citadas acima; ele não é aplicado a todos os elementos da página.

## Supabase

A tabela usada é `feedbacks`. O hook `useFeedbacks`:

- lê os feedbacks aprovados/ordenados por `created_at`;
- mantém cache em `localStorage`;
- escuta mudanças em tempo real;
- o formulário em `/feedbacks` insere novos registros com `aprovado`, `destaque` e `principal` como `false`.

## Licença

Projeto pessoal de Mayckon Duarte. As imagens, textos e identidade visual pertencem ao autor.
