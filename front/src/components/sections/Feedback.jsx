import SectionHeader from "../ui/SectionHeader";
import Section from "../layout/Section";
import CardContato from "../ui/CardContato";
import FeedBackCard from "../ui/CardFeedback";
import feedback from '../../data/feedbacks.json'

function FeedBack() {

    const destaquesFiltrados = feedback
        .filter((f) => f.destaque === true)
        .slice(0, 4)
    return (
        <Section id="feedback">
            <div className="title-feedback">
                <SectionHeader
                    subtitle='DEPOIMENTOS'
                    title='O que dizem sobre meu trabalho'
                />
                <div className="btn-feedbacks">
                    <a id="verTodosFeedbacks" href='#'>
                        Ver todos os Feedbacks <i className='fa-solid fa-arrow-right'></i>
                    </a>
                </div>
            </div>
            <div className="content-feedback">
                {destaquesFiltrados.map((feedbacks) =>(
                    <FeedBackCard 
                        key={feedbacks.id}
                        avaliacao={feedbacks.avaliacao}
                        comentario={feedbacks.comentario}
                        iniciais={feedbacks.iniciais}
                        cliente={feedbacks.cliente}
                        cargo={feedbacks.cargo}
                    />
                ))}
            </div>
            <CardContato />

        </Section>
    )
}

export default FeedBack