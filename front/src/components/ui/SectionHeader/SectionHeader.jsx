import './SectionHeader.css'


function SectionHeader({subtitle, title, description, className = ""}){
    return (
        <>
            <div className={`section-header ${className}`.trim()}>
                <p className="subtitle">{subtitle}</p>
                <h1>{title}</h1>
                {description && <p>{description}</p>}
            </div>
        </>
    );
}

export default SectionHeader
