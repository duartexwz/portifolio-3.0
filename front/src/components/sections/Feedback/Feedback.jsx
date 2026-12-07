import SectionHeader from "../../ui/SectionHeader/SectionHeader.jsx";
import Section from "../../layout/Section.jsx";
import CardContato from "../../ui/CardContato/CardContato.jsx";
import FeedBackCard from "../../ui/CardFeedback/CardFeedback.jsx";
import { Link } from 'react-router-dom';
import { useFeedbacks } from '../../../hooks/useFeedbacks.js';
import './Feedback.css';

function FeedBack({ level = 'h2' }) {

    const { feedbacks, loading } = useFeedbacks();

    const destaquesFiltrados = feedbacks
        .filter((f) => f.destaque === true)
        .slice(0, 3)
    return (
        <Section id="feedback">
            <div className="title-feedback">
                <SectionHeader
                    level={level}
                    subtitle='DEPOIMENTOS'
                    title='O que dizem sobre meu trabalho'
                    description='Avaliações reais de clientes sobre os sites, sistemas e landing pages que desenvolvi.'
                />
                <div className="btn-feedbacks">
                    <Link id="verTodosFeedbacks" to='/feedbacks'>
                        Ver todos os Feedbacks <i className='fa-solid fa-arrow-right'></i>
                    </Link>
                </div>
            </div>
            <div className="content-feedback">
                {loading && typeof window !== 'undefined' && <p>Carregando depoimentos...</p>}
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
