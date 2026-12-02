import feedback from '../../data/feedbacks.json';

function QuoteCard() {

    const feedBackPrincipal = feedback.filter((feed) => feed.principal === true)

    return (
        <>
            {feedBackPrincipal.map((f) => (
                <div className="quote-card-container" key={f.id}>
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
                        <strong>{f.comentario}</strong>
                    </div>
                </div>
            ))
            }

        </>
    );
}
export default QuoteCard