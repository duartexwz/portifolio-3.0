

function Section({id, className = '', children}){
    return (
        <section id={id} className={className || undefined}>
            <div className="container-section">
                {children}
            </div>
        </section>
    )
}

export default Section