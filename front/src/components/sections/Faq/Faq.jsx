import Section from '../../layout/Section.jsx';
import SectionHeader from '../../ui/SectionHeader/SectionHeader.jsx';
import { FAQ_ITEMS } from '../../../seo/meta.js';
import './Faq.css';

function Faq() {
  return (
    <Section id="faq">
      <div className="container-faq">
        <div className="title-faq">
          <SectionHeader
            subtitle="PERGUNTAS FREQUENTES"
            title="Dúvidas sobre criar seu site ou sistema?"
            description="Respostas rápidas sobre prazos, tecnologias, atendimento e como funciona o orçamento de um projeto."
          />
        </div>

        <div className="faq-list">
          {FAQ_ITEMS.map((item) => (
            <details className="faq-item" key={item.pergunta}>
              <summary className="faq-question">
                <h3>{item.pergunta}</h3>
                <i className="fa-solid fa-plus" aria-hidden="true"></i>
              </summary>
              <p className="faq-answer">{item.resposta}</p>
            </details>
          ))}
        </div>
      </div>
    </Section>
  );
}

export default Faq;
