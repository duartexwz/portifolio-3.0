import { Link } from 'react-router-dom';
import Section from '../../components/layout/Section.jsx';
import SectionHeader from '../../components/ui/SectionHeader/SectionHeader.jsx';
import FooterPage from '../../components/ui/Footer/Footer.jsx';
import '../Legal/LegalPage.css';

function PoliticaPrivacidade() {
  return (
    <>
      <Section id="politica-privacidade">
        <div className="legal-page">
          <div className="legal-header">
            <SectionHeader
              level="h1"
              subtitle="LEGAL"
              title="Política de Privacidade"
              description="Esta política explica como os dados são tratados neste portfólio, em conformidade com a Lei Geral de Proteção de Dados (LGPD — Lei nº 13.709/2018)."
            />
            <p className="legal-updated">Última atualização: 07 de dezembro de 2026.</p>
          </div>

          <div className="legal-card">
            <div className="legal-content">
              <section className="legal-section">
                <h2>1. Controlador dos dados</h2>
                <p>
                  O controlador responsável pelo tratamento dos dados pessoais coletados por meio deste site é{' '}
                  <strong>Mayckon Duarte</strong>, desenvolvedor Full-Stack, com atuação em Brasília/DF — Brasil.
                </p>
                <p>
                  Contato para assuntos de privacidade:{' '}
                  <a href="mailto:mayckonkennedy877@gmail.com">mayckonkennedy877@gmail.com</a>.
                </p>
              </section>

              <section className="legal-section">
                <h2>2. Quais dados podem ser coletados</h2>
                <p>Este site coleta apenas dados necessários para seu funcionamento, comunicação e melhoria da experiência. Os dados podem variar conforme a forma de interação:</p>

                <h3>2.1. Dados fornecidos por você</h3>
                <ul>
                  <li>
                    <strong>Formulário de feedback:</strong> nome/identificação informada, cargo/empresa, categoria do projeto, nome do projeto (opcional), avaliação e comentário. Esses dados são enviados para armazenamento no banco de dados do site (Supabase) e só são exibidos publicamente após aprovação manual.
                  </li>
                  <li>
                    <strong>Contato por WhatsApp:</strong> ao clicar em botões de contato, o site monta uma mensagem com as informações que você preencher (nome, tipo de projeto e resumo). O envio só acontece quando você confirma no WhatsApp. Essas informações são tratadas pelo WhatsApp/Meta conforme as políticas da plataforma, não sendo armazenadas pelo site.
                  </li>
                  <li>
                    <strong>Contato por e-mail ou redes sociais:</strong> quando você entra em contato por e-mail, GitHub, LinkedIn ou Instagram, os dados que você compartilhar serão usados apenas para responder à sua solicitação.
                  </li>
                </ul>

                <h3>2.2. Dados coletados automaticamente</h3>
                <ul>
                  <li>
                    <strong>Dados técnicos e de navegação:</strong> informações como endereço IP, tipo de navegador, dispositivo, páginas acessadas, data/hora e origem do acesso podem ser coletadas por ferramentas de infraestrutura e, quando você autorizar, por ferramentas de análise.
                  </li>
                  <li>
                    <strong>Cookies e armazenamento local:</strong> o site utiliza armazenamento local do navegador (localStorage) para funcionalidades essenciais e, com seu consentimento, cookies de análise.
                  </li>
                </ul>
              </section>

              <section className="legal-section">
                <h2>3. Cookies e armazenamento local</h2>
                <p>Utilizamos as seguintes categorias:</p>
                <ul>
                  <li>
                    <strong>Essenciais:</strong> necessários para o funcionamento do site. Exemplo: registro da sua escolha sobre cookies (<code>md_cookie_consent_v1</code>) e cache local de feedbacks públicos (<code>md_portfolio_feedbacks_v1</code>) para melhorar o desempenho.
                  </li>
                  <li>
                    <strong>Analíticos (opcionais):</strong> Google Analytics (GA4), utilizado para medir acessos e entender como o site é utilizado. Esses cookies/scripts só são carregados após o seu aceite no banner de privacidade.
                  </li>
                </ul>
                <div className="legal-note">
                  <p>
                    Você pode aceitar ou recusar os cookies analíticos a qualquer momento. Ao recusar, o Google Analytics não será carregado neste navegador.
                  </p>
                </div>
              </section>

              <section className="legal-section">
                <h2>4. Finalidades e bases legais</h2>
                <ul>
                  <li>
                    <strong>Responder contatos e solicitações:</strong> execução de procedimentos preliminares relacionados a contrato ou atendimento a solicitação do titular (art. 7º, V, LGPD).
                  </li>
                  <li>
                    <strong>Exibir avaliações de clientes:</strong> mediante envio voluntário pelo formulário e interesse legítimo na divulgação de depoimentos aprovados (art. 7º, IX, LGPD), sempre com moderação prévia.
                  </li>
                  <li>
                    <strong>Medir audiência e melhorar o site:</strong> consentimento do titular para cookies analíticos (art. 7º, I, LGPD).
                  </li>
                  <li>
                    <strong>Segurança e funcionamento técnico:</strong> interesse legítimo e cumprimento de obrigações legais, quando aplicável (art. 7º, II e IX, LGPD).
                  </li>
                </ul>
              </section>

              <section className="legal-section">
                <h2>5. Compartilhamento de dados</h2>
                <p>Não vendemos seus dados pessoais. O compartilhamento ocorre apenas com serviços necessários para operar o site:</p>
                <ul>
                  <li><strong>Vercel:</strong> hospedagem e entrega do site.</li>
                  <li><strong>Supabase:</strong> armazenamento de feedbacks enviados pelo formulário.</li>
                  <li><strong>Google Analytics:</strong> análise de acesso, somente quando houver consentimento.</li>
                  <li><strong>WhatsApp/Meta, GitHub, LinkedIn e Instagram:</strong> quando você opta por acessar esses serviços por links externos, o tratamento passa a seguir as políticas dessas plataformas.</li>
                </ul>
              </section>

              <section className="legal-section">
                <h2>6. Transferência internacional</h2>
                <p>
                  Alguns fornecedores (como Vercel, Supabase, Google e plataformas de redes sociais) podem processar dados em servidores localizados fora do Brasil. Nesses casos, o tratamento ocorre conforme os mecanismos contratuais e de segurança adotados por esses fornecedores.
                </p>
              </section>

              <section className="legal-section">
                <h2>7. Retenção e segurança</h2>
                <p>
                  Os dados são mantidos pelo tempo necessário para cumprir as finalidades descritas nesta política. Feedbacks enviados podem ser mantidos para fins de exibição pública no portfólio, enquanto aprovados, ou excluídos mediante solicitação.
                </p>
                <p>
                  Adotamos medidas técnicas razoáveis para proteger os dados, como uso de HTTPS, controle de acesso e fornecedores consolidados. Ainda assim, nenhum sistema é totalmente isento de riscos.
                </p>
              </section>

              <section className="legal-section">
                <h2>8. Seus direitos (LGPD)</h2>
                <p>Você pode solicitar, nos termos da LGPD:</p>
                <ul>
                  <li>confirmação da existência de tratamento e acesso aos dados;</li>
                  <li>correção de dados incompletos, inexatos ou desatualizados;</li>
                  <li>anonimização, bloqueio ou eliminação de dados desnecessários ou tratados em desconformidade;</li>
                  <li>eliminação de dados tratados com base no consentimento, quando aplicável;</li>
                  <li>informação sobre compartilhamento;</li>
                  <li>revogação do consentimento de cookies analíticos.</li>
                </ul>
                <p>
                  Para exercer seus direitos, envie um e-mail para{' '}
                  <a href="mailto:mayckonkennedy877@gmail.com">mayckonkennedy877@gmail.com</a> com o assunto
                  "Privacidade — LGPD".
                </p>
              </section>

              <section className="legal-section">
                <h2>9. Crianças e adolescentes</h2>
                <p>
                  Este site não é direcionado a crianças e não coleta intencionalmente dados pessoais de menores. Caso identifique o envio indevido de dados por menor, entre em contato para remoção.
                </p>
              </section>

              <section className="legal-section">
                <h2>10. Alterações desta política</h2>
                <p>
                  Esta política pode ser atualizada para refletir melhorias no site ou mudanças legais. A versão vigente será sempre publicada nesta página, com a data da última atualização.
                </p>
              </section>

              <div className="legal-actions">
                <Link to="/termos-de-uso" className="legal-link-btn legal-link-btn-primary">
                  Ver Termos de Uso
                </Link>
                <Link to="/" className="legal-link-btn legal-link-btn-secondary">
                  Voltar para a Home
                </Link>
              </div>
            </div>
          </div>
        </div>
      </Section>
      <FooterPage />
    </>
  );
}

export default PoliticaPrivacidade;
