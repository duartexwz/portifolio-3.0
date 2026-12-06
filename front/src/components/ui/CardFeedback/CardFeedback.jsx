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
