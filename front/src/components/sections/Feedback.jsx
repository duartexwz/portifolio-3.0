import SectionHeader from "../ui/SectionHeader";
import Section from "../layout/Section";
import feedbacksData from "/src/data/feedbacks.json";

function FeedBack() {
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
                {feedbacksData.map(({ id, cliente, cargo, iniciais, avaliacao, comentario }) => (
                    <div className="card-feedback" key={id}>
                        <div className="avaliacao">
                            {Array.from({ length: avaliacao }).map((_, index) => (
                                <i key={index} className="fa-solid fa-star"></i>
                            ))}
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
                ))}
            </div>
            <div className="cta-conversar">
                <div className="cta-left">
                    <span className="cta-subtitle">VAMOS CONVERSAR?</span>
                    <h2>Tem um projeto em mente?</h2>
                    <p>Me conte sua ideia e vamos transformá-la em algo incrível.</p>
                </div>

                <div className="cta-right">
                    <a href="#contato" className="btn-cta-contato">
                        Entrar em contato <i className="fa-solid fa-arrow-right"></i>
                    </a>
                </div>
            </div>

        </Section>
    )
}

export default FeedBack