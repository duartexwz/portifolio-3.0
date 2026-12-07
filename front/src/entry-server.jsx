import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router';
import App from './App.jsx';

/**
 * Renderiza a aplicação para HTML estático em tempo de build.
 * Usado por `scripts/prerender.mjs` para gerar uma versão pré-renderizada
 * de cada rota (melhor indexação e conteúdo visível sem JavaScript).
 */
export function render(url) {
  return renderToString(
    <StrictMode>
      <StaticRouter location={url}>
        <App />
      </StaticRouter>
    </StrictMode>,
  );
}
