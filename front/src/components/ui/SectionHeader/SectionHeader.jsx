import './SectionHeader.css'


function SectionHeader({subtitle, title, description, className = "", level = "h2"}){
    const Heading = level === "h1" ? "h1" : "h2";

    return (
        <>
            <div className={`section-header ${className}`.trim()}>
                <p className="subtitle">{subtitle}</p>
                <Heading>{title}</Heading>
                {description && <p>{description}</p>}
            </div>
        </>
    );
}

export default SectionHeader;
