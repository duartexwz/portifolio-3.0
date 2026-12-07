import { Link } from 'react-router-dom';
import Section from '../../components/layout/Section.jsx';
import SectionHeader from '../../components/ui/SectionHeader/SectionHeader.jsx';
import FooterPage from '../../components/ui/Footer/Footer.jsx';
import '../Legal/LegalPage.css';

function TermosUso() {
  return (
    <>
      <Section id="termos-uso">
        <div className="legal-page">
          <div className="legal-header">
            <SectionHeader
              level="h1"
              subtitle="LEGAL"
              title="Termos de Uso"
              description="Ao acessar este site, você concorda com os termos abaixo. Leia-os com atenção antes de utilizar o portfólio e seus recursos."
            />
            <p className="legal-updated">Última atualização: 07 de dezembro de 2026.</p>
          </div>

          <div className="legal-card">
            <div className="legal-content">
              <section className="legal-section">
                <h2>1. Objetivo do site</h2>
                <p>
                  Este site é o portfólio profissional de <strong>Mayckon Duarte</strong> e tem finalidade informativa: apresentar projetos, serviços, habilidades, formas de contato e depoimentos de clientes.
                </p>
                <p>
                  O conteúdo aqui publicado não constitui proposta vinculante. Qualquer orçamento, prazo, escopo ou condição comercial só será válido após contato direto e acordo formal entre as partes.
                </p>
              </section>

              <section className="legal-section">
                <h2>2. Aceitação dos termos</h2>
                <p>
                  Ao navegar neste site, você declara que leu e concorda com estes Termos de Uso e com a{' '}
                  <Link to="/politica-de-privacidade">Política de Privacidade</Link>.
                </p>
                <p>
                  Para cookies analíticos (Google Analytics), o site solicita seu consentimento por meio de um banner. Você pode aceitar ou recusar essa coleta opcional.
                </p>
              </section>

              <section className="legal-section">
                <h2>3. Uso permitido</h2>
                <p>Você se compromete a utilizar este site de forma lícita e respeitosa, sendo vedado:</p>
                <ul>
                  <li>tentar invadir, interromper, sobrecarregar ou comprometer a segurança do site;</li>
                  <li>utilizar bots, scraping abusivo ou automações que prejudiquem a disponibilidade do serviço;</li>
                  <li>enviar conteúdo falso, ofensivo, difamatório, ilegal ou que viole direitos de terceiros nos formulários do site;</li>
                  <li>copiar ou reutilizar conteúdo deste portfólio para fins comerciais sem autorização prévia.</li>
                </ul>
              </section>

              <section className="legal-section">
                <h2>4. Propriedade intelectual</h2>
                <p>
                  Salvo indicação em contrário, os textos, layout, código, marcas pessoais, identidade visual e demais conteúdos deste site pertencem a Mayckon Duarte. Projetos exibidos no portfólio podem conter marcas, nomes e materiais de clientes, usados apenas para fins de demonstração profissional.
                </p>
                <p>
                  É permitido compartilhar links públicos deste site. A reprodução integral ou comercial de qualquer conteúdo sem autorização prévia é proibida.
                </p>
              </section>

              <section className="legal-section">
                <h2>5. Feedbacks e conteúdos enviados</h2>
                <p>
                  Ao enviar um feedback pelo formulário, você declara que as informações fornecidas são verdadeiras e que possui autorização para mencioná-las. O envio não garante publicação automática: os depoimentos passam por moderação e podem ser aprovados, recusados ou removidos.
                </p>
                <p>
                  Você pode solicitar a correção ou remoção de um depoimento enviado entrando em contato pelo e-mail{' '}
                  <a href="mailto:mayckonkennedy877@gmail.com">mayckonkennedy877@gmail.com</a>.
                </p>
              </section>

              <section className="legal-section">
                <h2>6. Links externos</h2>
                <p>
                  Este site contém links para serviços de terceiros (como WhatsApp, GitHub, LinkedIn, Instagram e sites de projetos). Esses serviços possuem seus próprios termos e políticas, pelos quais Mayckon Duarte não se responsabiliza.
                </p>
              </section>

              <section className="legal-section">
                <h2>7. Disponibilidade e responsabilidade</h2>
                <p>
                  O site é oferecido "como está". Embora haja cuidado com a qualidade das informações, não há garantia de disponibilidade ininterrupta, ausência de erros ou adequação a um objetivo específico.
                </p>
                <p>
                  Na extensão permitida pela legislação aplicável, Mayckon Duarte não se responsabiliza por danos indiretos decorrentes do uso ou da indisponibilidade do site.
                </p>
              </section>

              <section className="legal-section">
                <h2>8. Alterações</h2>
                <p>
                  Estes termos podem ser atualizados a qualquer momento. A versão vigente é a publicada nesta página. O uso continuado do site após alterações representa concordância com a versão atualizada.
                </p>
              </section>

              <section className="legal-section">
                <h2>9. Lei aplicável e contato</h2>
                <p>
                  Estes termos são regidos pelas leis da República Federativa do Brasil. Fica eleito o foro da comarca de Brasília/DF, salvo disposição legal em contrário.
                </p>
                <p>
                  Dúvidas sobre estes termos:{' '}
                  <a href="mailto:mayckonkennedy877@gmail.com">mayckonkennedy877@gmail.com</a>.
                </p>
              </section>

              <div className="legal-actions">
                <Link to="/politica-de-privacidade" className="legal-link-btn legal-link-btn-primary">
                  Ver Política de Privacidade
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

export default TermosUso;
